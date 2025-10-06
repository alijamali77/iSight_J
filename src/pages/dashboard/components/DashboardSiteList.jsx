import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "../dashboard.module.css";
import SiteListItem from "./DashboardSiteListItem";

export default observer(function DashboardSiteList({ data }) {
  const [sitesData, setSitesData] = useState(data);

  useEffect(() => {
    setSitesData(sitesData ?? data);

    const handler = (cData) => {
      setSitesData((prevSitesData) => {
        const updatedSitesData = { ...prevSitesData };
        const updatedRegion = { ...updatedSitesData[cData.region] };

        // همیشه totalActiveAlarms را بروز کن
        updatedRegion.totalActiveAlarms = Math.max(
          (updatedRegion.totalActiveAlarms ?? 0) + (cData.value ?? 0),
          0
        );

        // 🎯 به تناسب نوع آلارم، فیلد درست را آپدیت کن
        if (cData.alarmType === "Alarm") {
          updatedRegion.totalAlarm = Math.max(
            (updatedRegion.totalAlarm ?? 0) + (cData.value ?? 0),
            0
          );
        } else if (cData.alarmType === "RepairAlarm") {
          updatedRegion.totalAlarmRepair = Math.max(
            (updatedRegion.totalAlarmRepair ?? 0) + (cData.value ?? 0),
            0
          );
        } else if (cData.alarmType === "Repair") {
          updatedRegion.totalRepair = Math.max(
            (updatedRegion.totalRepair ?? 0) + (cData.value ?? 0),
            0
          );
        } else if (cData.alarmType === "None") {
          // ⛔ موقع بستن آلارم، از totalAlarm کم می‌کنیم
          updatedRegion.totalAlarm = Math.max(
            (updatedRegion.totalAlarm ?? 0) + (cData.value ?? 0),
            0
          );
        } else {
          console.warn("⚠️ SitesDetail: unknown alarmType", cData);
        }

        // اگر استان وجود داشت، بروزش کن
        if (updatedRegion.provinces[cData.province]) {
          const updatedProvince = {
            ...updatedRegion.provinces[cData.province],
          };

          updatedProvince.totalActiveAlarms = Math.max(
            (updatedProvince.totalActiveAlarms ?? 0) + (cData.value ?? 0),
            0
          );

          if (cData.alarmType === "Alarm") {
            updatedProvince.totalAlarm = Math.max(
              (updatedProvince.totalAlarm ?? 0) + (cData.value ?? 0),
              0
            );
          } else if (cData.alarmType === "RepairAlarm") {
            updatedProvince.totalAlarmRepair = Math.max(
              (updatedProvince.totalAlarmRepair ?? 0) + (cData.value ?? 0),
              0
            );
          } else if (cData.alarmType === "Repair") {
            updatedProvince.totalRepair = Math.max(
              (updatedProvince.totalRepair ?? 0) + (cData.value ?? 0),
              0
            );
          } else if (cData.alarmType === "None") {
            updatedProvince.totalAlarm = Math.max(
              (updatedProvince.totalAlarm ?? 0) + (cData.value ?? 0),
              0
            );
          }

          // ✅ دوباره total استان را حساب کن
          updatedProvince.total =
            (updatedProvince.totalAlarm ?? 0) +
            (updatedProvince.totalAlarmRepair ?? 0) +
            (updatedProvince.totalRepair ?? 0);

          updatedRegion.provinces[cData.province] = updatedProvince;
        }

        // ✅ دوباره total ناحیه را حساب کن
        updatedRegion.total =
          (updatedRegion.totalAlarm ?? 0) +
          (updatedRegion.totalAlarmRepair ?? 0) +
          (updatedRegion.totalRepair ?? 0);

        updatedSitesData[cData.region] = updatedRegion;
        return updatedSitesData;
      });
    };

    store.commonStore.connection?.on("SitesDetail", handler);
    return () => store.commonStore.connection?.off("SitesDetail", handler);
  }, [store.commonStore.connection, data]);

  return (
    <section
      className={formatedClasses(
        Styles,
        "boxss flex items-center justify-center gap-3"
      )}
    >
      <ul
        className={formatedClasses(
          Styles,
          "w-full boxss flex-wrap items-center justify-center gap-3 flex"
        )}
      >
        {sitesData &&
          Object.keys(sitesData)?.map((key) => (
            <SiteListItem data={{ ...sitesData[key], title: key }} key={key} />
          ))}
      </ul>
    </section>
  );
});
