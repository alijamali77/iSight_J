import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useMemo, useState } from "react";

import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";

import { useVideoDownloader } from "../../../app/hooks/useVideoDawnloader";
import DownloadingModal from "../../../components/common/dawnloadVideo/DawnloadVideo";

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
import AlarmComments from "../../alarms/AlarmComments";
import { RiVideoDownloadLine } from "react-icons/ri";

export default observer(function ReportSiteWithoutComment() {
  const { open, downloadVideo } = useVideoDownloader(
    () => store.accountStore.token
  );

  const [data, setData] = useState(null);
  const { commonStore, commentStore, modalStore } = useStore();

  const withoutCommentAlarmsMutation = useMutation({
    mutationFn: () =>
      agent.isite.alarms.withoutComment(
        commonStore.province,
        commonStore.city,
        commonStore.region,
        commonStore.pagination.currentPage,
        commonStore.pagination.size,
        commonStore.searchText,
        commonStore.fromDate,
        commonStore.toDate
      ),
    onSuccess: (response) => {
      setData(response.body.alarms);
      commonStore.setPagination({
        currentPage: response.body.currentPage,
        totalPages: response.body.totalPage,
      });
    },
    onError: (error) => {
      console.error("Failed to fetch without comment alarms:", error);
    },
  });

  const computedData = useMemo(() => {
    const filteredData = !data
      ? []
      : sortByPropertyNested(
          data
            .filter(
              (site) =>
                site.siteIdName.includes(commonStore.searchText) ||
                !commonStore.searchText
            )
            .map((item) => ({
              ...item,
              comments: item.comments
                ? [
                    ...item.comments,
                    ...commentStore.comments.filter((b) => b.id === item.id),
                  ]
                : [...commentStore.comments.filter((b) => b.id === item.id)],
            })),
          commonStore.sortBy.property,
          commonStore.sortBy.order
        );
    return filteredData;
  }, [
    data,
    commentStore.comments,
    commonStore.searchText,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
  ]);

  const openCommentsModal = (item) => {
    modalStore.open(
      <AlarmComments
        alarmId={item.id}
        data={item.comments || []}
        // ⚠️ تابع پاس بده، نه نتیجه صدا زدن
        afterAddComment={() => withoutCommentAlarmsMutation.mutate()}
      />,
      `Comments ${item.siteIdName}`
    );
  };

  useEffect(() => {
    withoutCommentAlarmsMutation.mutate();
  }, [commonStore.triggerSearch, commonStore.region, commonStore.pagination.currentPage, commonStore.refetchData, commentStore.comments, commonStore.searchText, commonStore.fromDate, commonStore.toDate]);

  return (
    <>
      <CustomTable isLoading={withoutCommentAlarmsMutation.isPending}>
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
              width="20%"
            >
              <div className="flex items-center gap-3">
                <span>Site Name</span>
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
            <Th width="15%">
              <div className="flex items-center gap-3">
                <span>Comment</span>
              </div>
            </Th>
            <Th
              className={
                store.commonStore.sortBy.property === "alarmType"
                  ? "sorting"
                  : ""
              }
              width="15%"
            >
              <div className="flex items-center gap-3">
                <span>Alarm</span>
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
                store.commonStore.sortBy.property === "startTime"
                  ? "sorting"
                  : ""
              }
              width="15%"
            >
              <div className="flex items-center gap-3">
                <span>Start Time</span>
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
            <Th
              className={
                store.commonStore.sortBy.property === "endTime" ? "sorting" : ""
              }
              width="15%"
            >
              <div className="flex items-center gap-3">
                <span>End Time</span>
                <svg
                  width="16"
                  height="16"
                  className="pointer"
                  onClick={() => commonStore.setSortBy("endTime")}
                >
                  <use href="#icon-arrow-down-2"></use>
                </svg>
              </div>
            </Th>
            <Th width="15%">
              <div className="flex items-center gap-3">
                <span>Device Accessibility</span>
              </div>
            </Th>
          </Tr>
        </thead>

        <tbody>
          {withoutCommentAlarmsMutation.isPending &&
            Array.from({ length: 3 }).map((_, rIdx) => (
              <Tr key={`sk-${rIdx}`}>
                {Array.from({ length: 6 }).map((__, cIdx) => (
                  <Td key={`sk-${rIdx}-${cIdx}`}></Td>
                ))}
              </Tr>
            ))}

          {!withoutCommentAlarmsMutation.isPending &&
            computedData?.map((item) => (
              <Tr key={item.id}>
                <Td>
                  <div className="leading-7 text-sm color-4 pointer flex items-center gap-2">
                    <span className="w-max-content flex-child-0">
                      {item.id}
                    </span>
                  </div>
                </Td>

                <Td>
                  <div className="leading-7 text-sm color-4 pointer flex items-center gap-2">
                    <span className="w-max-content flex-child-0">
                      {item.province} - {item.city} - {item.siteIdName}
                    </span>
                  </div>
                </Td>

                <Td>
                  <div className="flex items-center gap-4">
                    <div
                      onClick={() => openCommentsModal(item)}
                      className="border rounded-6 px-4 flex items-center gap-3 w-max-content pointer select-none h-max-content py-2 hover:bg-gray-200"
                    >
                      <span>
                        {(item.comments?.length ?? 0) +
                          commentStore.comments.filter(
                            (b) => b.alarmId === item.id
                          ).length}
                      </span>
                      <svg className="w-5 h-5">
                        <use href="#icon-measage"></use>
                      </svg>
                    </div>

                    <div>
                      {item.videoUrl && (
                        <RiVideoDownloadLine
                          className="text-2xl text-yellow pointer border border-gray-500 rounded-3 p-1 hover:bg-gray-200"
                          onClick={() => downloadVideo(item.videoUrl)}
                        />
                      )}
                    </div>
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
                      <p
                        className={`text-${identifyAlarmType(item.alarmType)}`}
                      >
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
                  <p className="text-xs leading-6 color-4">
                    {getRelativeTime(item.endTime)}
                  </p>
                  <div className="flex gap-1 leading-6">
                    <span className="color-B text-xs">
                      {getDate(item.endTime)}
                    </span>
                    <div className="circle-D"></div>
                    <span className="color-B text-xs">
                      {getTime(item.endTime)}
                    </span>
                  </div>
                </Td>

                <Td>
                  {item.isOnline ? (
                    <div className="text-xs leading-6 ml-10">
                      <span className="color-4">Device Was</span>
                      <br />
                      <span className="text-green-500">Online</span>
                    </div>
                  ) : (
                    <div className="text-xs leading-6 ml-10">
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

      {/* مودال دانلود */}
      <DownloadingModal open={open} text="Video downloading is processing..." />
    </>
  );
});
