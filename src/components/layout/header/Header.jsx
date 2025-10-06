/* eslint-disable no-console */
import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useState, useRef } from "react";
import { useLocation } from "react-router-dom";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import TimedCard from "../../utility/TimedCard";
import ExtraTimeMissionRequest from "../extraTimeMissionRequest/ExtraTimeMissionRequest";
import HamburgerBtn from "../HamburgerBtn";
import MissionConfirmation from "../missionConfirmation/MissionConfirmation";
import Profile from "../profile/Profile";
import Styles from "./header.module.css";
import { toast } from "react-toastify";
import { useEventBus } from "../../../app/context/eventBusContext";

function nowTime() {
  const d = new Date();
  return (
    d.toLocaleTimeString("fa-IR", { hour12: false }) + "." + d.getMilliseconds()
  );
}

export default observer(function Header({ sidebarClosed, setOpenSidebar }) {
  const location = useLocation();
  const { on } = useEventBus(); // ⚡ اضافه شد
  const { commonStore } = useStore();
  const [notifications, setNotifications] = useState([]);
  const handlersRegisteredRef = useRef(false);

  // --- عنوان صفحه‌ها
  const headerTitle = [
    { hrefs: ["/admin/dashboard"], title: "Dashboard" },
    { hrefs: ["/admin/alarms"], title: "Alarm Dashboard" },
    { hrefs: ["/admin/map"], title: "Map View" },
    { hrefs: ["/admin/sites/details"], title: "Site Reports / Site Details" },
    { hrefs: ["/admin/sites"], title: "Sites" },
    { hrefs: ["/admin/reports/missions"], title: "Mission Reports" },
    { hrefs: ["/admin/reports/sites"], title: "Alarm Reports" },
    { hrefs: ["/admin/reports/notifications"], title: "Notifications Reports" },
    { hrefs: ["/admin/missions"], title: "Missions" },
    { hrefs: ["/admin/users"], title: "Users" },
  ];
  const getTitleFromPath = (path) => {
    for (let item of headerTitle) {
      for (let href of item.hrefs) {
        if (path.startsWith(href)) return item.title;
      }
    }
    return "Unknown Page";
  };

  // --- گرفتن نوتیف‌ها
  const notificationMutation = useMutation({
    mutationFn: () => agent.isite.notifications(),
    onSuccess: (response) => {
      const items = response?.body?.notifications ?? [];
  
      setNotifications(items);
    },
    onError: (err) => {
      console.error(`[${nowTime()}] ❌ Notifications load error:`, err);
    },
  });
  const refreshNotification = () => {
    notificationMutation.mutate();
    toast.info("Missions updated");
  };
  const show = () => {
    commonStore.setShowNotification(true);
    notificationMutation.mutate();
  };

  // --- هندلرها برای SignalR
  const handleMissionNotification = useRef((missionDetails) => {
    refreshNotification();

    // console.group(`[${nowTime()}] 🔔 ReceiveMissionNotification`);
    // console.log("payload:", missionDetails);
    // console.groupEnd();

    if (!missionDetails) return;
    if (missionDetails.isDone === true) {
      // console.log(
      //   `[${nowTime()}] ✅ Mission done → refresh notifications only`
      // );

      return;
    }

    if (missionDetails.notificationType === "CONFIRMATION") {
      store.commonStore.setCardsData(missionDetails);
      store.commonStore.setShowMissionConfirmation(true);
    } else if (missionDetails.notificationType === "UPDATECONFIRMATION") {
      store.commonStore.setCardsData(missionDetails);
      store.commonStore.setShowMissionConfirmation(true);
      missionDetails.isUpdate = true; // پراپس برای تشخیص در کامپوننت
    } else {
      store.commonStore.setCardsData(missionDetails);
      store.commonStore.setShowExtraMissionTimeRequest(true);
    }
  }).current;

  const handleTotalNotification = useRef((details) => {
    // console.group(`[${nowTime()}] 📊 ReceiveTotalNotification`);
    // console.log("payload:", details);
    // console.groupEnd();
  }).current;

    // --- ⚡ گوش دادن به eventBus برای رفرش نوتیف‌ها
  useEffect(() => {
    const unsubscribe = on("notifications:refresh", () => {
      // console.log(`[${nowTime()}] ♻️ EventBus → refresh notifications`);
      notificationMutation.mutate();
    });
    return unsubscribe;
  }, [on, notificationMutation]);

  // --- بارگذاری اولیه نوتیف‌ها
  useEffect(() => {
    if (notifications.length === 0) {
      // console.log(`[${nowTime()}] 🔄 Loading initial notifications...`);
      notificationMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- ثبت handlerها فقط وقتی اتصال برقرار است + ثبت دوباره بعد از reconnect
  useEffect(() => {
    const connection = store.commonStore?.connection;
    if (!connection) {
      // console.log(`[${nowTime()}] ℹ️ Header: no connection yet`);
      handlersRegisteredRef.current = false;
      return;
    }

    const registerHandlers = () => {
      try {
        // console.log(
        //   `[${nowTime()}] 🔗 Header: registering SignalR handlers...`
        // );

        // حذف قبلی‌ها (case-insensitive)
        connection.off("ReceiveMissionNotification", handleMissionNotification);
        connection.off("receivemissionnotification", handleMissionNotification);
        connection.off("ReceiveTotalNotification", handleTotalNotification);
        connection.off("receivetotalnotification", handleTotalNotification);

        // ثبت همه حالت‌های ممکن
        connection.on("ReceiveMissionNotification", handleMissionNotification);
        connection.on("receivemissionnotification", handleMissionNotification);
        connection.on("ReceiveTotalNotification", handleTotalNotification);
        connection.on("receivetotalnotification", handleTotalNotification);

        handlersRegisteredRef.current = true;
        // console.log(`[${nowTime()}] ✅ Header: handlers registered`);
      } catch (e) {
        console.error(
          `[${nowTime()}] ❌ Header: error registering handlers`,
          e
        );
      }
    };

    if (connection.state === "Connected") {
      registerHandlers();
    } else {
      // console.log(
      //   `[${nowTime()}] ⏳ Header: connection state = ${connection.state}`
      // );
      handlersRegisteredRef.current = false;
    }

    const onReconnected = () => {
      // console.log(
      //   `[${nowTime()}] ♻️ Header: onreconnected → re-register handlers`
      // );
      registerHandlers();
    };
    connection.onreconnected(onReconnected);

    return () => {
      try {
        // console.log(`[${nowTime()}] 🧹 Header: cleanup handlers`);
        connection.off("ReceiveMissionNotification", handleMissionNotification);
        connection.off("receivemissionnotification", handleMissionNotification);
        connection.off("ReceiveTotalNotification", handleTotalNotification);
        connection.off("receivetotalnotification", handleTotalNotification);
        connection.onreconnected(null);
      } catch (e) {
        console.error(`[${nowTime()}] ❌ Header: cleanup error`, e);
      }
      handlersRegisteredRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [store.commonStore?.connection, store.commonStore?.connection?.state]);

  // --- UI
  return (
    <header className={Styles.header}>
      <div className="flex justify-between items-center">
        {/* چپ */}
        <div className="flex items-center gap-3 text-2xl">
          <HamburgerBtn
            onClick={() => setOpenSidebar(true)}
            isHeaderBtn={true}
            hidden={sidebarClosed}
          />
          <p className="text-capitalize text-xl">
            {getTitleFromPath(location.pathname)}
          </p>
        </div>

        {/* راست */}
        <div
          className={formatedClasses(
            Styles,
            "header__right relative flex justify-center items-center gap-5 pb-2"
          )}
        >
          <button
            className="flex justify-center items-center relative border rounded-full w-9 h-9 bg-gray hover:bg-dark-gray"
            onClick={() => show()}
          >
            <svg width="20" height="20">
              <use href="#icon-ring"></use>
            </svg>
            {notifications.length > 0 && (
              <span
                className="absolute w-3 h-3 rounded-full"
                style={{ right: "6px", top: "-6px" }}
              >
                <span className="absolute w-3 h-3 bg-red-500 rounded-full animate-ping opacity-75"></span>
                <span className="absolute w-3 h-3 bg-red-500 rounded-full"></span>
              </span>
            )}
          </button>

          <button
            className="flex justify-center items-center border rounded-full w-9 h-9 bg-gray hover:bg-dark-gray"
            style={{ color: "#6A6A6A" }}
            onClick={() => commonStore.setShowProfit(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
          </button>

          <div
            className={formatedClasses(
              Styles,
              "modal-container z-index-10 rounded-4 overflow-hidden box-shadow-1"
            )}
          >
            {commonStore.cards.showExtraMissionTimeRequest && (
              <TimedCard
                onTimeEnded={() =>
                  commonStore.setShowExtraMissionTimeRequest(false)
                }
              >
                <ExtraTimeMissionRequest
                  hideComponent={() =>
                    commonStore.setShowExtraMissionTimeRequest(false)
                  }
                />
              </TimedCard>
            )}

            {commonStore.cards.showMissionConfirmation && (
              <TimedCard
                onTimeEnded={() =>
                  commonStore.setShowMissionConfirmation(false)
                }
              >
                <MissionConfirmation
                  hideComponent={() =>
                    commonStore.setShowMissionConfirmation(false)
                  }
                  isUpdate={commonStore.cards.data?.isUpdate === true}
                />
              </TimedCard>
            )}

            {commonStore.cards.profit && (
              <Profile hideProfit={() => commonStore.setShowProfit(false)} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
});
