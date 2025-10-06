import React from "react";

export default function Alarms({data}) {
  const identifyAlarmType = (alarmType) => {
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

  return (
    <ul className="divide-bottom">
      {data?.map((item, index) => (
       
        <li className="py-3 flex gap-2 items-center" key={item.id}>
        
          <span
            className={`block rounded-full w-2 h-2 bg-${identifyAlarmType(item.alarmType)}`}
          ></span>
          <p className={`text-${identifyAlarmType(item.alarmType)}`}>{item.name}</p>
        </li>
      ))}
    </ul>
  );
}
