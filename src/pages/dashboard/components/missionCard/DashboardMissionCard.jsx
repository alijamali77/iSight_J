import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { store } from "../../../../app/stores/store";
import { formatedClasses } from "../../../../app/utilities/styleFotmatter";
import ExtraTimeMissionRequest from "../../../../components/layout/extraTimeMissionRequest/ExtraTimeMissionRequest";
import Styles from "../../dashboard.module.css";
import DashboardMissionIcon from "./DashboardMissionIcon";

export default function MissionCard({ data }) {
  const [showExtraTimeRequest, setShowExtraTimeRequest] = useState(false);

  const navigate = useNavigate();

  const openMissionInProgressPage = () => {
    store.commonStore.setSelectedTap("inprogress");
    navigate("/admin/missions");
  };
  return (
    <div
      className={formatedClasses(
        Styles,
        "dashboard__alarms bg-white flex flex-column gap-3 w-full rounded-5"
      )}
    >
      <div className={formatedClasses(Styles, "svg__alarms")}>
        <img srcSet="/images/card-top-wave.png" alt="" />
      </div>
      <div
        className={formatedClasses(
          Styles,
          "Dashboard__sites--header flex gap-1"
        )}
      >
        <DashboardMissionIcon />
        <span className="text-lg color-4 pl-2">Missions</span>
      </div>

      <div
        className={formatedClasses(
          Styles,
          "dashboard__alarms--main flex justify-between"
        )}
      >
        <div
          className={formatedClasses(
            Styles,
            "dashboard__alarms--items justify-between  flex"
          )}
        >
          <div
            className={formatedClasses(Styles, "dashboard__alarms--main-item")}
          >
            <div
              className={formatedClasses(
                Styles,
                "flex gap-1 text-sm font-medium leading-6"
              )}
            >
              <span className={formatedClasses(Styles, "color-B")}>
                Start in
              </span>
              <p className={formatedClasses(Styles, "color-4")}>2 hours</p>
              <svg className="svg" width="16px" height="9px">
                <use href="#arrow-btn"></use>
              </svg>
            </div>
            <p className={formatedClasses(Styles, "text-xl")}>
              {data?.startsInNHour}
            </p>
          </div>
          <svg
            className={formatedClasses(
              Styles,
              "svg  hover:bg-dark-gray rounded-full pointer"
            )}
            width="32px"
            height="32px"
            onClick={() => navigate("/admin/missions")}
          >
            <use href="#arrow"></use>
          </svg>
        </div>
        <div
          className={formatedClasses(Styles, "dashboard__alarms--items gap-1")}
        >
          <div
            className={formatedClasses(Styles, "dashboard__alarms--main-item")}
          >
            <div
              className={formatedClasses(
                Styles,
                "flex gap-1 text-sm font-medium leading-6"
              )}
            >
              <span className={formatedClasses(Styles, "color-B")}>
                Finish in{" "}
              </span>
              <p className={formatedClasses(Styles, "color-4")}>2 hours</p>
              <div className={formatedClasses(Styles, "arrow-btn")}>
                <svg className="svg" width="16px" height="9px">
                  <use href="#arrow-btn"></use>
                </svg>
              </div>
            </div>
            <p className={formatedClasses(Styles, "text-xl")}>
              {data?.finishInNHour}
            </p>
          </div>
          <svg
            className={formatedClasses(
              Styles,
              "svg  hover:bg-dark-gray rounded-full pointer"
            )}
            width="32px"
            height="32px"
            onClick={openMissionInProgressPage}
          >
            <use href="#arrow"></use>
          </svg>
        </div>
        <div className={formatedClasses(Styles, "dashboard__alarms--items")}>
          <div
            className={formatedClasses(Styles, "dashboard__alarms--main-item")}
          >
            <span
              className={formatedClasses(
                Styles,
                "text-sm font-medium leading-6 color-B"
              )}
            >
              extra time request
            </span>
            <p className={formatedClasses(Styles, "text-xl color-4")}>
              {data?.extraTimeRequest}
            </p>
          </div>
          <svg
            className={formatedClasses(
              Styles,
              "svg  hover:bg-dark-gray rounded-full pointer"
            )}
            width="32px"
            height="32px"
            onClick={() => store.commonStore.setShowNotification(true)}
          >
            <use href="#arrow"></use>
          </svg>
        </div>
      </div>

      {showExtraTimeRequest && (
        <ExtraTimeMissionRequest
          hideComponent={() => setShowExtraTimeRequest(false)}
        />
      )}
    </div>
  );
}
