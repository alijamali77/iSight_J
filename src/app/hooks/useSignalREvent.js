import { useEffect, useRef } from "react";
import { reaction } from "mobx";
import { store } from "../stores/store";

export function useSignalREvent(eventName, handler) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  const eventVariants = [eventName, eventName.toLowerCase()];

  useEffect(() => {
    let currentConn = null;

    // واکنش به تغییر connection در mobx
    const disposer = reaction(
      () => store.commonStore.connection,
      (conn) => {
        // اگر قبلاً کانکشن بود، اول جدا کن
        if (currentConn) {
          eventVariants.forEach((ev) => {
            currentConn.off(ev, wrappedHandler);
          });
          // console.log(`🧹 Removed handler for ${eventName}`);
        }

        currentConn = conn;

        if (conn) {
          eventVariants.forEach((ev) => {
            conn.on(ev, wrappedHandler);
          });
          // console.log(`🔗 Registered handler for ${eventName}`);
        }
      },
      { fireImmediately: true }
    );

    // هندلر ثابت برای همیشه (داخلش آخرین handlerRef اجرا می‌شود)
    const wrappedHandler = (data) => {
      try {
        handlerRef.current(data);
      } catch (err) {
        console.error(`❌ Error in handler for ${eventName}:`, err);
      }
    };

    return () => {
      disposer();
      if (currentConn) {
        eventVariants.forEach((ev) => {
          currentConn.off(ev, wrappedHandler);
        });
        // console.log(`🧹 Cleanup handler for ${eventName}`);
      }
    };
  }, [eventName]);
}
