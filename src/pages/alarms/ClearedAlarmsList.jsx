import { observer as observer2 } from "mobx-react-lite";
import React, { useEffect as useEffect2, useState as useState2, useRef as useRef2, useCallback as useCallback2 } from "react";
import { useStore } from "../../app/stores/store";
import ClearedAlarmsListItem from "./ClearedAlarmsListItem";

export const ClearedAlarmsList = observer2(function ClearedAlarmsList({
  searchText,
  data,
  isLoading,
  selectedAlarm,
  closedAlarmsId,
}) {
  const [alarms, setAlarms] = useState2([]); // [{ city: Alarm[] }]
  const store = useStore();
  const [newAlarmsId, setNewAlarmsId] = useState2([]);
  const [sortBy, setSortBy] = useState2({ property: null, order: "asc" });
  const timeoutRefsRef = useRef2(new Set());
  const renders = useRef2(0);

  const normalize = (s) => (s ? String(s).trim() : "");

  const convertToArray = (obj) => {
    if (!obj) return [];
    const arr = Object.keys(obj).map((key) => ({
      [key]: (obj[key] || []).map((a) => ({ ...a, id: String(a.id) })),
    }));
    // console.log("🔄 [Cleared] convertToArray ->", JSON.stringify(arr, null, 2));
    return arr;
  };

  const logTable = (label, list) => {
    try {
      const rows = [];
      for (const cityObj of list) {
        const city = Object.keys(cityObj)[0];
        for (const a of cityObj[city] || []) {
          rows.push({ city, id: String(a.id), name: a.name });
        }
      }
      // console.log(`📋 [Cleared] ${label}:`);
      // console.table(rows);
    } catch (e) {
      // console.warn("logTable cleared failed", e);
    }
  };

  const handleClearedAlarms = useCallback2((payload) => {
    // console.log("🟦 [Cleared] ClearedAlarms event received:", payload);
    const alarmObj = payload?.alarm;
    const city = payload?.provinceCity;
    if (!alarmObj || !city) {
      // console.warn("⚠️ [Cleared] invalid payload", payload);
      return;
    }
    const alarm = { ...alarmObj, id: String(alarmObj.id) };
    setAlarms((prevData) => {
      const prev = prevData || [];
      // console.log("📦 [Cleared] before add:", JSON.stringify(prev, null, 2));
      // logTable("Before add (table)", prev);
      const newData = [...prev];
      const targetIndex = newData.findIndex((b) => Object.prototype.hasOwnProperty.call(b, city));
      if (targetIndex !== -1) {
        const updatedTarget = { ...newData[targetIndex] };
        updatedTarget[city] = [alarm, ...(updatedTarget[city] || [])];
        newData[targetIndex] = updatedTarget;
      } else {
        const newTarget = { [city]: [alarm] };
        newData.unshift(newTarget);
      }
      // console.log("✅ [Cleared] after add:", JSON.stringify(newData, null, 2));
      // logTable("After add (table)", newData);
      return newData;
    });
    setNewAlarmsId((prev) => (prev.includes(alarm.id) ? prev : [...prev, alarm.id]));
    const timeoutId = setTimeout(() => {
      setNewAlarmsId((prev) => prev.filter((id) => id !== alarm.id));
      timeoutRefsRef.current.delete(timeoutId);
    }, 500);
    timeoutRefsRef.current.add(timeoutId);
  }, []);

  useEffect2(() => {
    // console.log("🔁 [Cleared] initial data effect", data);
    setAlarms(convertToArray(data));
  }, [data]);

  useEffect2(() => {
    const connection = store.commonStore?.connection;
    if (!connection) {
      // console.log("⚠️ [Cleared] No connection available");
      return;
    }
    if (connection.state !== "Connected") {
      // console.log("⚠️ [Cleared] Connection not ready:", connection.state);
      return;
    }
    connection.off("ClearedAlarms", handleClearedAlarms);
    connection.on("ClearedAlarms", handleClearedAlarms);
    // console.log("✅ [Cleared] handler registered");
    return () => {
      // console.log("🧹 [Cleared] cleanup handler");
      connection.off("ClearedAlarms", handleClearedAlarms);
    };
  }, [store.commonStore?.connection, handleClearedAlarms]);

  useEffect2(() => {
    const connection = store.commonStore?.connection;
    if (!connection) return;
    const handleReconnected = () => {
      // console.log("🔄 [Cleared] Reconnected → re-registering handler");
      connection.off("ClearedAlarms", handleClearedAlarms);
      connection.on("ClearedAlarms", handleClearedAlarms);
    };
    connection.onreconnected(handleReconnected);
    return () => {
      if (connection.offreconnected) {
        connection.offreconnected(handleReconnected);
      }
    };
  }, [store.commonStore?.connection, handleClearedAlarms]);

  useEffect2(() => {
    return () => {
      timeoutRefsRef.current.forEach((timeoutId) => {
        clearTimeout(timeoutId);
      });
      timeoutRefsRef.current.clear();
    };
  }, []);

  renders.current += 1;
  // console.log("🖨️ [Cleared] Render #", renders.current, 
  //   { groups: alarms?.length, isLoading, sortBy });

  return (
    <div style={{ overflowY: "auto", maxHeight: "70vh" }}>
      {isLoading ? (
        "Loading..."
      ) : alarms && alarms.length > 0 ? (
        alarms.map((item) => {
          
          const city = Object.keys(item)[0];
          const firstId = item[city]?.[0]?.id ?? city; // ✅ اضافه شد برای key یکتا
          return (
            <ClearedAlarmsListItem
              key={`${city}-${firstId}`} // ✅ کلید پایدار و یکتا
              changePlace={(id, pos) => {
                // console.log("↕️ [Cleared] changePlace called", { id, pos });
                const index = alarms.findIndex((t) => !!t[id]);
                if (
                  (index === alarms.length - 1 && pos === 1) ||
                  (index === 0 && pos === -1)
                )
                  return;
                const filtered = alarms.filter((obj) => !obj[id]);
                const newArray = [
                  ...filtered.slice(0, index + pos),
                  alarms[index],
                  ...filtered.slice(index + pos),
                ];
                // console.log("↕️ [Cleared] changePlace ->", { from: index, to: index + pos });
                setAlarms(newArray);
              }}
              isLoading={isLoading}
              data={item}
              searchText={searchText}
              selectedAlarm={selectedAlarm}
              sortBy={sortBy}
              closedAlarmsId={closedAlarmsId}
              newAlarmsId={newAlarmsId}
              setSortBy={(value) => {
                setSortBy((prevData) => {
                  const newData = { ...prevData };
                  if (prevData.property === value) {
                    newData.order = prevData.order === "asc" ? "desc" : "asc";
                  } else {
                    newData.order = "asc";
                  }
                  newData.property = value;
                  return newData;
                });
              }}
            />
          );
        })
      ) : (
            <div style={{ padding: 20, textAlign: "center", color: "#666" }}>
              There is no cleared alarm
            </div>
        
      )}
    </div>
  );
});

export default ClearedAlarmsList;
