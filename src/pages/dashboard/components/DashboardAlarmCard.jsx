import { useNavigate } from "react-router-dom";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "../dashboard.module.css";
export default function AlarmCard({ data }) {
  const navigate = useNavigate();
  return (
    <div
      className={formatedClasses(
        Styles,
        "dashboard__alarms bg-white flex flex-column gap-3 w-full rounded-5"
      )}
    >
      <div>
        <div className={formatedClasses(Styles, "svg__alarms")}>
          <img srcSet="/images/card-top-wave.png" alt="" />
        </div>
        <div
          className={formatedClasses(
            Styles,
            "Dashboard__sites--header flex gap-1"
          )}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 8C0 3.58172 3.58172 0 8 0H40C44.4183 0 48 3.58172 48 8V40C48 44.4183 44.4183 48 40 48H8C3.58172 48 0 44.4183 0 40V8Z"
              fill="#FFCB05"
              fillOpacity="0.08"
            />
            <path
              d="M14 34H34"
              stroke="#FFCB05"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24 18C19.03 18 15 22.03 15 27V34H33V27C33 22.03 28.97 18 24 18Z"
              stroke="#FFCB05"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24 14V15"
              stroke="#44474B"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 16L17 17"
              stroke="#44474B"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M32 16L31 17"
              stroke="#44474B"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-lg color-4 pl-2">Alarms</span>
        </div>
      </div>
      <div>
        <div
          className={formatedClasses(
            Styles,
            "dashboard__alarms--main flex flex-wrap justify-between"
          )}
        >
          <div
            className={formatedClasses(
              Styles,
              "dashboard__alarms--items justify-between"
            )}
          >
            <div
              className={formatedClasses(
                Styles,
                "dashboard__alarms--main-item"
              )}
            >
              <span className="leading-6 text-sm font-medium color-B">
                Total
              </span>
              <p className="text-xl">{data?.total}</p>
            </div>
            <svg className="svg hover:bg-dark-gray rounded-full pointer" onClick={()=>navigate('/admin/reports/sites/activeAlarms')} width="32px" height="32px">
              <use href="#arrow"></use>
            </svg>
          </div>
          <div className={formatedClasses(Styles, "dashboard__alarms--items")}>
            <div
              className={formatedClasses(
                Styles,
                "dashboard__alarms--main-item"
              )}
            >
              <span className="text-sm font-medium color-B leading-6">
                In Repair
              </span>
              <p className="text-xl">{data?.repair}</p>
            </div>
            <svg className="svg hover:bg-dark-gray rounded-full pointer" style={{opacity:0}} width="32px" height="32px">
              <use href="#arrow"></use>
            </svg>
          </div>
          <div className={formatedClasses(Styles, "dashboard__alarms--items")}>
            <div
              className={formatedClasses(
                Styles,
                "dashboard__alarms--main-item"
              )}
            >
              <div className="flex gap-1 text-sm font-medium leading-6">
                <div className="flex gap-1 text-sm font-medium leading-6">
                  <span className=" color-B ">Total in </span>
                  <p className="color-4">2 hours</p>
                </div>
                <div className="arrow-btn ">
                  <svg className="svg" width="16px" height="9px">
                    <use href="#arrow-btn"></use>
                  </svg>
                </div>
              </div>
              <p className="text-xl">{data?.totalInNHour}</p>
            </div>
            <svg className="svg hover:bg-dark-gray rounded-full pointer" style={{opacity:0}} width="32px" height="32px">
              <use href="#arrow"></use>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
