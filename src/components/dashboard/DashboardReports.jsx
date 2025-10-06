import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import agent from "../../app/agent";
import { store } from "../../app/stores/store";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import Styles from "./dashboardData.module.css";

export default observer(function DashboardReports({ showFull }) {
  const [data, setData] = useState();

  const dashboardMutation = useMutation({
    mutationFn: () => agent.isite.dashboard(),
    onSuccess: (data) => {
      setData(data.body);
      store.commonStore.setReports(data.body);
    },
  });

  useEffect(() => {
    if (!store.commonStore.reports) dashboardMutation.mutate();
    else setData(store.commonStore.reports);

    store.commonStore?.connection?.on("DashboardDetail", (data) => {
      setData((prevData) => {
        let newData = { ...prevData };
        if (data.fieldname === "alarm-totalInNHour")
          newData.alarm.totalInNHour += data.value;
        else if (data.fieldname === "alarm-total")
          newData.alarm.total += data.value;
        else if (data.fieldname === "alarm-repair")
          newData.alarm.repair += data.value;
        else if (data.fieldname === "missions-startsInNHour")
          newData.missions.startsInNHour += data.value;
        else if (data.fieldname === "missions-finishInNHour")
          newData.missions.finishInNHour += data.value;
        else if (data.fieldname === "missions-extraTimeRequest")
          newData.missions.extraTimeRequest += data.value;
        else if (data.fieldname === "sites-total")
          newData.sites.total += data.value;
        else if (data.fieldname === "sites-inRepair")
          newData.sites.inRepair += data.value;

        store.commonStore.setReports(newData);

        return newData;
      });
    });

    return () => store.commonStore?.connection?.off("DashboardDetail");
  }, [store.commonStore.connection]);

  if (!store.accountStore.showAlarmMenu) return null;

  return (
  
      <ul style={{marginBottom:'20px'}}
        className={formatedClasses(
          Styles,
          `ul-item--header flex mt-5   ${
            store.commonStore.showSidebar && !showFull ? "mini" : null
          }`
        )}
      >
        <li
          className={formatedClasses(
            Styles,
            " li-item--header gap-4 redius-left flex center"
          )}
        >
          <div className="flex items-center">
            <svg
              width="48"
              height="49"
              viewBox="0 0 48 49"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={formatedClasses(
                Styles,
                "report-header-icon sites-icon"
              )}
            >
              <path
                d="M0 8.5C0 4.08172 3.58172 0.5 8 0.5H40C44.4183 0.5 48 4.08172 48 8.5V40.5C48 44.9183 44.4183 48.5 40 48.5H8C3.58172 48.5 0 44.9183 0 40.5V8.5Z"
                fill="#FFCB05"
                fillOpacity="0.08"
              />
              <path
                d="M18.7 30.5H16.15C14.72 30.5 14 29.78 14 28.35V16.65C14 15.22 14.72 14.5 16.15 14.5H20.45C21.88 14.5 22.6 15.22 22.6 16.65V18.5"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M29.3699 20.92V32.08C29.3699 33.69 28.57 34.5 26.96 34.5H21.1199C19.5099 34.5 18.7 33.69 18.7 32.08V20.92C18.7 19.31 19.5099 18.5 21.1199 18.5H26.96C28.57 18.5 29.3699 19.31 29.3699 20.92Z"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M25.3999 18.5V16.65C25.3999 15.22 26.1199 14.5 27.5499 14.5H31.8499C33.2799 14.5 33.9999 15.22 33.9999 16.65V28.35C33.9999 29.78 33.2799 30.5 31.8499 30.5H29.3699"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 23.5H26"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M22 26.5H26"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 34.5V31.5"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div>
              <p className="color-B text-xs">In-Repair / Total Sites</p>
            </div>
            <div className=" leading-9 gap-1 flex">
              <p className="text-base">{data?.sites?.inRepair}</p>
              <p className="color-B text-xs">/</p>
              <p className="color-B text-base">{data?.sites?.total}</p>
            </div>
          </div>
        </li>
        <li
          className={formatedClasses(
            Styles,
            "li-item--header1 gap-4 flex center "
          )}
        >
          <div className="flex items-center">
            <svg
              viewBox="0 0 48 49"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={formatedClasses(Styles, "report-header-icon")}
            >
              <path
                d="M0 8.5C0 4.08172 3.58172 0.5 8 0.5H40C44.4183 0.5 48 4.08172 48 8.5V40.5C48 44.9183 44.4183 48.5 40 48.5H8C3.58172 48.5 0 44.9183 0 40.5V8.5Z"
                fill="#FFCB05"
                fillOpacity="0.08"
              />
              <path
                d="M14 34.5H34"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 18.5C19.03 18.5 15 22.53 15 27.5V34.5H33V27.5C33 22.53 28.97 18.5 24 18.5Z"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 14.5V15.5"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M16 16.5L17 17.5"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M32 16.5L31 17.5"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className=" justify-between gap-8 flex ">
            <div>
              <p className="color-B text-xs  text-left flex">
                Repair / Total Alarms
              </p>
              <div className="  gap-1 flex">
                <p className="text-base leading-9">
                  {data?.alarm?.repair} / {data?.alarm?.total}
                </p>
                {/* <span className=" text-2xs leading-9 color-red">
                (2 New Alarms)
              </span> */}
              </div>
            </div>
            <div className="  gap-1 flex-column text-left">
              <p className="text-xs color-B ">Total Alarms in 2 hours</p>
              <span className="  text-lg leading-9  ">
                {data?.alarm?.totalInNHour}{" "}
              </span>
            </div>
          </div>
        </li>

        <li
          className={formatedClasses(
            Styles,
            "li-item--header2 gap-1 width-42    gap-4   redius-right flex  center"
          )}
        >
          <div className="flex items-center">
            <svg
              width="48"
              height="49"
              viewBox="0 0 48 49"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className={formatedClasses(Styles, "report-header-icon")}
            >
              <path
                d="M0 8.5C0 4.08172 3.58172 0.5 8 0.5H40C44.4183 0.5 48 4.08172 48 8.5V40.5C48 44.9183 44.4183 48.5 40 48.5H8C3.58172 48.5 0 44.9183 0 40.5V8.5Z"
                fill="#FFCB05"
                fillOpacity="0.08"
              />
              <path
                d="M29.9976 19.66C29.9376 19.65 29.8676 19.65 29.8076 19.66C28.4276 19.61 27.3276 18.48 27.3276 17.08C27.3276 15.65 28.4776 14.5 29.9076 14.5C31.3376 14.5 32.4876 15.66 32.4876 17.08C32.4776 18.48 31.3776 19.61 29.9976 19.66Z"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M28.9675 26.9402C30.3375 27.1702 31.8475 26.9302 32.9075 26.2202C34.3175 25.2802 34.3175 23.7402 32.9075 22.8002C31.8375 22.0902 30.3075 21.8502 28.9375 22.0902"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.9675 19.66C18.0275 19.65 18.0975 19.65 18.1575 19.66C19.5375 19.61 20.6375 18.48 20.6375 17.08C20.6375 15.65 19.4875 14.5 18.0575 14.5C16.6275 14.5 15.4775 15.66 15.4775 17.08C15.4875 18.48 16.5875 19.61 17.9675 19.66Z"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18.9975 26.9402C17.6275 27.1702 16.1175 26.9302 15.0575 26.2202C13.6475 25.2802 13.6475 23.7402 15.0575 22.8002C16.1275 22.0902 17.6575 21.8502 19.0275 22.0902"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24.0001 27.1307C23.9401 27.1207 23.8701 27.1207 23.8101 27.1307C22.4301 27.0807 21.3301 25.9507 21.3301 24.5507C21.3301 23.1207 22.4801 21.9707 23.9101 21.9707C25.3401 21.9707 26.4901 23.1307 26.4901 24.5507C26.4801 25.9507 25.3801 27.0907 24.0001 27.1307Z"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M21.09 30.2813C19.68 31.2213 19.68 32.7613 21.09 33.7013C22.69 34.7713 25.31 34.7713 26.91 33.7013C28.32 32.7613 28.32 31.2213 26.91 30.2813C25.32 29.2213 22.69 29.2213 21.09 30.2813Z"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className=" justify-between borderbuttom flex gap-8 ">
            <div>
              <p className="color-B text-xs  text-left">
                Missions starts / finished in 2 hours
              </p>
              <div className="  gap-1 flex">
                <p
                  className="text-base leading-9
"
                >
                  {data?.missions?.startsInNHour} /{" "}
                  {data?.missions?.finishInNHour}
                </p>
              </div>
            </div>
            <div className="  gap-1 flex-column text-left">
              <p
                className="text-xs
color-B "
              >
                Extra Time Request
              </p>
              <span className="  text-base leading-9 text-left">
                {data?.missions?.extraTimeRequest}
              </span>
            </div>
          </div>
        </li>
      </ul>
        
     
     
  );
});
