
import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useLayoutEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../app/agent";
import { store } from "../../app/stores/store";
import { identifyAlarmType } from "../../app/utilities/commonUtility";
import DashboardReports from "../../components/dashboard/DashboardReports";
import MapComponent from "./MapComponent";
import MapDetails from "./MapDetails";
import Styles from "./mapView.module.css";

export default observer(function MapView() {
  const [sites, setSites] = useState();
  const [selectedSiteId, setSelectedSiteId] = useState();

  // Ref for event handler management
  const eventHandlerRegistered = useRef(false);

  const sitesMutation = useMutation({
    mutationFn: () => agent.isite.getAllSitesLocation(),
    onSuccess: (response) => {
      // console.log("🗺️ MapView: Sites data loaded successfully");
      setSites(response.body.sites);
    },
    onError: (error) => {
      console.error("❌ MapView: Failed to load sites data:", error);
    },
  });

  const navigate = useNavigate();

  // Permission check
  useLayoutEffect(() => {
    if (!store.accountStore.userDetails.permissions.includes("MapView")) {
      // console.log("🚫 MapView: Access denied, redirecting to 403");
      navigate("/403");
    }
  }, [navigate]);

  // Event handler با stable reference
  const handleMapUpdate = useCallback((site) => {
    // console.log("🗺️ MapView: Map update received:", site);
    
    if (!site || !site.id) {
      console.warn("⚠️ MapView: Invalid site data received:", site);
      return;
    }

    setSites((prevData) => {
      if (!prevData) {
        // console.log("🗺️ MapView: No previous data, adding first site");
        return [site];
      }

      // Remove existing site with same ID and add updated one
      const filteredData = prevData.filter((b) => String(b.id) !== String(site.id));
      const newData = [...filteredData, site];
      
      // console.log(`🗺️ MapView: Updated site ${site.id}, total sites: ${newData.length}`);
      return newData;
    });
  }, []);

  // Initial data load
  useEffect(() => {
    // console.log("🔄 MapView: Loading initial sites data");
    sitesMutation.mutate();
  }, []);

  // Effect for SignalR event handling
  useEffect(() => {
    const connection = store.commonStore?.connection;
    
    if (!connection) {
      // console.log("⚠️ MapView: No SignalR connection available");
      eventHandlerRegistered.current = false;
      return;
    }

    // Check connection state
    if (connection.state !== "Connected") {
      // console.log("⚠️ MapView: SignalR connection is not in Connected state:", connection.state);
      return;
    }

    // اگر event handler قبلاً register شده، دوباره register نکنید
    if (eventHandlerRegistered.current) {
      // console.log("ℹ️ MapView: Event handler already registered");
      return;
    }

    // console.log("🔗 MapView: Registering Map event handler");
    
    try {
      connection.on("Map", handleMapUpdate);
      eventHandlerRegistered.current = true;
      // console.log("✅ MapView: Map event handler registered successfully");
    } catch (error) {
      console.error("❌ MapView: Error registering event handler:", error);
    }

    // Cleanup function
    return () => {
      if (connection && eventHandlerRegistered.current) {
        // console.log("🧹 MapView: Cleaning up Map event handler");
        try {
          connection.off("Map", handleMapUpdate);
          eventHandlerRegistered.current = false;
          // console.log("✅ MapView: Event handler cleaned up successfully");
        } catch (error) {
          console.error("❌ MapView: Error during cleanup:", error);
        }
      }
    };
  }, [store.commonStore?.connection, handleMapUpdate]);

  // Monitor connection reconnection
  useEffect(() => {
    const connection = store.commonStore?.connection;
    if (connection) {
      const handleReconnected = () => {
        // console.log("🔄 MapView: Connection reconnected, resetting event handler");
        eventHandlerRegistered.current = false;
      };

      connection.onreconnected(handleReconnected);

      return () => {
        if (connection.onreconnected) {
          connection.onreconnected(null);
        }
      };
    }
  }, [store.commonStore?.connection]);

  // Generate markers with error handling
  const markers = sites?.map((site) => {
    try {
      return {
        id: site.id,
        lat: site.latitude,
        lon: site.longitude,
        color: identifyAlarmType(site.siteAlarmStatus),
        site: site.siteId,
        isUp: site.isUp,
      };
    } catch (error) {
      console.error("❌ MapView: Error processing site marker:", site, error);
      return null;
    }
  }).filter(Boolean); // Remove null markers

  return (
    <div>
      <DashboardReports />
      <div className="flex gap-5 items-center border-gray-400 border-2 rounded-2xl">
        <div className="rounded-7 overflow-hidden w-full">
          <MapComponent
            setSelected={setSelectedSiteId}
            markers={markers}
          />
        </div>
        {selectedSiteId && (
          <div className={Styles["site-details"]}>
            <MapDetails setSelectedSite={setSelectedSiteId} id={selectedSiteId} />
          </div>
        )}
      </div>
    </div>
  );
});