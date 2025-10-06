// app/context/EventBusContext.jsx
import React, { createContext, useCallback, useContext, useMemo, useRef } from "react";

const EventBusContext = createContext(null);

export function EventProvider({ children }) {
  // Map<eventName, Set<callback>>
  const busRef = useRef(new Map());

  const on = useCallback((eventName, callback) => {
    if (!busRef.current.has(eventName)) {
      busRef.current.set(eventName, new Set());
    }
    busRef.current.get(eventName).add(callback);

    // return unsubscribe
    return () => {
      const set = busRef.current.get(eventName);
      if (set) {
        set.delete(callback);
        if (set.size === 0) busRef.current.delete(eventName);
      }
    };
  }, []);

  const off = useCallback((eventName, callback) => {
    const set = busRef.current.get(eventName);
    if (set) {
      set.delete(callback);
      if (set.size === 0) busRef.current.delete(eventName);
    }
  }, []);

  const emit = useCallback((eventName, payload) => {
    const set = busRef.current.get(eventName);
    if (!set || set.size === 0) return;
    // کپی برای اینکه اگر حین لوپ unsubscribe شد، خطا نخوریم
    [...set].forEach((cb) => {
      try {
        cb(payload);
      } catch (e) {
        // نگه‌داری خطا، اما اجازه نده بقیه کال‌بک‌ها بسوزن
        // console.error(`[EventBus] listener error for "${eventName}":`, e);
      }
    });
  }, []);

  const value = useMemo(() => ({ on, off, emit }), [on, off, emit]);

  return <EventBusContext.Provider value={value}>{children}</EventBusContext.Provider>;
}

export function useEventBus() {
  const ctx = useContext(EventBusContext);
  if (!ctx) throw new Error("useEventBus must be used inside <EventProvider />");
  return ctx;
}
