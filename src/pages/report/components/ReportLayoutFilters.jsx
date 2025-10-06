import { observer } from "mobx-react-lite";
import { store } from "../../../app/stores/store";
import { downloadExcel } from "../../../app/utilities/commonUtility";
import TableSearchBox from "../../../components/common/table/TableSearchBox";
import ProvincesDropdown from "../../../components/common/table/ProvincesDropdown";
import CitiesDropdown from "../../../components/common/table/CitiesDropdown";
import TableSearchDateAndTime from "../../../components/common/table/TableSearchDateAndTime";
import { CiSearch } from "react-icons/ci";
import { PiExport } from "react-icons/pi";
import agent from "../../../app/agent";
import { toast } from "react-toastify";
import { getDate, getTime } from "../../../app/utilities/datetimeUtility";
import { useLocation } from "react-router-dom";
import { useRef } from "react";

export default observer(function ReportLayoutFilters() {
    const { commonStore } = store;
    const location = useLocation();
    const searchBoxRef = useRef(null);

    const handleSearch = (searchTerm) => {
        commonStore.setSearchText(searchTerm);
        commonStore.TriggerSearch();
    };

    const handleExport = async () => {
        const hasFilters =
            commonStore.province ||
            commonStore.city ||
            commonStore.region !== "All" ||
            commonStore.searchText ||
            commonStore.fromDate ||
            commonStore.toDate;

        if (!hasFilters) {
            toast.error("Please apply at least one filter before exporting.");
            return;
        }

        try {
            let exportMethod;
            let fileNamePrefix;
            let response;

            if (location.pathname.includes("/reports/sites/activeAlarms")) {
                exportMethod = agent.isite.alarms.exportActiveAlarms;
                fileNamePrefix = "site-active-alarms-export";
                response = await exportMethod(
                    commonStore.province,
                    commonStore.city,
                    commonStore.region,
                    commonStore.pagination.currentPage,
                    commonStore.pagination.size,
                    commonStore.searchText,
                    commonStore.fromDate,
                    commonStore.toDate
                );
            } else if (location.pathname.includes("/reports/sites/withComment")) {
                exportMethod = agent.isite.alarms.exportWithCommentAlarms;
                fileNamePrefix = "site-with-comment-alarms-export";
                response = await exportMethod(
                    commonStore.province,
                    commonStore.city,
                    commonStore.region,
                    commonStore.pagination.currentPage,
                    commonStore.pagination.size,
                    commonStore.searchText,
                    commonStore.fromDate,
                    commonStore.toDate
                );
            } else if (location.pathname.includes("/reports/sites/withoutComment")) {
                exportMethod = agent.isite.alarms.exportWithoutCommentAlarms;
                fileNamePrefix = "site-without-comment-alarms-export";
                response = await exportMethod(
                    commonStore.province,
                    commonStore.city,
                    commonStore.region,
                    commonStore.pagination.currentPage,
                    commonStore.pagination.size,
                    commonStore.searchText,
                    commonStore.fromDate,
                    commonStore.toDate
                );
            } else if (location.pathname.includes("/reports/notifications")) {
                exportMethod = agent.isite.exportReportNotification;
                fileNamePrefix = `notification-report-${commonStore.notificationType.toLowerCase()}-export`;
                response = await exportMethod(
                    commonStore.notificationType,
                    commonStore.province,
                    commonStore.city,
                    commonStore.region,
                    commonStore.pagination.currentPage,
                    commonStore.pagination.size,
                    commonStore.searchText,
                    commonStore.fromDate,
                    commonStore.toDate
                );
            } else {
                throw new Error("Unknown report type");
            }

            if (!response || !response.body) {
                toast.error("No data available to export.");
                return;
            }

            let excelData;
            if (location.pathname.includes("/reports/notifications")) {
                if (!response.body.notices || response.body.notices.length === 0) {
                    toast.error("No data available to export.");
                    return;
                }
                excelData = response.body.notices.map((item) => ({
                    "Site Name": `${item.siteIdName} - ${item.province} - ${item.city}`,
                    Trigger: `${item.trigger} --- ${item.triggerDetail}`,
                    "Sent To": item.username,
                    "Sent Date": `${getDate(item.resultCreateAt)} ${getTime(item.resultCreateAt)}`,
                }));
            } else {
                if (!response.body.alarms || response.body.alarms.length === 0) {
                    toast.error("No data available to export.");
                    return;
                }
                excelData = response.body.alarms.map((item) => {
                    const startTimeDate = new Date(Date.parse(item.startTime));
                    const endTimeDate = item.endTime ? new Date(Date.parse(item.endTime)) : null;

                    const baseData = {
                        "Site Name": `${item.siteIdName} - ${item.province} - ${item.city}`,
                        Alarm: item.name,
                        "Start Time": `${getDate(startTimeDate)} ${getTime(startTimeDate)}`,
                        "Device Accessibility": item.isOnline ? "Device Was Online" : "Device Was Offline",
                    };

                    if (
                        location.pathname.includes("/reports/sites/withComment") ||
                        location.pathname.includes("/reports/sites/withoutComment")
                    ) {
                        return {
                            ...baseData,
                            Comments: item.comments
                                ? item.comments
                                    .map(
                                        (comment) =>
                                            `${comment.firstname} ${comment.lastname}:${getDate(comment.createAt)} ${getTime(comment.createAt)}:${comment.content}`
                                    )
                                    .join(";")
                                : "",
                            "End Time": endTimeDate
                                ? `${getDate(endTimeDate)} ${getTime(endTimeDate)}`
                                : "",
                        };
                    }

                    return baseData;
                });
            }

            const fileName = `${fileNamePrefix}-${new Date().toISOString().split("T")[0]}`;
            downloadExcel(fileName, excelData);
        } catch (error) {
            toast.error("Failed to export data. Please try again.");
        }
    };

    return (
        <div className="flex bg-white rounded-2xl items-center justify-between p-4 mt-5">
            <div className="flex flex-col md:flex-row justify-center items-center gap-2">
                <div className={"flex flex-row items-center gap-2"}>
                    <TableSearchBox
                        ref={searchBoxRef}
                        placeHolder="Search sites’ names ..."
                        onSearch={handleSearch}
                    />
                    <CiSearch
                        className="text-4xl p-1 text-gray-500 pointer border border-gray-300 rounded-full animate-zoom block md:hidden"
                        onClick={() => {
                            if (searchBoxRef.current) {
                                searchBoxRef.current.applySearchFilter();
                            }
                        }}
                    />
                </div>

                <div className={"flex flex-row items-center gap-2"}>
                    <ProvincesDropdown />
                    <CitiesDropdown />
                    <PiExport
                        className={"border text-4xl p-1 border-gray-500 rounded-full pointer block md:hidden"}
                        onClick={handleExport}
                    />
                </div>

                <div className={"flex flex-row items-center gap-2"}>
                    <TableSearchDateAndTime />
                    <CiSearch
                        className="text-4xl p-1 text-gray-500 pointer border border-gray-300 rounded-full animate-zoom hidden md:block"
                        onClick={() => {
                            if (searchBoxRef.current) {
                                searchBoxRef.current.applySearchFilter();
                            }
                        }}
                    />
                </div>
            </div>
            <PiExport
                className={"border text-2xl p-1 border-gray-500 rounded-full pointer hidden md:block"}
                onClick={handleExport}
            />
        </div>
    );
});