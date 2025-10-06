import Hls from "hls.js";
import React, { useEffect, useRef } from "react";

const STALL_1 = 1500;  // 1.5s → seek to live
const STALL_2 = 3000;  // 3s   → soft reload
const STALL_3 = 6000;  // 6s   → hard reload
const WATCHDOG_TICK = 1500;

const VideoPlayer = ({ siteName, token }) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const sourceUrlRef = useRef(null);

  // فقط برای فایل‌های معمولی (mp4/avi)
  const lastTimeRef = useRef(0);
  const mouseDown = useRef(false);

  // سلامت/پیشرفت
  const lastAdvanceMsRef = useRef(0);
  const lastMediaTimeRef = useRef(0);
  const stallSinceRef = useRef(0);
  const recoveryStepRef = useRef(0); // 0 none, 1 seeked, 2 softReloaded
  const watchdogRef = useRef(null);

  // ————— helpers —————
  const getBufferedEnd = (videoEl) => {
    try {
      const { buffered, currentTime } = videoEl;
      let end = 0;
      for (let i = 0; i < buffered.length; i++) {
        const s = buffered.start(i);
        const e = buffered.end(i);
        if (currentTime >= s && currentTime <= e) end = e;
        if (s > currentTime) return end || s;
      }
      return end;
    } catch {
      return 0;
    }
  };

  const seekToLive = (videoEl, hls) => {
    // اولویت: liveSyncPosition (اگر موجود بود) + یه کوچولو جلو
    const livePos = hls?.liveSyncPosition;
    if (Number.isFinite(livePos)) {
      videoEl.currentTime = livePos + 0.5;
      return true;
    }
    // فالبک: انتهای بافر فعلی (نزدیک لایو)
    const end = getBufferedEnd(videoEl);
    if (end > 0) {
      videoEl.currentTime = Math.max(end - 0.8, videoEl.currentTime + 0.2);
      return true;
    }
    return false;
  };

  const playSafe = (videoEl) => {
    return videoEl.play().catch(() => {});
  };

  const createHls = (videoEl, src) => {
    const hls = new Hls({
      lowLatencyMode: false,
      liveSyncDuration: 2,
      liveMaxLatencyDuration: 15,
      maxLiveSyncPlaybackRate: 1.5,
      maxBufferLength: 10,
      backBufferLength: 0,
      fragLoadingTimeOut: 15000,
      manifestLoadingTimeOut: 10000,
    });

    hls.config.xhrSetup = (xhr) => {
      xhr.setRequestHeader("Authorization", `Bearer ${token}`);
    };

    hls.on(Hls.Events.LEVEL_LOADED, (_e, data) => {
      // اگر لایو بودیم، با هر level load، نزدیک لایو بمونیم
      if (data?.details?.live) {
        // اگر هنوز پیشرفتی نداریم یا ویدئو منتظر/استال است، ناود به لایو
        seekToLive(videoEl, hls);
      }
    });

    hls.on(Hls.Events.MANIFEST_PARSED, async () => {
      // مانيفست اومد، پخش رو شروع کن و به لایو نزدیک شو
      seekToLive(videoEl, hls);
      await playSafe(videoEl);
      lastAdvanceMsRef.current = Date.now();
      recoveryStepRef.current = 0;
      stallSinceRef.current = 0;
    });

    hls.on(Hls.Events.FRAG_BUFFERED, () => {
      // نشانه‌ی حیات دانلود/بافر
      lastAdvanceMsRef.current = Date.now();
    });

    hls.on(Hls.Events.ERROR, (_event, data) => {
      if (!data) return;

      if (data.fatal) {
        // خطای کشنده → سعی کن ریکاور کنی
        if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          try {
            hls.startLoad();
          } catch {
            // اگر نشد، هارد ریست
            hardReload();
          }
        } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          try {
            hls.recoverMediaError();
          } catch {
            hardReload();
          }
        } else {
          hardReload();
        }
      } else {
        // non-fatal
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
          try { hls.recoverMediaError(); } catch {}
        } else if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
          try { hls.startLoad(); } catch {}
        }
      }
    });

    hls.attachMedia(videoEl);
    hls.loadSource(src);
    hlsRef.current = hls;
  };

  const destroyHls = () => {
    if (hlsRef.current) {
      try { hlsRef.current.destroy(); } catch {}
      hlsRef.current = null;
    }
  };

  const softReload = () => {
    const hls = hlsRef.current;
    const videoEl = videoRef.current;
    if (!hls || !videoEl) return;
    try {
      hls.stopLoad();
      setTimeout(() => {
        hls.startLoad();
        // بعد از softReload یه نیش به لایو بزن
        setTimeout(() => seekToLive(videoEl, hls), 250);
      }, 120);
    } catch {}
  };

  const hardReload = () => {
    const videoEl = videoRef.current;
    if (!videoEl || !sourceUrlRef.current) return;

    destroyHls();
    try {
      videoEl.pause();
    } catch {}
    videoEl.removeAttribute("src");
    try { videoEl.load(); } catch {}

    // بساز دوباره
    createHls(videoEl, sourceUrlRef.current);
  };

  const startWatchdog = () => {
    if (watchdogRef.current) return;
    watchdogRef.current = setInterval(() => {
      const videoEl = videoRef.current;
      const hls = hlsRef.current;
      if (!videoEl || !hls) return;

      // اگر تب مخفیه یا کاربر pause کرده، دخالت نکن
      if (document.hidden || videoEl.paused) return;

      const now = Date.now();
      const advancedRecently = now - lastAdvanceMsRef.current <= STALL_1;

      if (advancedRecently) {
        stallSinceRef.current = 0;
        recoveryStepRef.current = 0;
        return;
      }

      if (!stallSinceRef.current) {
        stallSinceRef.current = now;
      }

      const stalledFor = now - stallSinceRef.current;

      if (stalledFor > STALL_1 && recoveryStepRef.current < 1) {
        // مرحله 1: فقط seek-to-live
        if (seekToLive(videoEl, hls)) {
          playSafe(videoEl);
        }
        recoveryStepRef.current = 1;
        return;
      }

      if (stalledFor > STALL_2 && recoveryStepRef.current < 2) {
        // مرحله 2: soft reload
        softReload();
        recoveryStepRef.current = 2;
        return;
      }

      if (stalledFor > STALL_3) {
        // مرحله 3: hard reload کامل
        hardReload();
        stallSinceRef.current = 0;
        recoveryStepRef.current = 0;
        return;
      }
    }, WATCHDOG_TICK);
  };

  const stopWatchdog = () => {
    if (watchdogRef.current) {
      clearInterval(watchdogRef.current);
      watchdogRef.current = null;
    }
  };

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !siteName || !token) return;

    // لیسنرهای ویدیو برای آپدیت «پیشرفت»
    const onTimeUpdate = () => {
      const t = videoEl.currentTime || 0;
      if (Math.abs(t - lastMediaTimeRef.current) > 0.2) {
        lastMediaTimeRef.current = t;
        lastAdvanceMsRef.current = Date.now();
      }
      // برای فایل‌های معمولی (mp4/avi)
      lastTimeRef.current = t;
    };
    const onPlaying = () => {
      lastAdvanceMsRef.current = Date.now();
    };
    const onWaiting = () => {
      // فقط اگر واقعاً منتظر بافره
      if (!videoEl.paused) {
        // اینجا فقط علامت می‌زنیم تا واچ‌داگ وارد عمل بشه
      }
    };

    window.addEventListener("mousedown", () => (mouseDown.current = true));
    window.addEventListener("mouseup", () =>
      setTimeout(() => (mouseDown.current = false), 100)
    );
    videoEl.addEventListener("timeupdate", onTimeUpdate);
    videoEl.addEventListener("playing", onPlaying);
    videoEl.addEventListener("waiting", onWaiting);

    // تصمیم فایل/استریم
    const serverUrl = process.env.REACT_APP_SERVER_URL_PRIMARY;
    const extension = String(siteName).split(".").pop()?.toLowerCase();

    if (["mp4", "avi"].includes(extension)) {
      // فایل معمولی
      destroyHls();
      const fileUrl = `${serverUrl}/medialive/api/v1/stream/${siteName}`;
      sourceUrlRef.current = fileUrl; // برای همسانی با HLS
      videoEl.src = fileUrl;
      videoEl.setAttribute(
        "type",
        extension === "avi" ? "video/x-msvideo" : "video/mp4"
      );
      videoEl.load();
      playSafe(videoEl);
      lastAdvanceMsRef.current = Date.now();
      startWatchdog(); // اگر بخواد روی فایل هم گیر کند، واچ‌داگ فعال باشه
    } else {
      // HLS
      const m3u8 = `${serverUrl}/medialive/api/v1/stream/${siteName}/index.m3u8`;
      sourceUrlRef.current = m3u8;

      destroyHls();
      createHls(videoEl, m3u8);
      startWatchdog();
    }

    return () => {
      stopWatchdog();
      destroyHls();
      window.removeEventListener("mousedown", () => (mouseDown.current = true));
      window.removeEventListener("mouseup", () =>
        setTimeout(() => (mouseDown.current = false), 100)
      );
      videoEl.removeEventListener("timeupdate", onTimeUpdate);
      videoEl.removeEventListener("playing", onPlaying);
      videoEl.removeEventListener("waiting", onWaiting);
    };
  }, [siteName, token]);

  return (
    <video
      ref={videoRef}
      controls
      muted
      playsInline
      preload="auto"
      width="100%"
      onSeeked={() =>
        mouseDown.current
          ? (videoRef.current.currentTime = lastTimeRef.current)
          : null
      }
      className="rounded-4 h-full"
    />
  );
};

export default VideoPlayer;
