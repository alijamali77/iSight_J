import React from "react";
import ReportLayoutFilters from "../../../pages/report/components/ReportLayoutFilters";
import ReportSiteActiveAlarms from "../../../pages/report/sites/ReportSiteActiveAlarms";

// this file hold the triggering of the common store to hold the search request until all the data been sent to back
export default function Report() {
    return (
        <div>
            <ReportLayoutFilters />
            <ReportSiteActiveAlarms />
        </div>
    );
}