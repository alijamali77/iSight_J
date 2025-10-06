// hooks/useVideoDownloader.js
import { useState, useCallback } from "react";
import { toast } from "react-toastify";

export const useVideoDownloader = (getToken) => {
  const [open, setOpen] = useState(false);

  const downloadVideo = useCallback(async (videoUrl) => {
    const token = typeof getToken === "function" ? getToken() : null;
    if (!token) {
      toast.error("No authentication token available. Please log in.");
      return;
    }

    if (!videoUrl) {
      toast.error("Video URL is missing.");
      return;
    }

    try {
      setOpen(true);

      const decodedUrl = decodeURIComponent(videoUrl);
      const res = await fetch(decodedUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/octet-stream",
          Accept: "application/octet-stream",
        },
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      // تعیین نام فایل
      let fileName = decodedUrl.split("/").pop() || "video.mp4";
      if (!/\.[a-z0-9]+$/i.test(fileName)) {
        fileName += ".mp4";
      }

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (e) {
      toast.error("Unable to download the video. Please try again.");
    } finally {
      setOpen(false);
    }
  }, [getToken]);

  return { open, downloadVideo };
};
