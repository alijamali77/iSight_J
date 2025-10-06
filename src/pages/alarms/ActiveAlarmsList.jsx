/* eslint-disable no-console */
import { observer } from "mobx-react-lite";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { store } from "../../app/stores/store";
import ActiveAlarmsListItem from "./ActiveAlarmsListItem";

const TAG = "[[ActiveAlarms]]";

const nowTime = () => {
  const d = new Date();
  return d.toLocaleTimeString("fa-IR", { hour12: false }) + "." + d.getMilliseconds();
};

const normalize = (s) =>
  s ? String(s).trim().replace(/\s+/g, " ").toLowerCase() : "";

const deepClone = (arr) =>
  arr.map((c) => {
    const city = Object.keys(c)[0];
    return { [city]: (c[city] || []).map((a) => ({ ...a, id: String(a.id) })) };
  });

function printStateSnapshot(label, state) {
  try {
    const summary = state.map((cityObj) => {
      const city = Object.keys(cityObj)[0];
      const ids = (cityObj[city] || []).map((a) => String(a.id));
      return { city, count: ids.length, first5: ids.slice(0, 5) };
    });
    // console.log(`${TAG} ${label} :: time=${nowTime()}`);
    // console.table(summary);
    // console.log(`${TAG} ${label} (JSON) ::`, JSON.stringify(state, null, 2));
  } catch (e) {
    // console.warn(`${TAG} snapshot error`, e);
  }
}

const findAlarmById = (alarmId, list) => {
  const idStr = String(alarmId);
  for (let cityObj of list) {
    const city = Object.keys(cityObj)[0];
    const found = (cityObj[city] || []).find((a) => String(a.id) === idStr);
    if (found) return { city, alarm: found };
  }
  return null;
};

export default observer(function ActiveAlarmsList({
  searchText,
  data,
  isLoading,
  selectedAlarm,
  closedAlarmsId,
}) {
  const [alarms, setAlarms] = useState([]);
  const [newAlarmsId, setNewAlarmsId] = useState([]);
  const [sortBy, setSortBy] = useState({ property: null, order: "asc" });

  const timeoutRefs = useRef(new Map());
  const eventHandlerRegistered = useRef(false);
  const initialLoaded = useRef(false);
  const renders = useRef(0);

  // ---------- Add alarm ----------
  const handleActiveAlarms = useCallback((payload) => {
    // console.group(`${TAG} 🟢 ActiveAlarms @${nowTime()}`);
    // console.log(`${TAG} payload:`, JSON.stringify(payload, null, 2));
    // console.groupEnd();

    if (!payload?.alarm || !payload?.provinceCity) return;

    const { alarm: rawAlarm, provinceCity } = payload;
    const alarm = { ...rawAlarm, id: String(rawAlarm.id) };
    const targetKey = normalize(provinceCity);

    setAlarms((prev) => {
      const cloned = deepClone(prev);
      printStateSnapshot("Before ADD", cloned);

      const dup = findAlarmById(alarm.id, cloned);
      if (dup) {
        // console.log(`${TAG} ⚠️ Already exists id=${alarm.id} in city=${dup.city}`);
        printStateSnapshot("After ADD (no change)", cloned);
        return cloned;
      }

      const index = cloned.findIndex((c) => normalize(Object.keys(c)[0]) === targetKey);
      if (index >= 0) {
        const city = Object.keys(cloned[index])[0];
        const nextList = [alarm, ...(cloned[index][city] || [])];
        cloned[index] = { [city]: nextList };
        // console.log(`${TAG} ➕ ADD to existing city:`, city, "newCount=", nextList.length);
      } else {
        cloned.unshift({ [provinceCity]: [alarm] });
        // console.log(`${TAG} 🆕 ADD to new city:`, provinceCity);
      }

      printStateSnapshot("After ADD", cloned);
      return cloned;
    });

    setNewAlarmsId((prev) => (prev.includes(alarm.id) ? prev : [...prev, alarm.id]));

    const t = setTimeout(() => {
      setNewAlarmsId((prev) => prev.filter((id) => String(id) !== String(alarm.id)));
      timeoutRefs.current.delete(alarm.id);
    }, 5000);
    timeoutRefs.current.set(alarm.id, t);
  }, []);

  // ---------- Close alarm ----------
  const handleCloseAlarms = useCallback((payload) => {
    // console.group(`${TAG} 🔴 CloseAlarms @${nowTime()}`);
    // console.log(`${TAG} payload:`, JSON.stringify(payload, null, 2));

    const rawId = payload?.alarm?.id ?? payload?.alarmId;
    let provinceCity = payload?.provinceCity;
    if (!rawId) {
      // console.log(`${TAG} ⚠️ No id in payload`);
      // console.groupEnd();
      return;
    }
    const targetId = String(rawId);

    setAlarms((prev) => {
      const before = deepClone(prev);
      printStateSnapshot("Before CLOSE", before);

      if (!provinceCity) {
        const hit = findAlarmById(targetId, before);
        if (hit) {
          provinceCity = hit.city;
          // console.log(`${TAG} ℹ️ provinceCity inferred by id:`, provinceCity);
        } else {
          // console.log(`${TAG} ⚠️ Not found id=${targetId} in any city. No changes.`);
          printStateSnapshot("After CLOSE (no change)", before);
          // console.groupEnd();
          return before;
        }
      }

      const targetCityKey = normalize(provinceCity);
      let found = false;

      const after = before
        .map((cityObj) => {
          const city = Object.keys(cityObj)[0];
          if (normalize(city) !== targetCityKey) return cityObj;
          const list = cityObj[city] || [];
          const kept = list.filter((a) => {
            const keep = String(a.id) !== targetId;
            if (!keep) found = true;
            return keep;
          });
          // console.log(`${TAG} 🧮 CLOSE in city=${city}: before=${list.length}, after=${kept.length}`);
          return { [city]: kept };
        })
        .filter((c) => Object.values(c)[0].length > 0);

      // console.log(`${TAG} result: found=${found}, removedId=${targetId}, fromCity=${provinceCity}`);
      printStateSnapshot("After CLOSE", after);

      if (!found) {
        // console.log(`${TAG} ⚠️ id not found in targeted city. No-op state.`);
        // console.groupEnd();
        return before;
      }

      // console.groupEnd();
      return after;
    });

    setNewAlarmsId((prev) => prev.filter((id) => String(id) !== targetId));

    if (timeoutRefs.current.has(targetId)) {
      clearTimeout(timeoutRefs.current.get(targetId));
      timeoutRefs.current.delete(targetId);
    }
  }, []);

  // ---------- Cleared alarm ----------
  const handleClearedAlarms = useCallback((payload) => {
    // console.group(`${TAG} ⚪ ClearedAlarms @${nowTime()}`);
    // console.log(`${TAG} payload:`, JSON.stringify(payload, null, 2));

    const alarm = payload?.alarm;
    if (!alarm?.id) {
      // console.log(`${TAG} ⚠️ No alarm.id in payload`);
      // console.groupEnd();
      return;
    }

    const targetId = String(alarm.id);
    let provinceCity = alarm?.province && alarm?.city
      ? `${alarm.province}-${alarm.city}`
      : null;

    setAlarms((prev) => {
      const before = deepClone(prev);
      printStateSnapshot("Before CLEAR", before);

      if (!provinceCity) {
        const hit = findAlarmById(targetId, before);
        if (hit) {
          provinceCity = hit.city;
          // console.log(`${TAG} ℹ️ provinceCity inferred by id:`, provinceCity);
        } else {
          // console.log(`${TAG} ⚠️ Not found id=${targetId} in any city. No changes.`);
          printStateSnapshot("After CLEAR (no change)", before);
          // console.groupEnd();
          return before;
        }
      }

      const targetCityKey = normalize(provinceCity);
      let found = false;

      const after = before
        .map((cityObj) => {
          const city = Object.keys(cityObj)[0];
          if (normalize(city) !== targetCityKey) return cityObj;
          const list = cityObj[city] || [];
          const kept = list.filter((a) => {
            const keep = String(a.id) !== targetId;
            if (!keep) found = true;
            return keep;
          });
          // console.log(`${TAG} 🧮 CLEAR in city=${city}: before=${list.length}, after=${kept.length}`);
          return { [city]: kept };
        })
        .filter((c) => Object.values(c)[0].length > 0);

      // console.log(`${TAG} result: found=${found}, removedId=${targetId}, fromCity=${provinceCity}`);
      printStateSnapshot("After CLEAR", after);

      if (!found) {
        // console.log(`${TAG} ⚠️ id not found in targeted city. No-op state.`);
        // console.groupEnd();
        return before;
      }

      // console.groupEnd();
      return after;
    });

    setNewAlarmsId((prev) => prev.filter((id) => String(id) !== targetId));

    if (timeoutRefs.current.has(targetId)) {
      clearTimeout(timeoutRefs.current.get(targetId));
      timeoutRefs.current.delete(targetId);
    }
  }, []);

  // ---------- Initial load ----------
  useEffect(() => {
    if (!initialLoaded.current && data && Object.keys(data).length > 0) {
      const arr = Object.keys(data).map((key) => ({
        [key]: (data[key] || []).map((a) => ({ ...a, id: String(a.id) })),
      }));
      // console.log(`${TAG} 📋 Initial load payload keys:`, Object.keys(data));
      printStateSnapshot("Initial LOAD", arr);
      setAlarms(arr);
      initialLoaded.current = true;
    }
  }, [data]);

  // ---------- Register SignalR handlers ----------
  useEffect(() => {
    const conn = store.commonStore?.connection;
    if (!conn || conn.state !== "Connected" || eventHandlerRegistered.current) return;

    conn.off("ActiveAlarms", handleActiveAlarms);
    conn.off("CloseAlarms", handleCloseAlarms);
    conn.off("ClearedAlarms", handleClearedAlarms);
    conn.on("ActiveAlarms", handleActiveAlarms);
    conn.on("CloseAlarms", handleCloseAlarms);
    conn.on("ClearedAlarms", handleClearedAlarms);

    eventHandlerRegistered.current = true;
    // console.log(`${TAG} ✅ handlers registered once`);

    return () => {
      conn.off("ActiveAlarms", handleActiveAlarms);
      conn.off("CloseAlarms", handleCloseAlarms);
      conn.off("ClearedAlarms", handleClearedAlarms);
      eventHandlerRegistered.current = false;
      // console.log(`${TAG} 🧹 handlers unregistered`);
    };
  }, [store.commonStore?.connection, handleActiveAlarms, handleCloseAlarms, handleClearedAlarms]);

  // ---------- Cleanup ----------
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach(clearTimeout);
      timeoutRefs.current.clear();
    };
  }, []);

  renders.current += 1;
  // console.log(`${TAG} 🖨️ render #${renders.current}`, { groups: alarms.length, time: nowTime() });

  return (
    <div style={{ overflowY: "auto", maxHeight: "70vh" }}>
      {alarms.length > 0 ? (
        alarms.map((cityObj) => {
          const city = Object.keys(cityObj)[0];
          return (
            <ActiveAlarmsListItem
              key={city}
              data={cityObj}
              isLoading={isLoading}
              selectedAlarm={selectedAlarm}
              searchText={searchText}
              sortBy={sortBy}
              newAlarmsId={newAlarmsId}
              closedAlarmsId={closedAlarmsId}
              changePlace={() => {}}
              setSortBy={(value) =>
                setSortBy((prev) => ({
                  property: value,
                  order:
                    prev.property === value
                      ? prev.order === "asc"
                        ? "desc"
                        : "asc"
                      : "asc",
                }))
              }
            />
          );
        })
      ) : (
        <div style={{ padding: 20, textAlign: "center", color: "#666" }}>
          {isLoading ? "Loading..." : "There is no active alarm"}
        </div>
      )}
    </div>
  );
});
