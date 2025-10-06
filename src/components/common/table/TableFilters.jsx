import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./table.module.css";

export default observer(function TableFilters() {
  const filters = [
    "All",
    "R1",
    "R2",
    "R3",
    "R4",
    "R5",
    "R6",
    "R7",
    "R8",
    "R9",
    "R10",
  ];
  const { commonStore } = useStore();
  const handleRegionChange = (region) => {
    commonStore.setRegion(region);
    commonStore.TriggerSearch(); // Trigger the API request
  };
  return (
      <div className={formatedClasses(Styles, "p-5 table-filters")}>
        <ul className="flex border rounded-7 w-full divide-x-1 bg-gray overflow-hidden">
          {filters.map((item) => (
              <li
                  className={formatedClasses(Styles, `hover:bg-primary-90 w-full border-r py-3 text-center pointer select-none text-base font-bold ${
                      item === commonStore.region
                          ? "bg-yellow text-black"
                          : "text-gray"
                  }`)}
                  onClick={() => handleRegionChange(item)}
                  key={item}          >
                {item}
              </li>
          ))}
        </ul>
      </div>
  );
});