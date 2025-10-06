import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./siteDetaila.module.css";
import { CgDanger } from "react-icons/cg";
import { Tooltip } from "antd"; // Import Tooltip from Antd

export default function SiteAlarm({ data, isUp }) {
  const identifyAlarmType = (alarmType) => {
    if (!isUp) return "gray";

    switch (alarmType) {
      case "Repair":
        return "blue";
      case "AlarmRepair":
        return "orange";
      case "Alarm":
        return "red";
      default:
        return "green";
    }
  };

  const alarmTypes = [
    {
      title: "Repair-Alarm",
      color: "orange",
      tooltip: "Without authorized access, the sensor has been activated (critical)"
    },
    {
      title: "Unauthorized Access",
      color: "red",
      tooltip: "With authorized access, a sensor that is unauthorized has been activated (substantial)"
    },
    {
      title: "Repair",
      color: "blue",
      tooltip: "With authorized access, an authorized sensor is open (safe)"
    },
    {
      title: "Safe",
      color: "green",
      tooltip: "The sensor is deactivated (safe)"
    },
  ];

  return (
      <div
          className={formatedClasses(
              Styles,
              "Dangerss relative pb-3 rounded-3 bg-gray flex flex-column gap-6"
          )}
      >
        <div className="flex flex-row justify-between px-3 pt-1">
          <div className="flex-wrap gap-4 flex justify-between pt-3">
            <div className="flex-wrap gap-5 flex">
              {data?.map((item) => {
                const alarmColor = identifyAlarmType(item.alarmType);
                const shouldPing = alarmColor !== "green" && alarmColor !== "gray";

                return (
                    <div key={item.id} className="flex-row gap-2 flex items-center">
                      <div
                          className={`point-8 bg-${alarmColor} ${
                              shouldPing ? "animate-ping mb-1" : ""
                          }`}
                      ></div>
                      <p className={`text-xs text-${alarmColor} pr-1`}>
                        {item.name}
                      </p>
                    </div>
                );
              })}
            </div>
          </div>
        </div>
        <div
            className={formatedClasses(
                Styles,
                "DangerssNon flex flex-wrap gap-3 px-3"
            )}
        >
          {isUp &&
              alarmTypes.map((type) => (
                  <div key={type.title} className="flex-row gap-1 flex items-center">
                    <div className={`point-8 bg-${type.color}`}></div>
                    <p className="text-2xs color-B font-semibold">{type.title}</p>
                    <Tooltip title={type.tooltip} placement="top">
                <span>
                  <CgDanger className="w-4 h-4 text-gray-500" />
                </span>
                    </Tooltip>
                  </div>
              ))}
        </div>

        <div
            className={formatedClasses(
                Styles,
                !isUp
                    ? "buttom-gray"
                    : data?.find((item) => identifyAlarmType(item.alarmType) === "red")
                        ? "buttom-red"
                        : "buttom-green"
            )}
        >
          {" "}
        </div>
      </div>
  );
}