import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../app/agent";
import { useStore } from "../../app/stores/store";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import TableFilters from "../../components/common/table/TableFilters";
import ActiveAlarms from "./ActiveAlarms";
import ClearedAlarms from "./ClearedAlarms";
import Styles from "./alarmDashboard.module.css";

export default observer(function AlarmDashboardView() {
  const [data, setData] = useState(null);
  const [selectedAlarm, setSelectedAlarm] = useState();
  const { commonStore , accountStore } = useStore();
  const [closedAlarmsId, setClosedAlarmsId] = useState([]);

  const alarmMutation = useMutation({
    mutationFn: (region) => agent.isite.alarms.dashboard(region),
    onSuccess: (response) => {
      setData(response.body);
    },
  });

  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!accountStore.userDetails.permissions.includes("AlarmMonitoring"))
      navigate("/403");
  }, []);

  useEffect(() => {
    commonStore.connection?.on("CloseAlarms", (alarm) => {
      setClosedAlarmsId([...closedAlarmsId, alarm.alarmId]);

      setTimeout(() => {
        setClosedAlarmsId(closedAlarmsId.filter((id) => id !== alarm.alarmId));
        if (alarm.category === "activeAlarms") {
          setData((prevData) => {
            let updatedAlarms = Object.fromEntries(
                Object.entries(prevData.activeAlarms).map(([region, alarms]) => [
                  region,
                  alarms.filter((a) => a.id !== alarm.alarmId),
                ])
            );

            return { ...prevData, activeAlarms: updatedAlarms };
          });
        } else {
          setData((prevData) => {
            let updatedAlarms = Object.fromEntries(
                Object.entries(prevData.clearAlarms).map(([region, alarms]) => [
                  region,
                  alarms.filter((a) => a.id !== alarm.alarmId),
                ])
            );

            return {
              activeAlarms: data.activeAlarms,
              clearAlarms: updatedAlarms,
            };
          });
        }
      }, 5000);
    });

    return () => commonStore.connection?.off("CloseAlarms");
  }, [commonStore.connection, data]);

  useEffect(() => {
    alarmMutation.mutate(
        commonStore.region === "All" ? null : commonStore.region
    );
  }, [commonStore.region]);


  return (
      <div className="pb-5">
        <div style={{ marginInline: "-20px" }}>
          <TableFilters />
        </div>
        <div
            className={formatedClasses(
                Styles,
                "table-container flex gap-3 items-start"
            )}
        >
          <div
              className={formatedClasses(
                  Styles,
                  "w-half bg-white rounded-3 alarm-table"
              )}
          >
            <ActiveAlarms
                selectedAlarm={selectedAlarm}
                isLoading={alarmMutation.isPending}
                data={data?.activeAlarms}
                closedAlarmsId={closedAlarmsId}
            />
          </div>
          <div
              className={formatedClasses(
                  Styles,
                  "w-half bg-white rounded-3 alarm-table"
              )}
          >
            <ClearedAlarms
                setSelectedAlarm={setSelectedAlarm}
                selectedAlarm={selectedAlarm}
                isLoading={alarmMutation.isPending}
                data={data?.clearAlarms}
                closedAlarmsId={closedAlarmsId}
            />
          </div>
        </div>
      </div>
  );
});