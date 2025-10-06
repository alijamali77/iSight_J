import { useNavigate } from "react-router-dom";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "../dashboard.module.css";

export default function SitesCard({data,changedData}) {

  const navigate = useNavigate();

  const openMissionInProgressPage = ()=>{
    store.commonStore.setSelectedTap('inprogress');
    navigate('/admin/missions')
  }

  return (
    <div className={formatedClasses(Styles, "Dashboard__sitess rounded-5")}>
      <div
        className={formatedClasses(
          Styles,
          "Dashboard__sites gap-1 flex-wrap flex"
        )}
      >
        <div
          className={formatedClasses(
            Styles,
            "Dashboard__sites--header gap-3 flex"
          )}
        >
          <div
            className={formatedClasses(Styles, "Dashboard__sites--header--svg")}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.70001 18H4.15002C2.72002 18 2 17.28 2 15.85V4.15002C2 2.72002 2.72002 2 4.15002 2H8.45001C9.88001 2 10.6 2.72002 10.6 4.15002V6"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.3699 8.41998V19.58C17.3699 21.19 16.57 22 14.96 22H9.11993C7.50993 22 6.69995 21.19 6.69995 19.58V8.41998C6.69995 6.80998 7.50993 6 9.11993 6H14.96C16.57 6 17.3699 6.80998 17.3699 8.41998Z"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13.3999 6V4.15002C13.3999 2.72002 14.1199 2 15.5499 2H19.8499C21.2799 2 21.9999 2.72002 21.9999 4.15002V15.85C21.9999 17.28 21.2799 18 19.8499 18H17.3699"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 11H14"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 14H14"
                stroke="#44474B"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 22V19"
                stroke="#FFCB05"
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-lg color-4">Sites</span>
        </div>
        <div
          className={formatedClasses(
            Styles,
            "Dashboard__sites--main justify-between"
          )}
        >
          <div
            className={formatedClasses(Styles, "Dashboard__sites--main-item")}
          >
            <span className="text-sm leading-7 color-B">total</span>
            <p className={`text-xl  color-4 ${changedData.fieldname === 'alarm-total' ?  changedData.className  : ''}`}>{data?.total}</p>
          </div>
          <div
            className={formatedClasses(
              Styles,
              "Dashboard__sites--main-svg svg "
            )}
          >
            <svg className="hover:bg-dark-gray rounded-full pointer" onClick={()=>navigate('/admin/sites')} width="32px" height="32px">
              <use href="#arrow"></use>
            </svg>
          </div>
        </div>

        <div
          className={formatedClasses(
            Styles,
            "Dashboard__sites--foother justify-between flex"
          )}
        >
          <div
            className={formatedClasses(
              Styles,
              "Dashboard__sites--foother-item"
            )}
          >
            <span className="text-sm color-B leading-11">In Repair</span>
            <p className={`text-xl leading-4 color-4 ${changedData.fieldname === 'alarm-total' ?  changedData.className  : ''}`}>{data?.inRepair}</p>
          </div>

          <svg onClick={openMissionInProgressPage} className="hover:bg-dark-gray rounded-full pointer svg" width="32px" height="32px">
            <use href="#arrow"></use>
          </svg>
        </div>
      </div>

      <div className={formatedClasses(Styles, "foother__sites--svg")}>
        <img srcSet="/images/card-bottom-wave.png" alt="" />
      </div>
    </div>
  );
}
