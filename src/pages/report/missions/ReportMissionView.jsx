import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useMemo, useState } from "react";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import { copyToClipboard, sortByPropertyNested } from "../../../app/utilities/commonUtility";
import { getDate, getTime } from "../../../app/utilities/datetimeUtility";
import CustomTable from "../../../components/common/table/CustomTable";
import TableFilters from "../../../components/common/table/TableFilters";
import TablePages from "../../../components/common/table/TablePages";
import Td from "../../../components/common/table/Td";
import Th from "../../../components/common/table/Th";
import Tr from "../../../components/common/table/Tr";
import TeamMembers from "../../missions/TeamMembers";

export default observer(function ReportMissionView() {
  const { commonStore, modalStore } = useStore();

  const pages = [
    { title: "Unstarted", value: "unstarted" },
    { title: "In Progress", value: "inprogress" },
    { title: "Finished", value: "finished" },
  ];

  const [activePage, setActivePage] = useState("unstarted");

  const [data, setData] = useState(null);
  const computedData = useMemo(() => {
    return !data
      ? []
      : sortByPropertyNested(
          data?.filter(
            (item) =>
              item.detail.includes(commonStore.searchText) &&
              (commonStore.region === "All" ||
                item.region === commonStore.region)
          ),
          commonStore.sortBy.property,
          commonStore.sortBy.order
        );
  }, [
    data,
    commonStore.searchText,
    commonStore.region,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
  ]);

  const missionMutation = useMutation({
    mutationFn: (type, pageNumber, pageSize) => {
      return agent.missions.all(
        type,
        pageNumber,
        pageSize,
        commonStore.province,
        commonStore.city
      );
    },
    onSuccess: (response) => {
      setData(response.body.missions);

      const excelData = response.body.missions.map((item) => {
        return {
          Details: `${item.detail} ---- ${getDate(item.startTime)} . ${getTime(
            item.startTime
          )} ==> ${getDate(item.finishTime)} . ${getTime(item.finishTime)}`,
          Team: item.teamMembers.length,
          CreatedBy: `${item.createdBy}  ----  ${getDate(item.createAt)}`,
          "Approval Status": `${item.approvementStatus}${
            item.approvedBy ? " by " + item.approvedBy : ""
          }`,
          "Enter Code": item.enterCode,
        };
      });
      store.commonStore.setExcelData({
        fileName: `mission report ${getDate(new Date())}-${getTime(
          new Date()
        )}`,
        data: excelData,
      });
    },
  });

  useEffect(() => {
    missionMutation.mutate(activePage, 1, 10);
  }, [activePage, commonStore.province, commonStore.city]);

  const identifyApprovalStatus = (aprrovalStatus) => {
    switch (aprrovalStatus) {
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

  const openTeamMembers = (item) => {
    modalStore.open(<TeamMembers data={item.teamMembers} />);
  };

  return (
    <div className="pb-5">
      <section className="mt-6  bg-white rounded-5 overflow-hidden">
        <TablePages
          items={pages}
          active={activePage}
          clicked={(page) => setActivePage(page)}
        />
        <TableFilters />
        <CustomTable isLoading={missionMutation.isPending} minWidth="900px">
          <thead>
            <Tr isHeader={true}>
              <Th width="30%">
                <div className="flex items-center gap-2">
                  <span className="font-medium">Details</span>
                  <svg width="16" height="16" className="pointer" onClick={()=>commonStore.setSortBy('siteIdName')}>
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th width="15%">
                <div className="flex items-center gap-3">
                  <span className="font-medium">Team</span>
                </div>
              </Th>
              <Th width="17%">
                <div className="flex items-center gap-3">
                  <span className="font-medium">Created By</span>
                  <svg width="16" height="16" className="pointer" onClick={()=>commonStore.setSortBy('createdBy')}>
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th width="20%">
                <div className="flex items-center gap-3">
                  <span className="font-medium">Approval Status</span>
                  <svg width="16" height="16" className="pointer" onClick={()=>commonStore.setSortBy('approvementStatus')}>
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th width="18%" className="text-left">
                <span className="font-medium">Enter Code</span>
              </Th>
            </Tr>
          </thead>
          <tbody>
            {missionMutation.isPending &&
              Array.from({ length: 3 }).map((_, index) => (
                <Tr key={index}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Td></Td>
                  ))}
                </Tr>
              ))}
            {computedData?.map((item, index) => (
              <Tr key={index}>
                <Td>
                  <p className="color-4">{item.detail}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-gray">
                      {getDate(item.startTime)} . {getTime(item.startTime)}
                    </span>
                    <svg className="w-5 h-5">
                      <use href="#icon-arrow-right"></use>
                    </svg>
                    <span className="color-4">
                      {getDate(item.finishTime)} . {getTime(item.finishTime)}
                    </span>
                  </div>
                </Td>
                <Td>
                  <div
                    onClick={() => openTeamMembers(item)}
                    className="flex-row gap-3 flex items-center border border-gray px-3 py-1 rounded-7 w-max-content"
                  >
                    <p className="mt-1 color-4">{item.teamMembers.length}</p>
                    <svg width="20px" height="20px">
                      <use href="#icon-colored-people"></use>
                    </svg>
                  </div>
                </Td>
                <Td>
                  <p className="color-4">{item.createdBy}</p>
                  <p className="text-gray">{getDate(item.createAt)}</p>
                </Td>
                <Td className=" color-4">
                  <div className="flex-row gap-1 flex">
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
                    <div className="flex gap-1 leading-6 ">
                      <span className="color-B text-xs ">
                        {getDate(item.approvedAt)}
                      </span>
                      <div className="circle-D"></div>
                      <span className="color-B text-xs">
                        {getTime(item.approvedAt)}
                      </span>
                    </div>
                  )}
                </Td>
                <Td>
                  <div
                    onClick={() => copyToClipboard(item.enterCode)}
                    className="pointer select-none border rounded-5 px-3 py-1 flex gap-3 w-max-content h-max-content"
                  >
                    <span>{item.enterCode}</span>
                    <svg className="w-5 h-5">
                      <use href="#icon-colord-copy"></use>
                    </svg>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </CustomTable>
      </section>
    </div>
  );
});
