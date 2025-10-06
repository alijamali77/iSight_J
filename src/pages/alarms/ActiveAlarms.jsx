import { useState } from "react";
import ActiveAlarmsList from "./ActiveAlarmsList";
export default function ActiveAlarms({
  data,
  isLoading,
  selectedAlarm,
  closedAlarmsId,
}) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  return (
    <>
      <div className="flex items-center p-5 gap-5">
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
            <h3 className="text-lg">Active Alarms</h3>
          </>
        ) : (
          <>
            <div className="border flex items-center justify-center w-9 h-9 hover:bg-dark-gray rounded-full pointer  flex-child-0">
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
      <ActiveAlarmsList
        selectedAlarm={selectedAlarm}
        isLoading={isLoading}
        data={data}
        searchText={searchText}
        closedAlarmsId={closedAlarmsId}
      />
    </>
  );
}
