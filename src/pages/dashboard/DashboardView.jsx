import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import {
  useEffect,
  useLayoutEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../app/agent";
import { store } from "../../app/stores/store";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import AlarmCard from "./components/DashboardAlarmCard";
import SiteBoxHeader from "./components/DashboardSiteBoxHeader";
import SiteList from "./components/DashboardSiteList";
import SitesCard from "./components/DashboardSitesCard";
import MissionCard from "./components/missionCard/DashboardMissionCard";
import Styles from "./dashboard.module.css";
import { useSignalREvent } from "../../app/hooks/useSignalREvent";
import { startTransition } from "react";

const logTs = (...args) => {
  const d = new Date();
  // console.log(`[${d.toISOString()}]`, ...args);
};

export default observer(function DashboardView() {
  const [data, setData] = useState();
  const [changedData, setChangedData] = useState([]);
  const timeoutsRef = useRef(new Set());
  const lastSeenRef = useRef({});
  const navigate = useNavigate();

  const dashboardMutation = useMutation({
    mutationFn: () => agent.isite.dashboard(),
    onSuccess: (response) => {
      logTs("📊 Dashboard: Initial data loaded successfully");
      setData(response.body);
    },
    onError: (error) => {
      console.error("❌ Dashboard: Failed to load initial data:", error);
    },
  });

  useLayoutEffect(() => {
    const perms = store.accountStore.userDetails?.permissions || [];
    if (!perms.includes("Dashboard")) {
      logTs("🚫 Dashboard: Access denied, redirecting to 403");
      navigate("/403");
    }
  }, [navigate]);

  const getUpdateClassName = useCallback((delta) => {
    return delta > 0 ? "text-red-to-original" : "text-green-to-original";
  }, []);

  const applyDelta = useCallback((sectionObj, key, delta, pathLabel) => {
    const before = Number(sectionObj?.[key] ?? 0);
    let after = before + Number(delta ?? 0);
    if (after < 0) after = 0;
    // console.log(`📝 ${pathLabel}: ${before}+${delta}=${after}`);
    sectionObj[key] = after;
    return after;
  }, []);
const handleDashboardDetail = useCallback((update) => {
  // console.groupCollapsed("🧭 HANDLE DashboardDetail");
  // console.log("📥 RAW update:", update);

  startTransition(() => {
    // بررسی صحت داده دریافتی
    if (
      !update ||
      typeof update !== "object" ||
      !update.fieldname ||
      typeof update.value !== "number"
    ) {
      // console.warn("⚠️ Invalid update, skipping");
      // console.groupEnd();
      return;
    }

    // بررسی تکراری بودن رویداد
    const now = Date.now();
    const last = lastSeenRef.current[update.fieldname];
    if (last && last.val === update.value && now - last.ts < 120) {
      // console.warn("↩️ Duplicate ignored", update.fieldname);
      // console.groupEnd();
      return;
    }
    lastSeenRef.current[update.fieldname] = { ts: now, val: update.value };

    const delta = update.value;
    const className = getUpdateClassName(delta);

    // console.log("🧩 fieldname =", update.fieldname, "| delta =", delta);

    setData((prev) => {
      if (!prev) {
        // console.warn("⚠️ No existing data yet");
        // console.groupEnd();
        return prev;
      }

      const newData = {
        alarm: { total: 0, totalInNHour: 0, repair: 0, ...(prev.alarm || {}) },
        missions: {
          startsInNHour: 0,
          finishInNHour: 0,
          extraTimeRequest: 0,
          ...(prev.missions || {}),
        },
        sites: { total: 0, inRepair: 0, ...(prev.sites || {}) },
        ...prev,
      };

      // console.log("📊 BEFORE update:", JSON.stringify(newData.missions));

      switch (update.fieldname) {
        case "alarm-totalInNHour":
          applyDelta(newData.alarm, "totalInNHour", delta, "alarm.totalInNHour");
          break;
        case "alarm-total":
          applyDelta(newData.alarm, "total", delta, "alarm.total");
          break;
        case "alarm-repair":
          applyDelta(newData.alarm, "repair", delta, "alarm.repair");
          break;
        case "missions-startsInNHour":
          applyDelta(newData.missions, "startsInNHour", delta, "missions.startsInNHour");
          break;
        case "missions-finishInNHour":
          applyDelta(newData.missions, "finishInNHour", delta, "missions.finishInNHour");
          break;
        case "missions-extraTimeRequest":
          applyDelta(newData.missions, "extraTimeRequest", delta, "missions.extraTimeRequest");
          break;
        case "sites-total":
          applyDelta(newData.sites, "total", delta, "sites.total");
          break;
        case "sites-inRepair":
          applyDelta(newData.sites, "inRepair", delta, "sites.inRepair");
          break;
        default:
          // console.warn("❓ Unknown fieldname (switch default):", update.fieldname);
          // console.groupEnd();
          return prev;
      }

      // console.log("📊 AFTER update:", JSON.stringify(newData.missions));

      try {
        store.commonStore.setReports(newData);
      } catch (e) {
        console.error("setReports error", e);
      }
      // console.groupEnd();
      return newData;
    });

    setChangedData((prev) => [
      ...prev.filter((i) => i.fieldname !== update.fieldname),
      { fieldname: update.fieldname, className },
    ]);

    const t = setTimeout(() => {
      setChangedData((prev) =>
        prev.filter((i) => i.fieldname !== update.fieldname)
      );
      timeoutsRef.current.delete(t);
    }, 5000);
    timeoutsRef.current.add(t);
  });
}, [applyDelta, getUpdateClassName]);


  useEffect(() => {
    logTs("🔄 Dashboard: Loading initial data");
    dashboardMutation.mutate();
  }, []);

  useSignalREvent("DashboardDetail", handleDashboardDetail);
  useSignalREvent("dashboarddetail", handleDashboardDetail);

  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => clearTimeout(id));
      timeoutsRef.current.clear();
    };
  }, []);

  return (
    <div className={Styles.dashboard}>
      <section
        className={formatedClasses(
          Styles,
          "main flex gap-2 w-full h-full items-center"
        )}
      >
        <SitesCard data={data?.sites} changedData={changedData} />
        <div
          className={formatedClasses(
            Styles,
            "dashboard__alarms_missison flex flex-column"
          )}
        >
          <AlarmCard data={data?.alarm} changedData={changedData} />
          <MissionCard data={data?.missions} changedData={changedData} />
        </div>
      </section>

      <SiteBoxHeader />
      <SiteList data={data?.sites?.siteDetails} />
    </div>
  );
});
