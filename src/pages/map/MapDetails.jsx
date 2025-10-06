import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import agent from "../../app/agent";
import { store } from "../../app/stores/store";
import { identifyAlarmType } from "../../app/utilities/commonUtility";
import VideoPlayer from "../../components/utility/VideoPlayer";
import { toast } from "react-toastify";
import { SlRefresh } from "react-icons/sl";
import Togglebox from "../../components/common/inputs/Togglebox";

export default observer(function MapDetails({ id, setSelectedSite }) {
  const [site, setSite] = useState();
  const [deviceType, setDeviceType] = useState("DI");
  const [isSpinning, setIsSpinning] = useState(false);
  // آیکون رفرش بچرخه
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpinning((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const siteDetailsMutation = useMutation({
    mutationFn: (siteId) => agent.isite.getSiteById(siteId),
    onSuccess: (response) => {
      setSite(response.body.site);
      toast.success("Data refreshed successfully");
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to fetch site data");
    },
  });

  useEffect(() => {
    siteDetailsMutation.mutate(id);
  }, [id]);

  return (
    <div
      className="bg-white rounded-7 py-6 px-4 h-full "
      style={{ height: "calc(100vh - 100px)", overflowY: "auto" }}
    >
      <div className="flex justify-between mb-6">
        <h2 className="text-xl">Site Detail</h2>
        <div className="flex gap-2">
          {/* Refresh Button with Loader */}
          <div
            onClick={() => siteDetailsMutation.mutate(id)}
            className="pointer rounded-full border border-gray-100"
          >
            <SlRefresh
              className={`text-[22px] text-gray-500 m-3 ${
                isSpinning ? "animate-spin" : ""
              }`}
            />
          </div>

          {/* Close Button */}
          <button onClick={() => setSelectedSite(undefined)} type="button">
            <svg className="h-5 w-5">
              <use href="#icon-close"></use>
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="flex gap-1 items-center">
          <span className="w-7 h-7 pt-1 rounded-full border text-2xs flex justify-center items-center flex-child-0">
            {site?.priority}
          </span>
          <span className="w-7 h-7 pt-1 rounded-full border text-2xs flex justify-center items-center flex-child-0">
            {site?.region}
          </span>
          <span className="text-sm">{site?.siteId}</span>
          <div class="relative flex items-center mb-1">
       

            {site?.isUp ? (
              <>
                {" "}
                <span className="w-2 h-2 rounded-full bg-green-500" />{" "}
                <span className="absolute w-2 h-2 rounded-full bg-green-500 animate-ping" />{" "}
              </>
            ) : (
              <>
                {" "}
                <span className="w-2 h-2 rounded-full bg-red-500" />{" "}
                <span className="absolute w-2 h-2 rounded-full bg-red-500 animate-ping" />{" "}
              </>
            )}
          </div>
        </div>

        <div
          className="rounded-7 overflow-hidden mt-6"
          style={{ height: "200px" }}
        >
          <VideoPlayer
            siteName={site?.siteId}
            token={store.accountStore.token}
          />
        </div>

        <div className="flex flex-wrap justify-between mt-6 gap-1">
          <div>
            <p className="text-gray text-sm">Province</p>
            <p className="text-sm">{site?.province}</p>
          </div>
          <div>
            <p className="text-gray text-sm">City</p>
            <p className="text-sm">{site?.city}</p>
          </div>
          <div>
            <p className="text-gray text-sm">Serial Number</p>
            <p className="text-sm">{site?.deviceSN}</p>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex gap-5 border-b">
            <p
              onClick={() => setDeviceType("DI")}
              className={`text-base pointer  ${
                deviceType === "DI" ? "border-b border-bottom-9 color-9" : ""
              }`}
            >
              Inputs
            </p>
            <p
              onClick={() => setDeviceType("DO")}
              className={`text-base pointer  ${
                deviceType === "DO" ? "border-b border-bottom-9 color-9" : ""
              }`}
            >
              Outputs
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-7">
            {site?.deviceIOs
              ?.filter((b) => b.port?.startsWith(deviceType))
              ?.map((item, index) => (
                <div key={item.id}>
                  {deviceType === "DO" ? (
                    <Togglebox
                      label={item.name}
                      active={item.value === 1} // اگر 1 بود روشن، اگر 0 بود خاموش
                      clicked={() => {}} // چون فقط نمایشی است و نباید کلیک کند
                    />
                  ) : (
                    <p
                      className={`text-sm text-${identifyAlarmType(
                        item.alarmType
                      )}`}
                    >
                      {item.name}
                    </p>
                  )}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
});
