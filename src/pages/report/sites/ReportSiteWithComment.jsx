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
import { toast } from "react-toastify";
import { RiVideoDownloadLine } from "react-icons/ri";

export default observer(function ReportSiteWithComment() {
  const { open, downloadVideo } = useVideoDownloader(
    () => store.accountStore.token
  );
  const [data, setData] = useState(null);
  const { commonStore, modalStore, commentStore } = useStore();

  const withCommentAlarmsMutation = useMutation({
    mutationFn: () =>
      agent.isite.alarms.withComment(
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
      console.error("Failed to fetch with comment alarms:", error);
    },
  });

  // ===== Helpers =====
  const sameId = (a, b) => String(a) === String(b);
  const normalize = (s) => (s ?? "").toString().trim().replace(/\s+/g, " ");
  const userKeyOf = (c) =>
    (c?.username || `${c?.firstname || ""}.${c?.lastname || ""}`)
      .toLowerCase()
      .trim();

  // جدول فقط داده‌ی سرور را نشان می‌دهد؛ SignalR را مرج نمی‌کنیم تا دابل رندر نشود
  const computedData = useMemo(() => {
    if (!data) return [];
    const filtered = data
      .filter(
        (site) =>
          site.siteIdName.includes(commonStore.searchText) ||
          !commonStore.searchText
      )
      .map((item) => ({
        ...item,
        comments: Array.isArray(item.comments) ? item.comments : [],
      }));
    return sortByPropertyNested(
      filtered,
      commonStore.sortBy.property,
      commonStore.sortBy.order
    );
  }, [
    data,
    commonStore.searchText,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
  ]);

  const openCommentsModal = (item) => {
    modalStore.open(
      <AlarmComments
        alarmId={item.id}
        data={item.comments ?? []}
        // بعد از افزودن، در صورت نیاز رفرش هم کن
        afterAddComment={() => withCommentAlarmsMutation.mutate()}
      />,
      `Comments ${item.siteIdName}`
    );
  };

  // const downloadVideo = (videoUrl) => {
  //   const decodedUrl = decodeURIComponent(videoUrl);
  //   const extension = decodedUrl.split(".").pop().toLowerCase();
  //   const fileName = `video.${extension === "avi" ? "avi" : "mp4"}`;

  //   const link = document.createElement("a");
  //   link.setAttribute("download", fileName);

  //   fetch(decodedUrl, {
  //     method: "GET",
  //     headers: {
  //       Authorization: `Bearer ${store.accountStore.token}`,
  //     },
  //   })
  //     .then((response) => {
  //       if (!response.ok)
  //         throw new Error(`HTTP error! status: ${response.status}`);
  //       return response.blob();
  //     })
  //     .then((blob) => {
  //       const blobUrl = window.URL.createObjectURL(blob);
  //       link.href = blobUrl;

  //       document.body.appendChild(link);
  //       link.click();

  //       document.body.removeChild(link);
  //       window.URL.revokeObjectURL(blobUrl);
  //     })
  //     .catch(() => {
  //       toast.error("Unable to download the video. Please try again.");
  //     });
  // };

  useEffect(() => {
    withCommentAlarmsMutation.mutate();
    // عمداً commentStore.comments را اینجا نیاوردیم تا با هر سیگنال‌آر بی‌جهت refetch نشود
  }, [commonStore.triggerSearch, commonStore.region, commonStore.pagination.currentPage, commonStore.refetchData, commonStore.searchText, commonStore.fromDate, commonStore.toDate]);

  // ===== شمارش با Dedup فقط بین "سرور" و "لایو" با پنجره زمانی =====
  const countComments = (item) => {
    const WINDOW_MS = 120000; // 120s
    const serverList = (Array.isArray(item.comments) ? item.comments : []).map(
      (c) => ({
        ...c,
        __src: "server",
      })
    );
    const liveList = commentStore.comments
      .filter((c) => sameId(c.alarmId, item.id))
      .map((c) => ({ ...c, __src: "live" }));

    const combined = [...serverList, ...liveList];

    // sort by time asc (ناپایدار بودن فرمت زمان را هندل می‌کنیم)
    const ts = (v) => {
      const d = new Date(
        v?.createAt ?? v?.createdAt ?? v?.CreateAt ?? v?.CreatedAt ?? v
      );
      const t = d.getTime();
      return Number.isFinite(t) ? t : 0;
    };
    combined.sort((a, b) => ts(a) - ts(b));

    const unique = [];
    for (const c of combined) {
      const ukey = `${userKeyOf(c)}|${normalize(c.content)}`;
      const t = ts(c);

      // آیا در unique کامنتی از "منبع دیگر" با همین user+content و نزدیک به این زمان هست؟
      const duplicateIndex = unique.findIndex(
        (u) =>
          u.__key === ukey &&
          u.__src !== c.__src &&
          Math.abs(u.__ts - t) <= WINDOW_MS
      );

      if (duplicateIndex >= 0) {
        // یکی محسوب می‌کنیم: قدیمی‌تر را نگه می‌داریم (فرقی هم ندارد)
        continue;
      }

      unique.push({ __key: ukey, __ts: t, __src: c.__src });
    }

    return unique.length;
  };

  return (
    <>
      <CustomTable isLoading={withCommentAlarmsMutation.isPending}>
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
          {withCommentAlarmsMutation.isPending &&
            Array.from({ length: 3 }).map((_, index) => (
              <Tr key={`skeleton-${index}`}>
                {Array.from({ length: 6 }).map((__, td) => (
                  <Td key={`skeleton-td-${index}-${td}`}></Td>
                ))}
              </Tr>
            ))}

          {!withCommentAlarmsMutation.isPending &&
            computedData?.map((item) => (
              <Tr key={`alarm-${item.id}`}>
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
                      <span>{countComments(item)}</span>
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
      <DownloadingModal open={open} text="Video downloading is processing..." />
    </>
  );
});
