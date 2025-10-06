/* eslint-disable no-console */
import * as signalR from "@microsoft/signalr";
import { observer } from "mobx-react-lite";
import { useEffect, useRef, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useStore } from "./app/stores/store";
import GlobalIconContainer from "./components/icons/GlobalIconContainer";
import AppRouter from "./router/AppRouter";
import { useSignalRStatus } from "./app/stores/SignalRStatusContext";

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString("fa-IR", { hour12: false }) + "." + d.getMilliseconds();
}

// Safe logger (keep existing behavior)
function attachLogger(connection, eventName, handlerCache) {
  if (!handlerCache[eventName]) {
    handlerCache[eventName] = (data) => {
      // console.group(`[${nowTime()}] 📩 RAW EVENT: ${eventName}`);
      // console.log("Data:", data);
      // console.groupEnd();
    };
    connection.on(eventName, handlerCache[eventName]);
  }
}

export default observer(function RealTimeBuilder() {
  const store = useStore();
  const { setStatus } = useSignalRStatus();
  const connectionRef = useRef(null);
  const isInitializedRef = useRef(false);
  const healthCheckIntervalRef = useRef(null);
  const loggerHandlersRef = useRef({});

  /** فقط وقتی اتصال برقرار است toast نشان می‌دهد */
  const safeToast = (type, message, autoCloseMs) => {
    const conn = connectionRef.current;
    if (!conn || conn.state !== "Connected") {
      // console.log(`[${nowTime()}] 📢 Suppressed toast (not connected): ${message}`);
      return;
    }
    const opts = { autoClose: autoCloseMs, closeOnClick: true, pauseOnHover: true, draggable: true };
    if (type === "success") toast.success(message, opts);
    else if (type === "error") toast.error(message, opts);
    else toast.info(message, opts);
  };

  const handleReceiveComment = useCallback(
    (notif) => {
      try {
        const dateObj = new Date(notif?.comment?.createAt);
        const comment = {
          firstname: notif?.comment?.firstname,
          lastname: notif?.comment?.lastname,
          content: notif?.comment?.content,
          createAt: dateObj,
          alarmId: notif?.alarmId,
        };
        store.commentStore.addComment(comment);
        // console.log(`[${nowTime()}] 💬 ReceiveComment:`, comment);
      } catch (error) {
        // console.error(`[${nowTime()}] ❌ Error processing ReceiveComment:`, error);
      }
    },
    [store.commentStore]
  );

  const registerEventHandlers = useCallback(
    (connection) => {
      connection.off("ReceiveComment", handleReceiveComment);
      connection.on("ReceiveComment", handleReceiveComment);

      const eventsToLog = [
        "DashboardDetail", "dashboarddetail",
        "SitesDetail", "sitesdetail",
        "SiteDetailInfo", "sitedetailinfo",
        "SiteDetailDeviceIO", "sitedetaildeviceio",
        "ActiveAlarms", "activealarms",
        "CloseAlarms", "closealarms",
        "ClearedAlarms", "clearedalarms",
        "Map", "map",
      ];

      eventsToLog.forEach((evt) => attachLogger(connection, evt, loggerHandlersRef.current));
      // console.log(`[${nowTime()}] ✅ RealTimeBuilder handlers registered`);
    },
    [handleReceiveComment]
  );

  const initializeConnection = useCallback(() => {
    if (isInitializedRef.current || !store.accountStore.token) return;

    isInitializedRef.current = true;
    setStatus("connecting");
    // console.log(`[${nowTime()}] 🚀 Initializing SignalR connection...`);

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${process.env.REACT_APP_SERVER_URL_SECONDARY}/isite/ws/v1/notificationHub`, {
        accessTokenFactory: () => store.accountStore.token,
        transport: signalR.HttpTransportType.LongPolling,
        logger: signalR.LogLevel.Information,
      })
      .withAutomaticReconnect({
        nextRetryDelayInMilliseconds: (ctx) => {
          const delay = Math.min(10000, 1000 * 2 ** ctx.previousRetryCount);
          // console.log(`[${nowTime()}] ⏳ Reconnect attempt #${ctx.previousRetryCount + 1} in ${delay}ms`);
          setStatus("reconnecting");
          return delay;
        },
      })
      .configureLogging(signalR.LogLevel.Information)
      .build();

    connectionRef.current = connection;

    connection.onclose((err) => {
      // console.log(`[${nowTime()}] ❌ Connection closed`, err || "");
      setStatus("closed");
      store.commonStore.setConnection(null);
      isInitializedRef.current = false;
    });

    connection.onreconnecting((err) => {
      // console.log(`[${nowTime()}] 🔄 Reconnecting...`, err || "");
      setStatus("reconnecting");
      store.commonStore.setConnection(null);
    });

    connection.onreconnected((id) => {
      // console.log(`[${nowTime()}] 🎉 Reconnected successfully. ConnectionId:`, id);
      setStatus("connected");
      store.commonStore.setConnection(connection);
      registerEventHandlers(connection);
      safeToast("success", " Reconnected successfully", 3000);
    });

    connection
      .start()
      .then(() => {
        // console.log(`[${nowTime()}] 🔗 Connected to SignalR hub`);
        setStatus("connected");
        store.commonStore.setConnection(connection);
        registerEventHandlers(connection);
        safeToast("success", "Connected successfully", 3000);
      })
      .catch((err) => {
        // console.error(`[${nowTime()}] ❌ Failed to connect:`, err);
        setStatus("disconnected");
        store.commonStore.setConnection(null);
        isInitializedRef.current = false;
      });
  }, [store.accountStore.token, store.commonStore, registerEventHandlers, setStatus]);

  useEffect(() => {
    initializeConnection();

    healthCheckIntervalRef.current = setInterval(() => {
      const conn = connectionRef.current;
      if ((!conn || conn.state === "Disconnected") && store.accountStore.token) {
        // console.log(`[${nowTime()}] ⚠️ HealthCheck: disconnected. Reinitializing...`);
        setStatus("disconnected");
        initializeConnection();
      } else if (conn) {
        // console.log(`[${nowTime()}] ✅ HealthCheck: connection state =`, conn.state);
        setStatus(conn.state?.toLowerCase());
      }
    }, 10000);

    return () => {
      clearInterval(healthCheckIntervalRef.current);
      const conn = connectionRef.current;
      if (conn) {
        Object.entries(loggerHandlersRef.current).forEach(([evt, fn]) => {
          conn.off(evt, fn);
        });
        loggerHandlersRef.current = {};

        conn
          .stop()
          .then(() => console.log(`[${nowTime()}] 🛑 Connection stopped`))
          .catch((err) => console.error(`[${nowTime()}] ❌ Stop error:`, err));
        connectionRef.current = null;
      }
      isInitializedRef.current = false;
      setStatus("disconnected");
      store.commonStore.setConnection(null);
    };
  }, [initializeConnection, store.commonStore, store.accountStore.token, setStatus]);

  useEffect(() => {
    if (!store.accountStore.token && connectionRef.current) {
      // console.log(`[${nowTime()}] ⚠️ Token removed, disconnecting...`);
      setStatus("disconnected");
      connectionRef.current
        .stop()
        .then(() => console.log(`[${nowTime()}] 🛑 Disconnected due to token removal`));
      connectionRef.current = null;
      isInitializedRef.current = false;
      store.commonStore.setConnection(null);
    }
  }, [store.accountStore.token, store.commonStore, setStatus]);

  return (
    <>
      <GlobalIconContainer />
      <div className="App">
        <AppRouter />
        <ToastContainer position="bottom-right" />
      </div>
    </>
  );
});
