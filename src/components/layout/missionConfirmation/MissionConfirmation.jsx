import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { useStore } from "../../../app/stores/store";
import { getDate, getRelativeTime, getTime } from "../../../app/utilities/datetimeUtility";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import CloseBtn from "../../common/buttons/CloseBtn";
import Styles from "./missionConfirmation.module.css";
import { Divider } from "antd";
import agent from "../../../app/agent";
import { useEventBus } from "../../../app/context/eventBusContext";

export default function MissionConfirmation({ hideComponent,isUpdate }) {
  const [reject, setReject] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [removed, setRemoved] = useState(false);
  const { commonStore } = useStore();
  const { emit } = useEventBus();
  const {
    cards: { data },
  } = commonStore;
  const ConfirmMutation = useMutation({
    mutationFn: (model) => agent.missions.approveMission(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Confirmed Successfully");
      commonStore.setShowMissionConfirmation(false);
      commonStore.RefetchData();
       emit("mission:confirm:success", { missionId: data?.missionId, notificationId: data?.id });
      emit("notifications:refresh", { reason: "mission_confirm_success" });
    },
    onError: (error) => {
      toast.error("Failed to confirm mission.");
      console.error(error);
    },
  });
  const RejectMutation = useMutation({
    mutationFn: (model) => agent.missions.rejectMission(model),
    onSuccess: () => {
      setRemoved(true);
      toast.success("Mission Rejected Successfully");
      commonStore.setShowMissionConfirmation(false);
      commonStore.RefetchData();
         emit("mission:reject:success", { missionId: data?.missionId, notificationId: data?.id });
      emit("notifications:refresh", { reason: "mission_reject_success" });
    },
    onError: (error) => {
      toast.error("Failed to reject mission.");
      console.error(error);
    },
  });
  const handleConfirm = () => {
    ConfirmMutation.mutate({
      notificationId: data.id,
      missionId: data.missionId,
    });
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      toast.error("Please provide a reason for rejection.");
      return;
    }

    RejectMutation.mutate({
      notificationId: data.id,
      missionId: data.missionId,
      content: rejectReason,
    });
  };

  if (removed) return null;

  return (
      <div
          className={formatedClasses(
              Styles,
              `MissionConfirmation-box flex flex-column justify-between p-4 ga2-3 `
          )}
      >
        <div className=" flex justify-between w-full items-center ">
          <div className=" flex gap-3">
            <CloseBtn clicked={hideComponent} />
            <p className="color-4 text-lg ">{isUpdate ? "Update" : ""} Mission Confirmation</p>
          </div>
          <span className="color-B text-xs center">{getRelativeTime(data?.createdAt)}</span>
        </div>
        {!reject ? (
            <>
              <div className="flex justify-between items-center text-xs">
                <div className={"flex flex-col items-center"}>
                  <p className="leading-5 color-4 ">{getTime(data?.startTime)}</p>
                  <p className="color-B leading-5">{getDate(data?.startTime)}</p>
                </div>

                <div className="flex-1 mx-2">
                  <Divider type="horizontal" dashed style={{ borderColor: '#000' }} />
                </div>

                <div className={"flex flex-col items-center"}>
                  <p className="leading-5 color-4">{getTime(data?.finishTime)}</p>
                  <p className="color-B leading-5">{getDate(data?.finishTime)}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div>
                  <p className="leading-5 color-B text-xs color-4">TeamLead</p>
                  <p className="leading-5 text-2xs">
                    {data?.teamLeadFirstname} {data?.teamLeadLastname}
                  </p>
                </div>


                <div>
                  <p className="leading-5 color-B text-xs color-4">Created By</p>
                  <p className=" leading-5 text-2xs">{data?.createdBy}</p>
                </div>
              </div>
              <div className="flex justify-between items-center text-xs leading-5 gap-2">
                <div>
                  <p className="leading-5 color-B text-xs">Enter Code</p>
                  <p className="leading-5 color-4 text-2xs">{data?.enterCode}</p>
                </div>

                <div>
                  <p className="leading-5 color-B text-xs">Access Type</p>
                  <p className=" leading-5 color-4 text-2xs">{data?.enterType}</p>
                </div>

                <div className="leading-6 flex flex-column color-4 ">
                  <p className=" color-B text-xs leading-6">Team Members</p>
                  <div
                      className={formatedClasses(
                          Styles,
                          "border-the-bell justify-between flex leading-6"
                      )}
                  >
                    <p className="text-sm leading-5 color-4"> {(data?.teamMembers || []).length}</p>
                    <svg
                        width="20"
                        height="21"
                        viewBox="0 0 20 21"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                          d="M14.9979 6.46651C14.9479 6.45817 14.8896 6.45817 14.8396 6.46651C13.6896 6.42484 12.7729 5.48317 12.7729 4.31651C12.7729 3.12484 13.7313 2.1665 14.9229 2.1665C16.1146 2.1665 17.0729 3.13317 17.0729 4.31651C17.0646 5.48317 16.1479 6.42484 14.9979 6.46651Z"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                      <path
                          d="M14.1397 12.5333C15.2814 12.725 16.5398 12.525 17.4231 11.9333C18.5981 11.15 18.5981 9.86664 17.4231 9.08331C16.5314 8.49164 15.2564 8.29163 14.1147 8.49163"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                      <path
                          d="M4.97295 6.46651C5.02295 6.45817 5.08128 6.45817 5.13128 6.46651C6.28128 6.42484 7.19795 5.48317 7.19795 4.31651C7.19795 3.12484 6.23962 2.1665 5.04795 2.1665C3.85628 2.1665 2.89795 3.13317 2.89795 4.31651C2.90628 5.48317 3.82295 6.42484 4.97295 6.46651Z"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                      <path
                          d="M5.83109 12.5333C4.68942 12.725 3.43109 12.525 2.54775 11.9333C1.37275 11.15 1.37275 9.86664 2.54775 9.083Computational Intelligence and Neuroscience: Volume 2022, Article ID 9870367, 14 pages
31C3.43942 8.49164 4.71442 8.29163 5.85609 8.49163"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                      <path
                          d="M9.9999 12.6916C9.9499 12.6833 9.89157 12.6833 9.84157 12.6916C8.69157 12.6499 7.7749 11.7083 7.7749 10.5416C7.7749 9.34994 8.73323 8.3916 9.9249 8.3916C11.1166 8.3916 12.0749 9.35827 12.0749 10.5416C12.0666 11.7083 11.1499 12.6583 9.9999 12.6916Z"
                          stroke="#FFCB05"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                      <path
                          d="M7.5751 15.3168C6.4001 16.1001 6.4001 17.3835 7.5751 18.1668C8.90843 19.0585 11.0918 19.0585 12.4251 18.1668C13.6001 17.3835 13.6001 16.1001 12.4251 15.3168C11.1001 14.4335 8.90843 14.4335 7.5751 15.3168Z"
                          stroke="#FFCB05"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="flex justify-between">
                <button
                    className={formatedClasses(
                        Styles,
                        "btn-confrim bg-red center text-xs"
                    )}
                    onClick={() => setReject(true)}
                    disabled={ConfirmMutation.isLoading || RejectMutation.isLoading}
                >
                  Reject
                </button>
                <button
                    className={formatedClasses(
                        Styles,
                        "btn-reject bg-dark-green center text-xs"
                    )}
                    onClick={handleConfirm}
                    disabled={ConfirmMutation.isLoading || RejectMutation.isLoading}
                >
                  Confirm
                </button>
              </div>
            </>
        ) : (
            <>
          <textarea
              className={formatedClasses(Styles, "textarea")}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Type reason for reject..."
          ></textarea>
              <div className="flex justify-between gap-2 mt-3">
                <button className="point-36 center" onClick={() => setReject(false)}>
                  <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                        d="M12.4995 16.5999L7.06621 11.1666C6.42454 10.5249 6.42454 9.4749 7.06621 8.83324L12.4995 3.3999"
                        stroke="#0F0C00"
                        strokeWidth="1.5"
                        strokeMiterlimit="10"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                    className="btn-reject bg-yellow center w-full color-1 rounded-5 py-3"
                    onClick={handleReject}
                    disabled={ConfirmMutation.isLoading || RejectMutation.isLoading}
                >
                  Send
                </button>
              </div>
            </>
        )}
      </div>
  );
}