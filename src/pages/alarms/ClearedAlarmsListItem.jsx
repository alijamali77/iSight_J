// import { useMutation } from "@tanstack/react-query";
// import { observer } from "mobx-react-lite";
// import React, { useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import agent from "../../app/agent";
// import { useStore } from "../../app/stores/store";
// import { sortByPropertyNested } from "../../app/utilities/commonUtility";
// import {
//     getDate,
//     getRelativeTime,
//     getTime,
// } from "../../app/utilities/datetimeUtility";
// import CustomTable from "../../components/common/table/CustomTable";
// import Td from "../../components/common/table/Td";
// import Th from "../../components/common/table/Th";
// import Tr from "../../components/common/table/Tr";
// import AlarmComments from "./AlarmComments";

// export default observer(function ClearedAlarmsListItem({
//                                                            data,
//                                                            isLoading,
//                                                            changePlace,
//                                                            selectedAlarm,
//                                                            searchText,
//                                                            sortBy,
//                                                            setSortBy,
//                                                            closedAlarmsId,
//                                                            newAlarmsId,
//                                                        }) {
//     const [hide, setHide] = useState(false);
//     const [removedAlarms, setRemovedAlarms] = useState([]);
//     const { commonStore, commentStore, modalStore } = useStore();
//     const [addComments, setAddComments] = useState([]);
//     const [removeAlarmId, setRemoveAlarmId] = useState(0);
//     const navigate = useNavigate();
//     const key = useMemo(() => Object.keys(data)[0], [data]);

//     const computedData = useMemo(() => {
//         if (!data[key]) return [];
//         return sortByPropertyNested(
//             data[key]
//                 .filter(
//                     (b) =>
//                         !removedAlarms.includes(b.id) &&
//                         (b.alarmType === selectedAlarm || !selectedAlarm) &&
//                         (!searchText ||
//                             b.siteIdName.toLowerCase().includes(searchText.toLowerCase())) &&
//                         (commonStore.region === "All" || b.region === commonStore.region)
//                 )
//                 .map((item) => ({
//                     ...item,
//                     comments: item.comments
//                         ? [
//                             ...item.comments,
//                             ...commentStore.comments.filter((c) => c.id === item.id),
//                         ]
//                         : [...commentStore.comments.filter((c) => c.id === item.id)],
//                 }))
//                 .reduce((acc, current) => {
//                     if (!acc.find((item) => item.id === current.id)) {
//                         acc.push(current);
//                     }
//                     return acc;
//                 }, []),
//             sortBy.property,
//             sortBy.order
//         );
//     }, [
//         sortBy.property,
//         sortBy.order,
//         data,
//         key,
//         removedAlarms,
//         searchText,
//         selectedAlarm,
//         commentStore.comments,
//         commonStore.region,
//     ]);

//     const identifyAlarmType = (alarmType) => {
//         switch (alarmType) {
//             case "AlarmRepair":
//                 return "orange";
//             case "Alarm":
//                 return "red";
//             default:
//                 return "red";
//         }
//     };

//     const openCommentsModal = (item) => {
//         modalStore.open(
//             <AlarmComments
//                 afterAddComment={(comment) =>
//                     setAddComments([...addComments, { id: item.id, comment }])
//                 }
//                 alarmId={item.id}
//                 data={item.comments ?? []}
//                 site={item.siteIdName}
//             />,
//             `Comments ${item.siteIdName}`
//         );
//     };

//     const closeAlarmMutation = useMutation({
//         mutationFn: (id) => agent.isite.alarms.close(id),
//         onSuccess: () => {
//             toast.success("Alarm deleted successfully");
//             setRemovedAlarms((prev) => [...prev, removeAlarmId]);
//         },
//         onError: (error) => {
//             toast.error(error.message || "Failed to delete alarm");
//         },
//     });

//     const closeAlarm = (alarmId) => {
//         setRemoveAlarmId(alarmId);
//         closeAlarmMutation.mutate(alarmId);
//     };

//     if (computedData.length === 0) return null;

//     return (
//         <div>
//             <div className="flex items-center justify-between border-b border-t border-gray p-5">
//                 <div className="flex items-center gap-2">
//                     <div className="border flex items-center justify-center w-7 h-7 hover:bg-dark-gray rounded-full pointer">
//                         <svg
//                             className="pointer"
//                             width="24px"
//                             height="24px"
//                             onClick={() => setHide(!hide)}
//                         >
//                             {hide ? <use href="#icon-plus" /> : <use href="#icon-minus" />}
//                         </svg>
//                     </div>
//                     <p className="text-lg">
//                         <span className="text-gray">{data[key][0]?.province} / </span>
//                         <span>{data[key][0]?.city}</span>
//                     </p>
//                 </div>
//                 <div className="flex items-center gap-3">
//                     <div className="border flex items-center justify-center w-8 h-8 hover:bg-dark-gray rounded-full pointer">
//                         <svg width="24px" height="24px" onClick={() => changePlace(key, -1)}>
//                             <use href="#icon-arrow-up" />
//                         </svg>
//                     </div>
//                     <div className="border flex items-center justify-center w-8 h-8 hover:bg-dark-gray rounded-full pointer">
//                         <svg
//                             width="24px"
//                             height="24px"
//                             className="reverse-y"
//                             onClick={() => changePlace(key, 1)}
//                         >
//                             <use href="#icon-arrow-up" />
//                         </svg>
//                     </div>
//                 </div>
//             </div>
//             {!hide && (
//                 <CustomTable minWidth="max(550px, 100%)">
//                     <thead>
//                     <Tr isHeader={true}>
//                         <Th
//                             className={sortBy.property === "siteIdName" ? "sorting" : ""}
//                             width="55%"
//                         >
//                             <div className="flex items-center gap-3">
//                                 <span className="font-medium">Details</span>
//                                 <svg
//                                     width="16"
//                                     height="16"
//                                     className="pointer"
//                                     onClick={() => setSortBy("siteIdName")}
//                                 >
//                                     <use href="#icon-arrow-down" />
//                                 </svg>
//                             </div>
//                         </Th>
//                         <Th
//                             className={sortBy.property === "name" ? "sorting" : ""}
//                             width="20%"
//                         >
//                             <div className="flex items-center gap-3">
//                                 <span className="font-medium">Alarm</span>
//                                 <svg
//                                     width="16"
//                                     height="16"
//                                     className="pointer"
//                                     onClick={() => setSortBy("name")}
//                                 >
//                                     <use href="#icon-arrow-down" />
//                                 </svg>
//                             </div>
//                         </Th>
//                         <Th
//                             className={sortBy.property === "endTime" ? "sorting" : ""}
//                             width="25%"
//                         >
//                             <div className="flex justify-between">
//                                 <div className="flex items-center gap-3">
//                                     <span className="font-medium">Cleared At</span>
//                                     <svg
//                                         width="16"
//                                         height="16"
//                                         className="pointer"
//                                         onClick={() => setSortBy("endTime")}
//                                     >
//                                         <use href="#icon-arrow-down" />
//                                     </svg>
//                                 </div>
//                             </div>
//                         </Th>
//                     </Tr>
//                     </thead>
//                     <tbody>
//                     {computedData.map((item, index) => (
//                         <Tr
//                             key={index}
//                             className={
//                                 newAlarmsId.includes(item.id)
//                                     ? "bg-light-red-to-original"
//                                     : closedAlarmsId.includes(item.id)
//                                         ? "bg-light-green-to-original"
//                                         : ""
//                             }
//                         >
//                             <Td>
//                                 <div className="flex justify-between items-center pr-5">
//                                     <div className="color-4">
//                                         <p>{item.siteIdName}</p>
//                                         <p className="flex items-center gap-3 text-xs">
//                                             <span>{getRelativeTime(item.startTime)}</span>
//                                             <span className="text-gray">
//                                                 {getDate(item.startTime)} . {getTime(item.startTime)}
//                                             </span>
//                                         </p>
//                                     </div>
//                                     <div
//                                         onClick={() => openCommentsModal(item)}
//                                         className="border rounded-6 px-2 flex items-center gap-3 w-max-content pointer select-none h-max-content py-1"
//                                     >
//                                         <span>
//                                             {(item.comments?.length ?? 0) +
//                                                 commentStore.comments.filter(
//                                                     (c) => c.alarmId === item.id
//                                                 ).length}
//                                         </span>
//                                         <svg className="w-5 h-5">
//                                             <use href="#icon-measage" />
//                                         </svg>
//                                     </div>
//                                 </div>
//                             </Td>
//                             <Td>
//                                 <div className="gap-2 flex">
//                                     <div className="table-alarms flex items-center gap-2">
//                                         <div
//                                             className={`w-2 h-2 rounded-full bg-${identifyAlarmType(
//                                                 item.alarmType
//                                             )}`}
//                                         />
//                                         <p
//                                             className={`text-xs text-${identifyAlarmType(
//                                                 item.alarmType
//                                             )}`}
//                                         >
//                                             {item.name}
//                                         </p>
//                                     </div>
//                                 </div>
//                             </Td>
//                             <Td>
//                                 <div className="flex gap-3">
//                                     <div>
//                                         <p className="color-4 text-xs">
//                                             {getRelativeTime(item.endTime)}
//                                         </p>
//                                         <p className="text-gray text-2xs">
//                                             {getDate(item.endTime)} . {getTime(item.endTime)}
//                                         </p>
//                                     </div>
//                                     <button onClick={() => closeAlarm(item.id)}>
//                                         <svg className="w-5 h-5">
//                                             <use href="#icon-close" />
//                                         </svg>
//                                     </button>
//                                 </div>
//                             </Td>
//                         </Tr>
//                     ))}
//                     </tbody>
//                 </CustomTable>
//             )}
//         </div>
//     );
// });
import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import agent from "../../app/agent";
import { useStore } from "../../app/stores/store";
import { sortByPropertyNested } from "../../app/utilities/commonUtility";
import {
  getDate,
  getRelativeTime,
  getTime,
} from "../../app/utilities/datetimeUtility";
import CustomTable from "../../components/common/table/CustomTable";
import Td from "../../components/common/table/Td";
import Th from "../../components/common/table/Th";
import Tr from "../../components/common/table/Tr";
import AlarmComments from "./AlarmComments";

export default observer(function ClearedAlarmsListItem({
  data,
  isLoading,
  changePlace,
  selectedAlarm,
  searchText,
  sortBy,
  setSortBy,
  closedAlarmsId,
  newAlarmsId,
}) {
  const [hide, setHide] = useState(false);
  const [removedAlarms, setRemovedAlarms] = useState([]);
  const { commonStore, commentStore, modalStore } = useStore();
  const [addComments, setAddComments] = useState([]);
  const [removeAlarmId, setRemoveAlarmId] = useState(0);
  const navigate = useNavigate();
  const key = useMemo(() => Object.keys(data)[0], [data]);

  const sameId = (a, b) => String(a) === String(b);

  const computedData = useMemo(() => {
    if (!data[key]) return [];

    const filtered = data[key]
      .filter(
        (b) =>
          !removedAlarms.includes(b.id) &&
          (b.alarmType === selectedAlarm || !selectedAlarm) &&
          (!searchText ||
            b.siteIdName.toLowerCase().includes(searchText.toLowerCase())) &&
          (commonStore.region === "All" || b.region === commonStore.region)
      )
      // اینجا دیگه extraComments merge نمی‌کنیم؛ فقط همون از سرور
      .map((item) => ({ ...item, comments: item.comments ?? [] }))
      // حذف تکراری‌ها براساس id
      .reduce((acc, current) => {
        if (!acc.find((x) => sameId(x.id, current.id))) acc.push(current);
        return acc;
      }, []);

    return sortByPropertyNested(filtered, sortBy.property, sortBy.order);
  }, [
    sortBy.property,
    sortBy.order,
    data,
    key,
    removedAlarms,
    searchText,
    selectedAlarm,
    commonStore.region,
  ]);

  const identifyAlarmType = (alarmType) => {
    switch (alarmType) {
      case "AlarmRepair":
        return "orange";
      case "Alarm":
        return "red";
      default:
        return "red";
    }
  };

  const openCommentsModal = (item) => {
    modalStore.open(
      <AlarmComments
        afterAddComment={(comment) =>
          setAddComments((prev) => [...prev, { id: item.id, comment }])
        }
        alarmId={item.id}
        data={item.comments ?? []}
        site={item.siteIdName}
      />,
      `Comments ${item.siteIdName}`
    );
  };

  const closeAlarmMutation = useMutation({
    mutationFn: (id) => agent.isite.alarms.close(id),
    onSuccess: () => {
      toast.success("Alarm closed successfully");
      setRemovedAlarms((prev) => [...prev, removeAlarmId]);
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to delete alarm");
    },
  });

  const closeAlarm = (alarmId) => {
    setRemoveAlarmId(alarmId);
    closeAlarmMutation.mutate(alarmId);
  };

  // شمارش یونیک: union(item.comments, store) با dedup
  const countComments = (item) => {
    const live = commentStore.comments.filter((c) =>
      sameId(c.alarmId, item.id)
    );
    const all = [...(item.comments || []), ...live];
    const set = new Map();
    all.forEach((c) => {
      const key =
        c.id ??
        `${c.username || c.firstname || ""}|${c.content}|${new Date(
          c.createAt
        ).getTime()}`;
      if (!set.has(key)) set.set(key, true);
    });
    return set.size;
  };

  if (computedData.length === 0) return null;

  return (
    <div>
      <div className="flex items-center justify-between border-b border-t border-gray p-5">
        <div className="flex items-center gap-2">
          <div className="border flex items-center justify-center w-7 h-7 hover:bg-dark-gray rounded-full pointer">
            <svg
              className="pointer"
              width="24px"
              height="24px"
              onClick={() => setHide(!hide)}
            >
              {hide ? <use href="#icon-plus" /> : <use href="#icon-minus" />}
            </svg>
          </div>
          <p className="text-lg">
            <span className="text-gray">{data[key][0]?.province} / </span>
            <span>{data[key][0]?.city}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="border flex items-center justify-center w-8 h-8 hover:bg-dark-gray rounded-full pointer">
            <svg
              width="24px"
              height="24px"
              onClick={() => changePlace(key, -1)}
            >
              <use href="#icon-arrow-up" />
            </svg>
          </div>
          <div className="border flex items-center justify-center w-8 h-8 hover:bg-dark-gray rounded-full pointer">
            <svg
              width="24px"
              height="24px"
              className="reverse-y"
              onClick={() => changePlace(key, 1)}
            >
              <use href="#icon-arrow-up" />
            </svg>
          </div>
        </div>
      </div>

      {!hide && (
        <CustomTable minWidth="max(550px, 100%)">
          <thead>
            <Tr isHeader={true}>
              <Th width="15%">
                <div className="flex items-center gap-3">
                  <span className="font-medium">ID</span>
                </div>
              </Th>
              <Th
                className={sortBy.property === "siteIdName" ? "sorting" : ""}
                width="45%"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">Details</span>
                  <svg
                    width="16"
                    height="16"
                    className="pointer"
                    onClick={() => setSortBy("siteIdName")}
                  >
                    <use href="#icon-arrow-down" />
                  </svg>
                </div>
              </Th>
              <Th
                className={sortBy.property === "name" ? "sorting" : ""}
                width="15%"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">Alarm</span>
                  <svg
                    width="16"
                    height="16"
                    className="pointer"
                    onClick={() => setSortBy("name")}
                  >
                    <use href="#icon-arrow-down" />
                  </svg>
                </div>
              </Th>
              <Th
                className={sortBy.property === "endTime" ? "sorting" : ""}
                width="25%"
              >
                <div className="flex justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">Cleared At</span>
                    <svg
                      width="16"
                      height="16"
                      className="pointer"
                      onClick={() => setSortBy("endTime")}
                    >
                      <use href="#icon-arrow-down" />
                    </svg>
                  </div>
                </div>
              </Th>
            </Tr>
          </thead>

          <tbody>
            {computedData.map((item) => (
              <Tr
                key={`alarm-${item.id}`}
                className={
                  newAlarmsId.includes(item.id)
                    ? "bg-light-red-to-original"
                    : closedAlarmsId.includes(item.id)
                    ? "bg-light-green-to-original"
                    : ""
                }
              >
                <Td>
                  <div className="flex justify-between items-center pr-5">
                    <div className="color-4">
                      <p>{item.id}</p>
                    </div>
                  </div>
                </Td>

                <Td>
                  <div className="flex justify-between items-center pr-5">
                    <div className="color-4">
                      <p>{item.siteIdName}</p>
                      <p className="flex items-center gap-3 text-xs">
                        <span>{getRelativeTime(item.startTime)}</span>
                        <span className="text-gray">
                          {getDate(item.startTime)} . {getTime(item.startTime)}
                        </span>
                      </p>
                    </div>

                    <div
                      onClick={() => openCommentsModal(item)}
                      className="border rounded-6 px-2 flex items-center gap-3 w-max-content pointer select-none h-max-content py-1"
                    >
                      <span>{countComments(item)}</span>
                      <svg className="w-5 h-5">
                        <use href="#icon-measage" />
                      </svg>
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
                      />
                      <p
                        className={`text-xs text-${identifyAlarmType(
                          item.alarmType
                        )}`}
                      >
                        {item.name}
                      </p>
                    </div>
                  </div>
                </Td>

                <Td>
                  <div className="flex gap-3">
                    <div>
                      <p className="color-4 text-xs">
                        {getRelativeTime(item.endTime)}
                      </p>
                      <p className="text-gray text-2xs">
                        {getDate(item.endTime)} . {getTime(item.endTime)}
                      </p>
                    </div>
                    <button onClick={() => closeAlarm(item.id)}>
                      <svg className="w-5 h-5">
                        <use href="#icon-close" />
                      </svg>
                    </button>
                  </div>
                </Td>
              </Tr>
            ))}
          </tbody>
        </CustomTable>
      )}
    </div>
  );
});
