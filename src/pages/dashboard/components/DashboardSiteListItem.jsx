import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Alarms from "../../sites/Alarms";
import Styles from "../dashboard.module.css";

export default observer(function SiteBox({ data }) {
  const [selectedTap, setSelectedTap] = useState("Overview");
  const [sitesData, setSitesData] = useState();
  const [searchText, setSearchText] = useState("");

  const identifyAlarmColor = (value) => {
    if (value > 10) return "red";

    if (value > 0) return "yellow";

    return "green";
  };

  const identifyAlarmBackground = (value) => {
    if (value > 10) return "#fff8f8";

    if (value > 0) return "#fffcf3";

    return "#fbfff8";
  };

  const sitesMutation = useMutation({
    mutationFn: () =>
      agent.isite.paginationSitesList(
        1,
        500,
        Number.parseInt(data.title.replace("R", "")),
        "",
        ""
      ),
    onSuccess: (response) => {
      setSitesData(response.body.sites);
    },
  });

  const navigate = useNavigate();

  const GoToDetails = (site) => {
    store.siteStore.setSelectedSite(site);
    navigate(`/admin/sites/details/${site.id}`);
  };

  const changeTap = () => {
    if (selectedTap === "Overview" && !sitesData) {
      sitesMutation.mutate();
    }
    setSelectedTap(selectedTap === "Sites List" ? "Overview" : "Sites List");
  };

  return (
    <li
      className={formatedClasses(
        Styles,
        `box  ${
          selectedTap === "Overview"
            ? "flex flex-column justify-between items-center"
            : "d-block"
        }`
      )}
    >
      <div
        className={formatedClasses(
          Styles,
          "main2-header items-center text-lg justify-between w-full flex"
        )}
        style={{
          backgroundColor: identifyAlarmBackground(data?.totalAlarm),
          maxHeight: "42px",
        }}
      >
        <p>{data.title}</p>
        <div className="flex justify-center items-center gap-3">
          <p
            className={formatedClasses(
              Styles,
              "color-9 text-lg border-buttom px-1"
            )}
          >
            {selectedTap}
          </p>
          <span className="color-B text-lg pointer" onClick={changeTap}>
            {selectedTap === "Sites List" ? "Overview" : "Sites List"}
          </span>
        </div>
        <div
          className={`w-3 h-3 bg-${identifyAlarmColor(
            data?.totalAlarm
          )} rounded-full`}
        ></div>
      </div>
      {selectedTap === "Overview" ? (
        <>
          <div
            className={formatedClasses(
              Styles,
              "main2-content--title flex w-full  items-center p-7 justify-between"
            )}
          >
            <div className="flex flex-column gap-4 justify-center items-center">
              <span className=" text-sm color-B ">Alarms/Total</span>
              <h5 className="text-xl font-normal w-full text-left">
                {data?.totalActiveAlarms}
                <span className="text-sm color-B">/{data?.totalAlarm}</span>
              </h5>
            </div>
            <div className="flex flex-column gap-4 justify-center items-center">
              <span className=" text-sm color-B ">Repair-Alarm</span>
              <h5 className="text-xl font-normal w-full text-center">
                {data?.totalAlarmRepair}
              </h5>
            </div>
            <div className="flex flex-column gap-4 justify-center items-center">
              <span className=" text-sm color-B ">Repair</span>
              <h5 className="text-xl font-normal w-full text-center">
                {data?.totalRepair}
              </h5>
            </div>
          </div>
          <div
            className={formatedClasses(
              Styles,
              "main3-content--title h-full w-full  px-6 flex"
            )}
          >
            <div className="flex flex-column justify-evenly text-xs color-B w-max-content">
              <span className="w-max-content">Province</span>
              <span className="w-max-content">Total Alarms</span>
              <span className="w-max-content">Repair-Alarms</span>
              <span className="w-max-content">Repairs</span>
            </div>
            <div className="flex overflow-x-auto text-xs color-B px-1 gap-5">
              {data?.provinces &&
                Array.from({ length: 1 }).map((_, i) =>
                  Object.keys(data.provinces)?.map((key, index) => (
                    <div
                      key={index}
                      className="flex flex-column justify-evenly items-center text-sm font-medium color-4 flex-child-0 w-max-content"
                    >
                      <p>{key}</p>
                      <p>{data.provinces[key]?.totalAlarm}</p>
                      <p>{data.provinces[key]?.totalAlarmRepair}</p>
                      <p>{data.provinces[key]?.totalRepair}</p>
                    </div>
                  ))
                )}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="p-3">
            <input
              type="text"
              placeholder="search in sites’ names or location..."
              className="border rounded-3 py-2 px-4 text-sm w-full"
              onKeyUp={(e) => setSearchText(e.target.value)}
            />
            <ul
              className="mt-4"
              style={{ overflowY: "auto", maxHeight: "172px" }}
            >
              {sitesData
                ?.filter(
                  (b) =>
                    b.siteId.includes(searchText) ||
                    b.province.includes(searchText) ||
                    b.city.includes(searchText)
                )
                ?.map((item) => (
                  <li className="flex justify-between items-center mb-3">
                    <p className="text-base pointer"      onClick={() => GoToDetails(item)}>
                      {item.siteId} - {item.province} - {item.city}
                    </p>
                    <div
                      onClick={() =>
                        store.modalStore.open(
                          <Alarms data={item.deviceIOs} />,
                          "Alarms"
                        )
                      }
                      className="pointer select-none flex-row gap-3 flex items-center border border-gray px-2 py-1 rounded-7 w-max-content"
                    >
                      <p className="mt-1 color-4 text-sm">
                        {item.deviceIOs.length}
                      </p>
                      <svg width="20px" height="20px">
                        <use href="#icon-alarm"></use>
                      </svg>
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        </>
      )}
    </li>
  );
});
