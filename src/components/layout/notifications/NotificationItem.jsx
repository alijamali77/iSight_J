import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { toast } from "react-toastify";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import {
  getDate,
  getRelativeTime,
  getTime,
} from "../../../app/utilities/datetimeUtility";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import TeamMembers from "../../../pages/missions/TeamMembers";
import Styles from "./notification.module.css";
import { Divider } from "antd";
import { useEventBus } from "../../../app/context/eventBusContext"; // ⚡ اضافه شد

export default function NotificationItem({ data }) {
  const [active, setActive] = useState(false);
  const [removed, setRemoved] = useState(false);
  const { commonStore } = useStore();
  const { emit } = useEventBus(); // ⚡ اضافه شد

  const ConfirmMutation = useMutation({
    mutationFn: (model) => agent.missions.approveMission(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Confirmed Successfully");
      emit("notifications:refresh", { reason: "mission_confirm_success" }); // ⚡ اضافه شد
    },
  });

  const RejectMutation = useMutation({
    mutationFn: (model) => agent.missions.rejectMission(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Rejected Successfully");
      emit("notifications:refresh", { reason: "mission_reject_success" }); // ⚡ اضافه شد
    },
  });

  const ConfirmExtratimeRequestMutation = useMutation({
    mutationFn: (model) => agent.missions.approveExtratime(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Confirmed Successfully");
      emit("notifications:refresh", { reason: "extratime_confirm_success" }); // ⚡ اضافه شد
    },
  });

  const RejectExtratimeRequestMutation = useMutation({
    mutationFn: (model) => agent.missions.rejectExtratime(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Rejected Successfully");
      emit("notifications:refresh", { reason: "extratime_reject_success" }); // ⚡ اضافه شد
    },
  });

  const openTeamMembers = (item) => {
    store.modalStore.open(<TeamMembers data={item.teamMembers ?? []} />);
  };

  const ConfirmClicked = () => {
    if (
      data?.notificationType === "CONFIRMATION" ||
      data?.notificationType === "UPDATECONFIRMATION"
    ) {
      ConfirmMutation.mutate({
        notificationId: data.id,
        missionId: data.missionId,
      });
    } else {
      ConfirmExtratimeRequestMutation.mutate({
        notificationId: data.id,
        missionId: data.missionId,
      });
    }
  };

  const RejectClicked = () => {
    if (
      data?.notificationType === "CONFIRMATION" ||
      data?.notificationType === "UPDATECONFIRMATION"
    ) {
      RejectMutation.mutate({
        notificationId: data.id,
        missionId: data.missionId,
        content: "This mission is not authorized",
      });
    } else {
      RejectExtratimeRequestMutation.mutate({
        notificationId: data.id,
        missionId: data.missionId,
      });
    }
  };

  return (
    <div style={{ display: removed ? "none" : "block" }}>
      <div
        onClick={() => setActive(!active)}
        className={formatedClasses(
          Styles,
          " MissionConfirmation-box flex flex-column justify-between  gap-6 select-none pointer"
        )}
      >
        <div className=" flex justify-between w-full items-center py-4">
          <div className="flex items-center gap-2">
            <div className="point-6 bg-red "></div>
            <p className="color-4 text-sm ">
              {data?.notificationType === "CONFIRMATION"
                ? "Mission Confirmation"
                : data?.notificationType === "UPDATECONFIRMATION"
                ? "Update Mission Confirmation"
                : "Extra Mission Time Request"}
            </p>
          </div>

          <div className="flex gap-2 items-center">
            <p className="color-B text-mini">
              {getRelativeTime(data?.createAt)}
            </p>
            <div className="point-4 bg-D"></div>
            <svg
              width="16"
              height="17"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.2797 6.4668L8.93306 10.8135C8.41973 11.3268 7.57973 11.3268 7.06639 10.8135L2.71973 6.4668"
                stroke="#44474B"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="" style={{ display: active ? "block" : "none" }}>
        <div className="flex justify-between items-center text-mini">
          <div className={"flex flex-col items-center"}>
            <p className="leading-5 color-4 ">{getTime(data.startTime)}</p>
            <p className="color-B leading-5">{getDate(data.startTime)}</p>
          </div>

          <div className="flex-1 mx-2">
            <Divider type="horizontal" dashed style={{ borderColor: "#000" }} />
          </div>

          <div className={"flex flex-col items-center"}>
            <p className="leading-5 color-4">{getTime(data.finishTime)}</p>
            <p className="color-B leading-5">{getDate(data.finishTime)}</p>
          </div>
        </div>
        <div className="flex  items-start text-mini flex-wrap gap-7 py-3">
          <div>
            <p className="leading-5 color-B text-mini color-4">TeamLead</p>
            <p className="leading-5 ">
              {data.teamLeadFirstname} {data.teamLeadLastname}
            </p>
          </div>

          {(data?.approvedBy ?? "").toString().trim() && (
            <div>
              <p className="leading-5 color-B text-mini color-4">Approved By</p>
              <p className=" leading-5 ">{data.approvedBy}</p>
            </div>
          )}

          <div>
            <p className="leading-5 color-B text-mini color-4">Created By</p>
            <p className=" leading-5 ">{data.createdBy}</p>
          </div>

          {(data?.value ?? "").toString().trim() && (
            <div>
              <p className="leading-5 color-B text-mini color-4">
                Extended time
              </p>
              <p className=" leading-5 ">{data.value} min</p>
            </div>
          )}

          <div>
            <p className="leading-5 color-B text-mini">Enter Code</p>
            <p className="leading-5 color-4">{data.enterCode}</p>
          </div>

          <div>
            <p className="leading-5 color-B text-mini">Enter Type</p>
            <p className=" leading-5 color-4">{data.enterType}</p>
          </div>

          <div className="flex gap-2 flex-column">
            <p className=" color-B text-mini leading-5">Team Members</p>
            <div
              className={formatedClasses(
                Styles,
                "border-the-bell justify-between flex leading-5"
              )}
              onClick={() => openTeamMembers(data)}
            >
              <p className="text-sm leading-5 color-4">
                {data.teamMembers.length}
              </p>
              <svg width="20" height="20">
                <use href="#icon-colored-people"></use>
              </svg>
            </div>
          </div>
        </div>
        {data?.notificationType !== "CONFIRMATION" && (
          <div className="flex justify-between items-center  ">
            <p className="leading-5 text-mini color-B ">Time Requested</p>
            <div
              className="arrow flex center w-full"
              style={{ border: "1px dashed #F2F2F3" }}
            ></div>
            <p className="color-1 leading-5 font-medium  text-xs">
              {getRelativeTime(data.startTime)}
            </p>
          </div>
        )}

        <div className="flex justify-between  border-bottom-f   pb-7  pt-3">
          <button
            onClick={RejectClicked}
            className={formatedClasses(Styles, "btn-reject bg-red center")}
          >
            Reject
          </button>
          <button
            onClick={ConfirmClicked}
            className={formatedClasses(
              Styles,
              "btn-confrim bg-dark-green center"
            )}
          >
            Confrim
          </button>
        </div>
      </div>
    </div>
  );
}
