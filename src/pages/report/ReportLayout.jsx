import React from "react";
import { Outlet } from "react-router-dom";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import DashboardReports from "../../components/dashboard/DashboardReports";
import ReportLayoutFilters from "./components/ReportLayoutFilters";
import Styles from "./report.module.css";

export default function ReportLayout() {
  return (
    <div className={formatedClasses(Styles, "report pb-5")}>
      <DashboardReports />
      <ReportLayoutFilters />
      <Outlet />
    </div>
  );
}
