import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../app/agent";
import { store, useStore } from "../../app/stores/store";
import {
  copyToClipboard,
  sortByPropertyNested,
} from "../../app/utilities/commonUtility";
import { getDate, getTime } from "../../app/utilities/datetimeUtility";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import CustomTable from "../../components/common/table/CustomTable";
import TableFilters from "../../components/common/table/TableFilters";
import TablePages from "../../components/common/table/TablePages";
import Td from "../../components/common/table/Td";
import Th from "../../components/common/table/Th";
import Tr from "../../components/common/table/Tr";
import DashboardReports from "../../components/dashboard/DashboardReports";
import Pagination from "../../components/utility/Pagination";
import MissionsFilter from "./MissionsFilter";
import TeamMembers from "./TeamMembers";
import { RiVideoDownloadLine } from "react-icons/ri";
import { toast } from "react-toastify";
import { Modal, Spin } from "antd";

export default observer(function MissionsView() {
  const { commonStore, modalStore } = useStore();
  const navigate = useNavigate();

  const pages = [
    { title: "Unstarted", value: "unstarted" },
    { title: "In Progress", value: "inprogress" },
    { title: "Finished", value: "finished" },
    { title: "Extra time requests", value: "extratime" },
  ];

  const [activePage, setActivePage] = useState(
    commonStore.selectedTap ?? "unstarted"
  );
  const [data, setData] = useState(null);
  const [isDownloadModalVisible, setIsDownloadModalVisible] = useState(false);

  const computedData = useMemo(() => {
    const filteredData = !data
      ? []
      : sortByPropertyNested(
          data
            .filter(
              (item) =>
                commonStore.region === "All" ||
                item.region === commonStore.region
            )
            .map((item) => {
              return {
                ...item,
                teamMembers: [
                  {
                    userId: item.teamLeadId,
                    firstname: item.teamLeadFirstname,
                    lastname: item.teamLeadLastname,
                    isTeamLead: true,
                  },
                  ...item.teamMembers,
                ],
              };
            }),
          commonStore.sortBy.property,
          commonStore.sortBy.order
        );
    return filteredData;
  }, [
    data,
    commonStore.region,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
  ]);

  const missionMutation = useMutation({
    mutationFn: (type) => {
      return agent.missions.all(
        type,
        commonStore.pagination.currentPage,
        commonStore.pagination.size,
        commonStore.province,
        commonStore.city,
        commonStore.searchText
      );
    },
    onSuccess: (response) => {
      setData(response.body.missions);
      commonStore.setPagination({
        currentPage: response.body.currentPage,
        totalPages: response.body.totalPage,
      });
    },
    onError: (error) => {
      toast.error("Failed to fetch missions. Please try again.");
    },
  });

  useLayoutEffect(() => {
    if (!store.accountStore.userDetails.permissions.includes("MissionReport"))
      navigate("/403");
  }, [navigate]);

  useEffect(() => {
    commonStore.setSelectedTap(null);
    missionMutation.mutate(activePage);
  }, [commonStore.pagination.currentPage, activePage, commonStore.province, commonStore.city, commonStore.region, commonStore.searchText, commonStore.triggerSearch]);

  const identifyApprovalStatus = (approvalStatus) => {
    switch (approvalStatus) {
      case "NotSpecified":
        return "yellow";
      case "Rejected":
        return "red";
      case "Approved":
        return "green";
      default:
        return "red";
    }
  };

  const getExitType = (forceExit) => {
    if (forceExit === true) return "system force exit";
    if (forceExit === false) return "user manually exit";
    return "----";
  };

  const openTeamMembers = (item) => {
    modalStore.open(<TeamMembers data={item.teamMembers} />);
  };

  const goToUpdateMission = (id) => {
    const updateMissionModal = { className: "mission", action: "U" };
    store.modalStore.open(
      <ValidateOtp
        request={updateMissionModal}
        afterOtpValidated={() => navigate(`/mission/update/${id}`)}
      />,
      "",
      "",
      updateMissionModal,
      true
    );
  };
const downloadVideo = (videoUrl) => {
  const token = store.accountStore.token;
  if (!token) {
    toast.error("No authentication token available. Please log in.");
    setIsDownloadModalVisible(false);
    return;
  }

  setIsDownloadModalVisible(true);

  const decodedUrl = decodeURIComponent(videoUrl);

  fetch(decodedUrl, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/octet-stream",
      Accept: "application/octet-stream",
    },
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.blob();
    })
    .then((blob) => {
      setIsDownloadModalVisible(false);
      const blobUrl = window.URL.createObjectURL(blob);

      // استخراج نام فایل با پسوند صحیح
      let fileName = decodedUrl.split("/").pop() || "video.mp4";
      if (!fileName.includes(".")) {
        fileName += ".mp4"; // اگر پسوند نداشت
      }

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    })
    .catch((error) => {
      setIsDownloadModalVisible(false);
      toast.error("Unable to download the video. Please try again.");
    });
};

  return (
    <div className="pb-5">
      <DashboardReports />
      <MissionsFilter activePage={activePage} />
      <section className="mt-6 bg-white rounded-5 overflow-hidden">
        <TablePages
          items={pages}
          active={activePage}
          clicked={(page) => setActivePage(page)}
        />
        <TableFilters />
        <CustomTable
          minWidth={activePage === "unstarted" ? "950px" : "1500px"}
          isLoading={missionMutation.isPending}
        >
          <thead>
            <Tr isHeader={true}>
              <Th
                width={
                  activePage === "inprogress" || activePage === "finished"
                    ? "23%"
                    : "28%"
                }
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">Details</span>
                  <svg
                    width="16"
                    height="16"
                    className="pointer"
                    onClick={() => commonStore.setSortBy("siteIdName")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th width="5%" className="text-center">
                {/* The video column space */}
              </Th>
              <Th width={activePage !== "unstarted" ? "7%" : "9%"}>
                <div className="flex items-center gap-3">
                  <span className="font-medium">Team</span>
                </div>
              </Th>
              <Th
                width={activePage !== "unstarted" ? "7%" : "14%"}
                className="text-left"
              >
                <span className="font-medium text-center">Access Type</span>
              </Th>
              <Th width={activePage !== "unstarted" ? "7%" : "11%"}>
                <div className="flex items-center gap-3">
                  <span className="font-medium">Mission created By</span>
                  <svg
                    width="16"
                    height="16"
                    className="pointer"
                    onClick={() => commonStore.setSortBy("createdBy")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th
                width={
                  activePage === "inprogress" || activePage === "finished"
                    ? "9%"
                    : "14%"
                }
              >
                <div className="flex items-center gap-3 justify-center">
                  <span className="font-medium">
                     Mission Approval Status
                  </span>
                  <svg
                    width="16"
                    height="16"
                    className="pointer"
                    onClick={() => commonStore.setSortBy("approvementStatus")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th
                width={activePage !== "unstarted" ? "6%" : "17%"}
                className="text-center"
              >
                <span className="font-medium">Enter Code</span>
              </Th>
              {activePage === "extratime" && (
                <>
                  <Th width="20%">
                    <span className="font-medium">
                      Extra Time Approval Status
                    </span>
                  </Th>
                  <Th width="20%">
                    <span className="font-medium">Extended Time Minute</span>
                  </Th>
                </>
              )}
              {activePage === "inprogress" && (
                <Th width="10%">
                  <span className="font-medium text-center">Enter Time</span>
                </Th>
              )}
              {activePage === "finished" && (
                <Th width="17%">
                  <span className="font-medium text-center">Activity Time</span>
                </Th>
              )}
              {(activePage === "inprogress" || activePage === "finished") && (
                <Th width="11%">
                  <span className="font-medium">Extend End Time</span>
                </Th>
              )}
              {(activePage === "inprogress" || activePage === "finished") && (
                <Th width="11%">
                  <span className="font-medium">Exit Type</span>
                </Th>
              )}
            </Tr>
          </thead>
          <tbody>
            {missionMutation.isPending &&
              Array.from({ length: 3 }).map((_, index) => (
                <Tr key={index}>
                  {Array.from({
                    length:
                      activePage === "extratime"
                        ? 8
                        : activePage === "inprogress" ||
                          activePage === "finished"
                        ? 10
                        : 7,
                  }).map((_, index) => (
                    <Td key={index}></Td>
                  ))}
                </Tr>
              ))}
            {!missionMutation.isPending && (
              <>
                {computedData?.map((item, index) => (
                  <Tr key={index}>
                    <Td>
                      <div className="flex justify-between items-center gap-2 pr-4">
                        <div>
                          <p className="color-4">{item.detail}</p>
                          <div className="flex items-center gap-1">
                            <span className="text-gray">
                              {getDate(item.startTime)} .{" "}
                              {getTime(item.startTime)}
                            </span>
                            <svg className="w-5 h-5">
                              <use href="#icon-arrow-right"></use>
                            </svg>
                            <span className="color-4">
                              {getDate(item.finishTime)} .{" "}
                              {getTime(item.finishTime)}
                            </span>
                          </div>
                        </div>
                        {/* {activePage === "unstarted" &&
                          store.accountStore.userDetails.permissions.includes(
                            "EditMission"
                          ) && (
                            <svg
                              className="pointer"
                              width="40px"
                              height="20px"
                              onClick={() => goToUpdateMission(item.id)}
                            >
                              <use href="#icon-color-edit"></use>
                            </svg>
                          )} */}
                          {activePage === "unstarted" &&
  store.accountStore.userDetails.permissions.includes("EditMission") &&
   item.approvementStatus === "NotSpecified" && (
    <svg
      className="pointer"
      width="40px"
      height="20px"
      onClick={() => goToUpdateMission(item.id)}
    >
      <use href="#icon-color-edit"></use>
    </svg>
)}

                      </div>
                    </Td>
                    {activePage === "finished" && (
                      <Td className="text-center">
                        <RiVideoDownloadLine
                          size={24}
                          color={item.videoUrl ? "#FFCB05" : "#D3D3D3"}
                          className={item.videoUrl ? "pointer" : ""}
                          onClick={() => {
                            if (item.videoUrl) {
                              downloadVideo(item.videoUrl);
                            }
                          }}
                        />
                      </Td>
                    )}
                    {activePage !== "finished" && <Td></Td>}
                    <Td>
                      <div
                        onClick={() => openTeamMembers(item)}
                        className="flex-row gap-3 flex items-center border border-gray px-3 py-1 rounded-7 w-max-content"
                      >
                        <p className="mt-1 color-4">
                          {item.teamMembers.length}
                        </p>
                        <svg width="20px" height="20px">
                          <use
                            className="pointer"
                            href="#icon-colored-people"
                          ></use>
                        </svg>
                      </div>
                    </Td>
                    <Td>
                      {item.enterType === "TICKET" ? (
                        item.enterType
                      ) : (
                        <>
                     
                          <p className="uppercase">CHANGE</p>
                          <p className="uppercase">REQUEST</p>
                          </>
                     
                      )}
                    </Td>

                    <Td>
                      <p className="color-4">{item.createdBy}</p>
                      <p className="text-gray">{getDate(item.createAt)}    {getTime(item.createAt)}</p>
                    </Td>
                    <Td className="color-4">
                      <div className="flex-row gap-1 flex justify-center">
                        <span
                          className={`text-xs font-medium text-${identifyApprovalStatus(
                            item.approvementStatus
                          )}`}
                        >
                          {item.approvementStatus} by
                        </span>
                        <p className="text-sm color-4">{item.approvedBy}</p>
                      </div>
                      {item.approvedAt && (
                        <div className="flex gap-1 leading-6 justify-center">
                          <span className="color-B text-xs">
                            {getDate(item.approvedAt)}
                          </span>
                          {/*<div className="circle-D"></div>*/}
                          <span className="color-B text-xs">
                            {getTime(item.approvedAt)}
                          </span>
                        </div>
                      )}
                    </Td>
                    <Td>
                      <div
                        onClick={() => copyToClipboard(item.enterCode)}
                        className="pointer select-none border rounded-5 px-3 py-1 flex gap-3 w-max-content h-max-content mx-auto"
                      >
                        <span>{item.enterCode}</span>
                        <svg className="w-5 h-5">
                          <use href="#icon-colord-copy"></use>
                        </svg>
                      </div>
                    </Td>

                    {activePage === "extratime" && (
                      <>
                        {/* ✅ Extra time Approval Status (با رنگ + تاریخ/ساعت فرمت‌شده) */}
                        <Td className="text-center">
                          <div className="flex-row gap-1 flex justify-center">
                            <span
                              className={`text-xs font-medium text-${identifyApprovalStatus(
                                item.extraTimeApprovementStatus
                              )}`}
                            >
                              {item.extraTimeApprovementStatus}
                              {item.extraTimeApprovedBy ? " by" : ""}
                            </span>
                            {item.extraTimeApprovedBy && (
                              <p className="text-sm color-4">
                                {item.extraTimeApprovedBy}
                              </p>
                            )}
                          </div>

                          {item.extraTimeApprovedAt && (
                            <div className="flex gap-1 leading-6 justify-center">
                              <span className="color-B text-xs">
                                {getDate(item.extraTimeApprovedAt)}
                              </span>
                              <span className="color-B text-xs">
                                {getTime(item.extraTimeApprovedAt)}
                              </span>
                            </div>
                          )}
                        </Td>

                        {/* ✅ Extended Time Minute (با پیش‌فرض '-') */}
                        <Td className="text-center">
                          {typeof item.extendedTimeMinute === "number"
                            ? item.extendedTimeMinute
                            : "-"}{" "}
                          <span className="text-xs text-gray">minutes</span>
                        </Td>
                      </>
                    )}

                    {activePage === "inprogress" && (
                      <Td className="text-center">
                        <p>{getDate(item.enteredTime)}</p>
                        <p>{getTime(item.enteredTime)}</p>
                      </Td>
                    )}
                    {activePage === "finished" && (
                      <Td className="text-center">
                        <div className="flex justify-center items-center flex-column">
                          <div className="flex gap-1 leading-6">
                            <span className="text-black text-xs ">
                              Start at:
                            </span>
                            <span className="color-B text-xs">
                              {item.enteredTime
                                ? getDate(item.enteredTime)
                                : "1/1/1111"}
                            </span>
                            <div className="circle-D"></div>
                            <span className="color-B text-xs">
                              {item.enteredTime
                                ? getTime(item.enteredTime)
                                : "23:30"}
                            </span>
                          </div>
                          <div className="flex gap-1 leading-6 w-max-content">
                            <span className="text-black text-xs">End at:</span>
                            <span className="color-B text-xs">
                              {item.exitedTime
                                ? getDate(item.exitedTime)
                                : "1/1/1111"}
                            </span>
                            <div className="circle-D"></div>
                            <span className="color-B text-xs">
                              {item.exitedTime
                                ? getTime(item.exitedTime)
                                : "23:30"}
                            </span>
                          </div>
                        </div>
                      </Td>
                    )}
                    {(activePage === "inprogress" ||
                      activePage === "finished") && (
                      <Td className="color-4">
                        <div className="flex gap-1 leading-6 justify-center">
                          <span className="color-B text-xs">
                            {item.extraTimeApprovedAt
                              ? getDate(item.extraTimeApprovedAt)
                              : ""}
                          </span>
                          {item.extraTimeApprovedAt && (
                            <div className="circle-D"></div>
                          )}
                          <span className="color-B text-xs">
                            {item.extraTimeApprovedAt
                              ? getTime(item.extraTimeApprovedAt)
                              : "--------"}
                          </span>
                        </div>
                        {item.extraTimeApprovedBy && (
                          <div className="gap-1 flex justify-center items-center">
                            <span
                              className={`text-xs font-medium text-${identifyApprovalStatus(
                                item.extraTimeApprovementStatus
                              )}`}
                            >
                              {item.extraTimeApprovementStatus} by
                            </span>
                            <p className="text-sm color-4">
                              {item.extraTimeApprovedBy}
                            </p>
                          </div>
                        )}
                      </Td>
                    )}
                    {(activePage === "inprogress" ||
                      activePage === "finished") && (
                      <Td className="text-center">
                        <span className="color-4">
                          {getExitType(item.forceExit)}
                        </span>
                      </Td>
                    )}
                  </Tr>
                ))}
              </>
            )}
          </tbody>
        </CustomTable>
        <Pagination />
      </section>

      <Modal
        open={isDownloadModalVisible}
        footer={null}
        closable={false}
        centered
        maskClosable={false}
        styles={{
    mask: { background: "rgba(0, 0, 0, 0.5)" }
  }}
      >
        <div style={{ textAlign: "center", padding: "20px" }}>
          <Spin size="large" />
          <p style={{ marginTop: "16px", fontSize: "16px" }}>
            Video downloading is processing...
          </p>
        </div>
      </Modal>
    </div>
  );
});
