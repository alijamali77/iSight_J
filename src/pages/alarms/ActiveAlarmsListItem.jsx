import { observer } from "mobx-react-lite";
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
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

export default observer(function ActiveAlarmsListItem({
                                                        data,
                                                        isLoading,
                                                        changePlace,
                                                        searchText,
                                                        sortBy,
                                                        setSortBy,
                                                        newAlarmsId,
                                                        closedAlarmsId,
                                                      }) {
  const [hide, setHide] = useState(false);
  const { commonStore, commentStore, modalStore } = useStore();
  const [addComments, setAddComments] = useState([]);
  const navigate = useNavigate();

  const key = useMemo(() => {
    return Object.keys(data)[0];
  }, [data]);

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

  const computedData = useMemo(() => {
    return !data[key]
        ? []
        : sortByPropertyNested(
            data[key]
                .filter(
                    (b) =>
                        b.siteIdName.includes(searchText) &&
                        (commonStore.region === "All" || b.region === `R${b.region}`)
                )
                .map((item) => {
                  return {
                    ...item,
                    comments: item.comments
                        ? [...item.comments, ...commentStore.comments.filter((b) => b.id === item.id)]
                        : [...commentStore.comments.filter((b) => b.id === item.id)],
                  };
                })
                .reduce((acc, current) => {
                  const isDuplicate = acc.find((item) => item.id === current.id);
                  if (!isDuplicate) {
                    acc.push(current);
                  }
                  return acc;
                }, []),
            sortBy.property,
            sortBy.order
        );
  }, [
    sortBy.property,
    sortBy.order,
    data,
    key,
    searchText,
    commentStore.comments,
    commonStore.region,
  ]);

  const openCommentsModal = (item) => {
    modalStore.open(
        <AlarmComments
            afterAddComment={(comment) =>
                setAddComments([...addComments, { id: item.id, comment }])
            }
            alarmId={item.id}
            data={item?.comments ?? []}
        />,
        `Comments ${item.siteIdName}`
    );
  };

  if (computedData.length === 0) return;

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
                {hide ? <use href="#icon-plus"></use> : <use href="#icon-minus"></use>}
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
                <use href="#icon-arrow-up"></use>
              </svg>
            </div>
            <div className="border flex items-center justify-center w-8 h-8 hover:bg-dark-gray rounded-full pointer">
              <svg
                  width="24px"
                  height="24px"
                  onClick={() => changePlace(key, 1)}
                  className="reverse-y"
              >
                <use href="#icon-arrow-up"></use>
              </svg>
            </div>
          </div>
        </div>
        {!hide && (
            <CustomTable minWidth="max(100% , 550px)">
              <thead>
              <Tr isHeader={true}>

                <Th
                    width="20%"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">ID</span>
                  </div>
                </Th>


                <Th
                    className={sortBy.property === "siteIdName" ? "sorting" : ""}
                    width="50%"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">Details</span>
                    <svg
                        width="16"
                        height="16"
                        className="pointer"
                        onClick={() => setSortBy("siteIdName")}
                    >
                      <use href="#icon-arrow-down"></use>
                    </svg>
                  </div>
                </Th>
                <Th
                    className={sortBy.property === "name" ? "sorting" : ""}
                    width="30%"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">Alarm</span>
                    <svg
                        width="16"
                        height="16"
                        className="pointer"
                        onClick={() => setSortBy("name")}
                    >
                      <use href="#icon-arrow-down"></use>
                    </svg>
                  </div>
                </Th>
              </Tr>
              </thead>
              <tbody>
              {computedData.map((item, index) => (
                  <Tr
                      key={item.id}
                      className={
                        closedAlarmsId.includes(item.id)
                            ? "bg-light-green-to-original"
                            : newAlarmsId.includes(item.id)
                                ? "bg-light-red-to-original"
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
                            className="border rounded-6 px-4 flex items-center gap-3 w-max-content pointer select-none h-max-content py-2"
                        >
                                            <span>
                                                {(item.comments?.length ?? 0) +
                                                    commentStore.comments
                                                        .filter((b) => b.alarmId == item.id)
                                                        .map((b) => {
                                                          return {
                                                            alarmId: b.alarmId,
                                                            id: item.id,
                                                            equal: b.alarmId == item.id,
                                                          };
                                                        }).length}
                                            </span>
                          <svg className="w-5 h-5">
                            <use href="#icon-measage"></use>
                          </svg>
                        </div>
                      </div>
                    </Td>
                    <Td>
                      <div className="gap-2 flex">
                        <div className="table-alarms flex items-center gap-2">
                          <div
                              className={`w-2 h-2 rounded-full bg-${identifyAlarmType(item.alarmType)}`}
                          ></div>
                          <p
                              className={`text-${identifyAlarmType(item.alarmType)}`}
                          >
                            {item.name}
                          </p>
                        </div>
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