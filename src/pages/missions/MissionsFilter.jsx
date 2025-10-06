import { observer } from "mobx-react-lite";
import React, { useRef } from "react";
import { store, useStore } from "../../app/stores/store";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import TableLocation from "../../components/common/table/TableLocation";
import TableSearchBox from "../../components/common/table/TableSearchBox";
import TableSearchDateAndTime from "../../components/common/table/TableSearchDateAndTime";
import { CiSearch } from "react-icons/ci";
import { PiExport } from "react-icons/pi";
import agent from "../../app/agent";
import { toast } from "react-toastify";
import { downloadExcel } from "../../app/utilities/commonUtility";
import { getDate, getTime } from "../../app/utilities/datetimeUtility";

export default observer(function MissionsFilter({ activePage }) {
    const { commonStore } = useStore();
    const searchBoxRef = useRef(null);
    const addMissionData = { className: "mission", action: "C" };

    // const handleSearch = () => {
    //     if (searchBoxRef.current) {
    //         searchBoxRef.current.applySearchFilter();
    //     }
    //     commonStore.TriggerSearch();
    // };
    const handleSearch = () => {
  if (searchBoxRef.current) {
    searchBoxRef.current.applySearchFilter();
  }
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
            const response = await agent.missions.exportMissions(
                activePage,
                commonStore.pagination.currentPage,
                commonStore.pagination.size,
                commonStore.province,
                commonStore.city,
                commonStore.searchText,
                commonStore.fromDate,
                commonStore.toDate
            );

            if (!response || !response.body || !response.body.missions || response.body.missions.length === 0) {
                toast.error("No data available to export.");
                return;
            }

            const excelData = response.body.missions.map((item) => {
                const teamMembers = [
                    {
                        userId: item.teamLeadId,
                        firstname: item.teamLeadFirstname,
                        lastname: item.teamLeadLastname,
                        isTeamLead: true,
                    },
                    ...item.teamMembers,
                ];

                const baseData = {
                    Details: item.detail,
                    "Start Time": `${getDate(item.startTime)} ${getTime(item.startTime)}`,
                    "Finish Time": `${getDate(item.finishTime)} ${getTime(item.finishTime)}`,
                    "Team Members": teamMembers
                        .map((member) => `${member.firstname} ${member.lastname}${member.isTeamLead ? " (Team Lead)" : ""}`)
                        .join(", "),
                    "Enter Type": item.enterType,
                    "Created By": item.createdBy,
                    "Created At": `${getDate(item.createAt)} ${getTime(item.createAt)}`,
                    "Approval Status": item.approvementStatus,
                    "Approved By": item.approvedBy || "",
                    "Approved At": item.approvedAt ? `${getDate(item.approvedAt)} ${getTime(item.approvedAt)}` : "",
                    "Enter Code": item.enterCode,
                };

                if (activePage === "extratime") {
                    return {
                        ...baseData,
                        "Extended Time (Minutes)": item.extendedTimeMinute,
                    };
                }

                if (activePage === "inprogress") {
                    return {
                        ...baseData,
                        "Enter Time": item.enteredTime ? `${getDate(item.enteredTime)} ${getTime(item.enteredTime)}` : "",
                        "Extend End Time": item.extraTimeApprovedAt
                            ? `${getDate(item.extraTimeApprovedAt)} ${getTime(item.extraTimeApprovedAt)}`
                            : "",
                        "Extend Approval Status": item.extraTimeApprovementStatus || "",
                        "Extend Approved By": item.extraTimeApprovedBy || "",
                    };
                }

                if (activePage === "finished") {
                    return {
                        ...baseData,
                        "Video URL": item.videoUrl || "",
                        "Enter Time": item.enteredTime ? `${getDate(item.enteredTime)} ${getTime(item.enteredTime)}` : "",
                        "Exit Time": item.exitedTime ? `${getDate(item.exitedTime)} ${getTime(item.exitedTime)}` : "",
                        "Extend End Time": item.extraTimeApprovedAt
                            ? `${getDate(item.extraTimeApprovedAt)} ${getTime(item.extraTimeApprovedAt)}`
                            : "",
                        "Extend Approval Status": item.extraTimeApprovementStatus || "",
                        "Extend Approved By": item.extraTimeApprovedBy || "",
                    };
                }

                return baseData;
            });

            const fileName = `missions-${activePage}-${new Date().toISOString().split("T")[0]}`;
            downloadExcel(fileName, excelData);
        } catch (error) {
            toast.error("Failed to export missions data. Please try again.");
        }
    };

    return (
        <div className="flex bg-white rounded-2xl flex-col md:flex-row items-center justify-center md:justify-between gap-2 p-4">
            <div className="flex flex-row gap-2 items-center">
                <TableSearchBox
                    ref={searchBoxRef}
                    placeHolder="Search into Enter codes..."
                    // onSearch={handleSearch}
                    onRefresh={() => commonStore.TriggerSearch()} // Use TriggerSearch for refresh
                />
                {/* <CiSearch
                    className="text-4xl p-1 text-gray-500 pointer border border-gray-300 rounded-full animate-zoom"
                    onClick={handleSearch}
                /> */}
                <div className="hidden md:flex">
                    <TableLocation />
                </div>
                <div className={"hidden md:block"}>
                    <TableSearchDateAndTime />
                </div>
            </div>
            <div className={"block md:hidden"}>
                <TableSearchDateAndTime />
            </div>
            <div className="flex flex-row items-center justify-center gap-2">
                <div className="md:hidden">
                    <TableLocation />
                </div>
                {store.accountStore.userDetails.permissions.includes("AddMission") && (
                    <div className="flex flex-row items-center whitespace-nowrap gap-2">
                        <div
                            className="flex flex-row items-center justify-center border rounded-2xl px-1 md:p-1 pointer"
                            onClick={() =>
                                store.modalStore.open(
                                    <ValidateOtp redirect="/mission/create" request={addMissionData} />,
                                    "",
                                    "",
                                    addMissionData,
                                    true
                                )
                            }
                        >
                            <svg width="24" height="24">
                                <use href="#icon-plus"></use>
                            </svg>
                            <p className="text-lg">Add Mission</p>
                        </div>
                        <PiExport
                            className="border text-4xl p-1 border-gray-500 rounded-full pointer animate-flyUpFade"
                            onClick={handleExport}
                        />
                    </div>
                )}
            </div>
        </div>
    );
});