import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "../dashboard.module.css";

export default function DashboardSiteBoxHeader() {
  return (
    <section className={formatedClasses(Styles, "main-2 flex justify-between")}>
      <p className={formatedClasses(Styles, "main-2-name text-xl font-medium")}>
        Sites
      </p>
      <div className="gap-6 text-lg center flex">
        <div
          className={formatedClasses(
            Styles,
            "main2-text text-lg  gap-2 flex items-center"
          )}
        >
          <div className="h-3 w-3 rounded-full bg-green"></div>
          <p className="text-lg color-4">0 Alarms</p>
        </div>

        <div className={formatedClasses(Styles, "main2-text text-lg  gap-2 flex items-center")}>
          <div className="h-3 w-3 rounded-full bg-yellow"></div>
          <p className="text-lg color-4">Between 0 To 10 Alarms</p>
        </div>

        <div className={formatedClasses(Styles,"main2-text text-lg  gap-2 flex items-center")}>
          <div className="h-3 w-3 rounded-full bg-red"></div>
          <p className="text-lg color-4">More Than 10 Alarms</p>
        </div>
        <svg
          className={formatedClasses(Styles, "svg-absolute")}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.99984 18.3332C14.5832 18.3332 18.3332 14.5832 18.3332 9.99984C18.3332 5.4165 14.5832 1.6665 9.99984 1.6665C5.4165 1.6665 1.6665 5.4165 1.6665 9.99984C1.6665 14.5832 5.4165 18.3332 9.99984 18.3332Z"
            stroke="#292D32"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 6.6665V10.8332"
            stroke="#292D32"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.99561 13.3335H10.0031"
            stroke="#292D32"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
