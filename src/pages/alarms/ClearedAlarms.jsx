import { useState } from "react";
import ClearedAlarmsList from "./ClearedAlarmsList";

export default function ClearedAlarms({
  data,
  selectedAlarm,
  setSelectedAlarm,
  closedAlarmsId
}) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");

  const identifyAlarmType = (alarmType) => {
    switch (alarmType) {
      case "Repair":
        return "green";
      case "AlarmRepair":
        return "orange";
      case "Alarm":
        return "red";
      case "None":
        return "blue";
      default:
        return "gray";
    }
  };

  const alarms = ["All", "AlarmRepair", "Alarm"];
  const [openAlarms, setOpenAlarms] = useState(false);

  return (
    <>
      <div className="flex items-center p-5 justify-between ">
        <div className="flex items-center gap-5">
          {!showSearch ? (
            <>
              <div className="border flex items-center justify-center w-9 h-9 hover:bg-dark-gray rounded-full pointer  flex-child-0">
                <svg
                  width="20px"
                  height="20px"
                  className="pointer"
                  onClick={() => setShowSearch(true)}
                >
                  <use href="#icon-search"></use>
                </svg>
              </div>
              <h3 className="text-lg">Cleared Alarms</h3>
            </>
          ) : (
            <>
              <div className="border flex items-center justify-center w-9 h-9 hover:bg-dark-gray rounded-full pointer flex-child-0">
                <svg
                  width="20px"
                  height="20px"
                  className="pointer"
                  onClick={() => setShowSearch(false)}
                >
                  <use href="#icon-close"></use>
                </svg>
              </div>
              <input
                onKeyUp={(e) => setSearchText(e.target.value)}
                className="w-full h-full border-none border-b text-base"
              ></input>
            </>
          )}
        </div>
        <div
          className="flex items-center gap-2  pointer  relative"
          onClick={() => setOpenAlarms(!openAlarms)}
        >
          <p className="color-4 text-lg select-none">
            {selectedAlarm ?? "All Alarms"}
          </p>
          <svg className="w-5 h-5">
            <use href="#icon-arrow-down"></use>
          </svg>
          <ul
            className={
              "absolute top-full bg-white w-full z-index-10 divide-bottom rounded-2 w-max-content"
            }
            style={{
              boxShadow: "0 0 10px rgba(0,0,0,.1)",
              transformOrigin: "top",
              transform: openAlarms ? "scaleY(1)" : "scaleY(0)",
              transition: ".3s",
            }}
          >
            {alarms.map((item) => (
              <li key={item}
                onClick={() => setSelectedAlarm(item === "All" ? null : item)}
                className={`py-1 pointer px-3 text-base hover:bg-dark-gray text-${identifyAlarmType(
                  item
                )}`}
              >
                {item}

             
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ClearedAlarmsList
        searchText={searchText}
        selectedAlarm={selectedAlarm}
        data={data}
        closedAlarmsId={closedAlarmsId}
      />
    </>
  );
}
