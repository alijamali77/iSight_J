import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useMemo, useState } from "react";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import {
  identifyAlarmType,
  sortByPropertyNested,
} from "../../../app/utilities/commonUtility";
import {
  getDate,
  getRelativeTime,
  getTime,
} from "../../../app/utilities/datetimeUtility";
import CustomTable from "../../../components/common/table/CustomTable";
import Td from "../../../components/common/table/Td";
import Th from "../../../components/common/table/Th";
import Tr from "../../../components/common/table/Tr";

export default observer(function ReportSiteActiveAlarms() {
  const [data, setData] = useState(null);
  const { commonStore, commentStore } = useStore();

  const activeAlarmsMutation = useMutation({
    mutationFn: () => {
      return agent.isite.alarms.active(
        commonStore.province,
        commonStore.city,
        commonStore.region,
        commonStore.pagination.currentPage,
        commonStore.pagination.size,
        commonStore.searchText,
        commonStore.fromDate,
        commonStore.toDate
      );
    },
    onSuccess: (response) => {
      setData(response.body.alarms);
      commonStore.setPagination({
        currentPage: response.body.currentPage,
        totalPages: response.body.totalPage,
      });
    },
    onError: (error) => {
      console.error("Failed to fetch active alarms:", error);
    },
  });

  const computedData = useMemo(() => {
    const sortedData = !data
      ? []
      : sortByPropertyNested(
          data,
          commonStore.sortBy.property,
          commonStore.sortBy.order
        );
    return sortedData;
  }, [commonStore.sortBy.property, commonStore.sortBy.order, data]);

  useEffect(() => {
    activeAlarmsMutation.mutate();
  }, [
    commonStore.triggerSearch,
    commonStore.region,
    commonStore.pagination.currentPage,
    commonStore.refetchData,
    commentStore.comments,
    commonStore.searchText, // Added searchText to dependencies
    commonStore.fromDate, // Added to handle date filter changes
    commonStore.toDate, // Added to handle date filter changes
  ]);

  return (
    <CustomTable
      isLoading={activeAlarmsMutation.isPending}
      minWidth="max(300px , 100%)"
    >
      <thead>
        <Tr isHeader={true}>
          <Th width="10%">
            <div className="flex items-center gap-3">
              <span className="font-medium">ID </span>
            </div>
          </Th>

          <Th
            className={
              store.commonStore.sortBy.property === "siteId" ? "sorting" : ""
            }
            width="30%"
          >
            <div className="flex items-center gap-3">
              <span className="font-medium">Site Name</span>
              <svg
                width="16"
                height="16"
                className="pointer"
                onClick={() => commonStore.setSortBy("siteId")}
              >
                <use href="#icon-arrow-down-2"></use>
              </svg>
            </div>
          </Th>
          <Th
            className={
              store.commonStore.sortBy.property === "alarmType" ? "sorting" : ""
            }
            width="20%"
          >
            <div className="flex items-center gap-3">
              <span className="font-medium">Alarm</span>
              <svg
                width="16"
                height="16"
                className="pointer"
                onClick={() => commonStore.setSortBy("alarmType")}
              >
                <use href="#icon-arrow-down"></use>
              </svg>
            </div>
          </Th>
          <Th
            className={
              store.commonStore.sortBy.property === "startTime" ? "sorting" : ""
            }
            width="20%"
          >
            <div className="flex items-center gap-3">
              <span className="font-medium">Start Time</span>
              <svg
                width="16"
                height="16"
                className="pointer"
                onClick={() => commonStore.setSortBy("startTime")}
              >
                <use href="#icon-arrow-down-2"></use>
              </svg>
            </div>
          </Th>
          <Th width="20%">
            <div className="flex items-center gap-3">
              <span className="font-medium">Device Accessibility</span>
            </div>
          </Th>
        </Tr>
      </thead>
      <tbody>
        {activeAlarmsMutation.isPending &&
          Array.from({ length: 3 }).map((_, index) => (
            <Tr key={index}>
              {Array.from({ length: 4 }).map((_, index) => (
                <Td></Td>
              ))}
            </Tr>
          ))}
        {!activeAlarmsMutation.isPending &&
          computedData?.map((item, index) => (
            <Tr key={item.id}>
              <Td>
                <div className="leading-7 text-sm color-4 pointer flex items-center gap-2">
                  <span className="w-max-content flex-child-0">{item.id}</span>
                </div>
              </Td>

              <Td>
                <div className="leading-7 text-sm color-4 pointer flex items-center gap-2">
                  <span className="w-max-content flex-child-0">
                    {item.siteIdName} - {item.province} - {item.city}
                  </span>
                </div>
              </Td>
              <Td>
                <div className="gap-2 flex">
                  <div className="table-alarms flex items-center gap-2">
                    <div
                      className={`w-2 h-2 rounded-full bg-${identifyAlarmType(
                        item.alarmType
                      )}`}
                    ></div>
                    <p className={`text-${identifyAlarmType(item.alarmType)}`}>
                      {item.name}
                    </p>
                  </div>
                </div>
              </Td>
              <Td>
                <p className="text-xs leading-6 color-4">
                  {getRelativeTime(item.startTime)}
                </p>
                <div className="flex gap-1 leading-6">
                  <span className="color-B text-xs">
                    {getDate(item.startTime)}
                  </span>
                  <div className="circle-D"></div>
                  <span className="color-B text-xs">
                    {getTime(item.startTime)}
                  </span>
                </div>
              </Td>
              <Td>
                {item.isOnline ? (
                  <div className="text-xs leading-6">
                    <span className="color-4">Device Was</span>
                    <br />
                    <span className="text-green-500">Online</span>
                  </div>
                ) : (
                  <div className="text-xs leading-6">
                    <span className="color-4">Device Was</span>
                    <br />
                    <span className="color-4">Offline</span>
                  </div>
                )}
              </Td>
            </Tr>
          ))}
      </tbody>
    </CustomTable>
  );
});
