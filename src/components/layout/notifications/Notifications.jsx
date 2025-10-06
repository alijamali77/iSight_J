import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import agent from "../../../app/agent";
import { useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import CloseBtn from "../../common/buttons/CloseBtn";
import Styles from "./notification.module.css";
import NotificationItem from "./NotificationItem";
import { SlRefresh } from "react-icons/sl";
import { toast } from "react-toastify";
import { useEventBus } from "../../../app/context/eventBusContext"; // ⚡ اضافه شد

export default observer(function Notifications() {
  const { commonStore } = useStore();
  const [notifications, setNotifications] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const { on } = useEventBus(); // ⚡ اضافه شد

  // آیکون رفرش بچرخه
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpinning((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const notificationMutation = useMutation({
    mutationFn: () => agent.isite.notifications(),
    onSuccess: (response) => {
      setNotifications(response.body.notifications);
    },
    onError: () => {
      toast.error("Failed to load notifications");
    }
  });

  const refreshNotification = () => {
    notificationMutation.mutate();
    toast.success("Data refreshed successfully");
  };

  // بار اول لود
  useEffect(() => {
    notificationMutation.mutate();
  }, []);

  // ⚡ گوش دادن به ایونت از EventBus
  useEffect(() => {
    const unsub = on("notifications:refresh", () => {
      // console.log("🔁 notifications:refresh دریافت شد → در حال رفرش...");
      refreshNotification();
    });
    return () => unsub();
  }, [on]);

  return (
    <div
      className={formatedClasses(
        Styles,
        `header-notification flex flex-column py-4 px-5 ${
          !commonStore.showNotification ? "hide" : null
        }`
      )}
    >
      <div className=" flex justify-between w-full items-center ">
        <div className=" flex gap-3 items-center">
          <CloseBtn clicked={() => commonStore.setShowNotification(false)} />
          <p className="color-4 text-xl font-medium pt-2">Notifications</p>
        </div>
        <div
          onClick={refreshNotification}
          className="pointer rounded-full border border-gray-100"
        >
          <SlRefresh
            className={`text-[22px] text-gray-500 m-3 ${
              isSpinning ? "animate-spin" : ""
            }`}
          />
        </div>
      </div>

      {notifications.map((item) => (
        <NotificationItem data={item} key={item.id} />
      ))}
    </div>
  );
});
