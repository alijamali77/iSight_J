import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const DEFAULT_CENTER = [32, 53.98975213524793];
const DEFAULT_ZOOM = 5.7;
const ZOOM_ON_CHANGE = 8;
const MARKER_SIZE = [24, 24];
const MARKER_ANCHOR = [12, 24];
const POPUP_ANCHOR = [0, -24];
const CLICK_RADIUS = 20;
const BORDER_WIDTH = "1px";
const BORDER_COLOR = "black";
const CLUSTER_ZOOM_THRESHOLD = 7;
const CLUSTER_RADIUS = 40;
const CLUSTER_OPACITY = 0.6;

const COLORS = {
  green: "rgba(4, 248, 65, 0.5)", // #77c28a
  blue: "rgba(0, 123, 255, 0.72)",    // #007AFF
  orange: "rgba(255, 149, 0, 0.7)",   // #FF9500
  red: "rgba(253, 17, 4, 0.57)",      // #FF3B30
  gray: "rgba(204, 204, 204, 0.72)",   // #ccc
};
// Custom circle marker icon
const createMarkerIcon = (color = COLORS.green, text = "") => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="position: relative; text-align: center;">
        <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${color}; border: ${BORDER_WIDTH} solid ${BORDER_COLOR};"></div>
        <div style="position: absolute; top: -25px; left: 50%; transform: translateX(-50%); color: transparent; font: 15px Arial, sans-serif; -webkit-text-stroke: 2px transparent; white-space: nowrap;">
          ${text}
        </div>
      </div>
    `,
    iconSize: MARKER_SIZE,
    iconAnchor: MARKER_ANCHOR,
    popupAnchor: POPUP_ANCHOR,
  });
};
const getClusterColor = (cluster) => {
  let hasRed = false;
  let hasOrange = false;
  let hasBlue = false;
  let hasGray = false;
  let hasGreen = false;

  for (const marker of cluster) {
    const markerColor = marker.isUp === false
      ? "gray"
      : marker.color || "green";

    if (markerColor === "red") hasRed = true;
    else if (markerColor === "orange") hasOrange = true;
    else if (markerColor === "blue") hasBlue = true;
    else if (markerColor === "gray") hasGray = true;
    else if (markerColor === "green") hasGreen = true;
  }

  if (hasRed) return COLORS.red;
  if (hasOrange) return COLORS.orange;
  if (hasBlue) return COLORS.blue;
  if (hasGray) return COLORS.gray;   // ⬅️ gray جلوتر از green اومد
  if (hasGreen) return COLORS.green;

  return COLORS.green; // پیش‌فرض
};


// const getClusterColor = (cluster) => {
//   // بررسی وجود هر رنگ در کلاستر
//   let hasRed = false;
//   let hasOrange = false;
//   let hasBlue = false;
//   let hasGreen = false;
//   let allGray = true;

//   for (const marker of cluster) {
//     const markerColor = marker.isUp === false
//       ? "gray"
//       : marker.color || "green";

//     if (markerColor !== "gray") {
//       allGray = false; // به محض اینکه یکی غیر خاکستری بود، false میشه
//     }

//     if (markerColor === "red") hasRed = true;
//     else if (markerColor === "orange") hasOrange = true;
//     else if (markerColor === "blue") hasBlue = true;
//     else if (markerColor === "green") hasGreen = true;
//   }

//   if (hasRed) return COLORS.red;
//   if (hasOrange) return COLORS.orange;
//   if (hasBlue) return COLORS.blue;
//   if (hasGreen) return COLORS.green;
//   if (allGray) return COLORS.gray;

//   return COLORS.green; // پیش‌فرض
// };


// const getClusterColor = (cluster) => {
//   const colorPriority = {
//     red: 1,
//     orange: 2,
//     blue: 3,
//     green: 4,
//     gray:5
//   };

//   let highestPriority = colorPriority.green || 4;
//   let selectedColor = COLORS.green;

//   for (const marker of cluster) {
//     const markerColor = marker.color
//       ? COLORS[marker.color] || COLORS.green
//       : COLORS.green;
//     const priority = colorPriority[marker.color] || 4;
//     if (priority < highestPriority) {
//       highestPriority = priority;
//       selectedColor = markerColor;
//     }
//   }

//   return selectedColor;
// };

// Cluster marker icon
const createClusterIcon = (count, cluster) => {
  const clusterColor = getClusterColor(cluster);
  return L.divIcon({
    className: "cluster-marker",
    html: `
      <div style="position: relative; text-align: center;">
        <div style="width: 50px; height: 50px; border-radius: 50%; background-color: ${clusterColor}; opacity: ${CLUSTER_OPACITY}; border: ${BORDER_WIDTH} solid ${BORDER_COLOR}; display: flex; align-items: center; justify-content: center; color: white; font: bold 14px Arial, sans-serif;">
          ${count}
        </div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

// Update marker icon on hover
const updateMarkerIcon = (layer, isHover) => {
  const divIcon = layer.getIcon();
  const html = divIcon.options.html.replace(
    isHover
      ? "color: transparent; -webkit-text-stroke: 2px transparent;"
      : "color: black; -webkit-text-stroke: 2px white;",
    isHover
      ? "color: black; -webkit-text-stroke: 2px white;"
      : "color: transparent; -webkit-text-stroke: 2px transparent;"
  );
  layer.setIcon(L.divIcon({ ...divIcon.options, html }));
};

// Clustering algorithm based on pixel proximity
const clusterMarkers = (markers, map, zoom) => {
  if (zoom > CLUSTER_ZOOM_THRESHOLD)
    return markers.map((m) => ({ ...m, isClustered: false }));

  const clusters = [];
  const unclustered = [...markers];
  while (unclustered.length > 0) {
    const marker = unclustered.shift();
    const markerPos = map.latLngToContainerPoint([marker.lat, marker.lon]);
    const cluster = [marker];
    const toRemove = [];

    for (let i = 0; i < unclustered.length; i++) {
      const other = unclustered[i];
      const otherPos = map.latLngToContainerPoint([other.lat, other.lon]);
      if (markerPos.distanceTo(otherPos) < CLUSTER_RADIUS) {
        cluster.push(other);
        toRemove.push(i);
      }
    }

    toRemove.reverse().forEach((i) => unclustered.splice(i, 1));

    if (cluster.length > 1) {
      const avgLat =
        cluster.reduce((sum, m) => sum + m.lat, 0) / cluster.length;
      const avgLon =
        cluster.reduce((sum, m) => sum + m.lon, 0) / cluster.length;
      clusters.push({
        id: `cluster-${avgLat}-${avgLon}`,
        lat: avgLat,
        lon: avgLon,
        count: cluster.length,
        isClustered: true,
        children: cluster,
      });
    } else {
      clusters.push({ ...marker, isClustered: false });
    }
  }
  return clusters;
};

const MapComponent = ({ data, setData, markers, setSelected, zoomChanger }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markerRef = useRef(null);
  const markerLayerGroup = useRef(null);
  const helpLegendRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    // Initialize map only once
    if (!mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView(
        DEFAULT_CENTER,
        DEFAULT_ZOOM
      );

      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {}
      ).addTo(mapInstance.current);
      markerLayerGroup.current = L.layerGroup().addTo(mapInstance.current);
    }

    const currentMap = mapInstance.current;

    if (location.pathname === "/admin/map") {
      if (!helpLegendRef.current) {
        const HelpLegend = L.Control.extend({
          onAdd: function () {
            const div = L.DomUtil.create(
              "div",
              "bg-white p-4 rounded-lg shadow-lg border border-gray-300"
            );
            div.innerHTML = `
              <div class="flex flex-col gap-2">
                <h3 class="text-lg font-bold text-gray-800">Legend Helper</h3>
                <div class="flex items-center gap-2">
                  <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${COLORS.red};"></div>
                  <span class="text-gray-700">Unauthorized Access</span>
                </div>
                <div class="flex items-center gap-2">
                  <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${COLORS.orange};"></div>
                  <span class="text-gray-700">Repair-Alarm</span>
                </div>
                <div class="flex items-center gap-2">
                  <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${COLORS.blue};"></div>
                  <span class="text-gray-700">Repair</span>
                </div>
                <div class="flex items-center gap-2">
                  <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${COLORS.green};"></div>
                  <span class="text-gray-700">Safe</span>
                </div>
                <div class="flex items-center gap-2">
                  <div style="width: 20px; height: 20px; border-radius: 50%; background-color: ${COLORS.gray};"></div>
                  <span class="text-gray-700">Disable</span>
                </div>
              </div>
            `;
            return div;
          },
        });
        helpLegendRef.current = new HelpLegend({ position: "bottomleft" });
        helpLegendRef.current.addTo(currentMap);
      }
    } else {
      if (helpLegendRef.current) {
        helpLegendRef.current.remove();
        helpLegendRef.current = null;
      }
    }

    // Update map view
    if (
      zoomChanger &&
      data &&
      typeof data.lat === "number" &&
      typeof data.lng === "number"
    ) {
      currentMap.setView([data.lat, data.lng], ZOOM_ON_CHANGE);
    }

    // Update single marker
    if (data && typeof data.lat === "number" && typeof data.lng === "number") {
      if (!markerRef.current) {
        markerRef.current = L.marker([data.lat, data.lng], {
          icon: createMarkerIcon("black", ""),
        }).addTo(currentMap);
      } else {
        markerRef.current.setLatLng([data.lat, data.lng]);
      }
    }

    // Multiple markers with clustering
//     const updateMarkers = () => {
//       markerLayerGroup.current.clearLayers();
//       if (!markers) return;

//       const zoom = currentMap.getZoom();
//       const clusteredData = clusterMarkers(markers, currentMap, zoom);

//       clusteredData.forEach((item) => {
//         if (item.isClustered) {
//           const marker = L.marker([item.lat, item.lon], {
//             icon: createClusterIcon(item.count, item.children),
//           }).addTo(markerLayerGroup.current);
//           marker.feature = { properties: { id: item.id, isCluster: true } };
//         } else {
//     const marker = L.marker([item.lat, item.lon], {
//   icon: createMarkerIcon(
//     item.isUp === false
//       ? COLORS.gray
//       : item.color
//       ? COLORS[item.color]
//       : COLORS.green,
//     item.site
//   ),
// }).addTo(markerLayerGroup.current);

// marker.feature = { properties: { id: item.id, isCluster: false } };

//         }
//       });
//     };
const updateMarkers = () => {
  markerLayerGroup.current.clearLayers();
  if (!markers) return;

  const zoom = currentMap.getZoom();
  const clusteredData = clusterMarkers(markers, currentMap, zoom);

  clusteredData.forEach((item) => {
    if (item.isClustered) {
      // 🔴 مارکرهای کلاستر شده
      const marker = L.marker([item.lat, item.lon], {
        icon: createClusterIcon(item.count, item.children),
      }).addTo(markerLayerGroup.current);

      marker.feature = { properties: { id: item.id, isCluster: true } };
    } else {
      // 🟢 مارکرهای تکی
      const marker = L.marker([item.lat, item.lon], {
        icon: createMarkerIcon(
          item.isUp === false
            ? COLORS.gray
            : item.color
            ? COLORS[item.color]
            : COLORS.green,
          item.site
        ),
      }).addTo(markerLayerGroup.current);

      marker.feature = { properties: { id: item.id, isCluster: false } };

      // ✨ اضافه کردن tooltip مشخصات سایت
      const tooltipHtml = `
        <div style="
          background:#fff;
          color:#333;
          padding:6px 10px;
          border-radius:6px;
          box-shadow:0 2px 6px rgba(0,0,0,0.2);
          font-size:12px;
          line-height:1.4;
          min-width:140px
        ">
          <div><strong>${item.site ?? "-"}</strong></div>
      
        </div>
      `;
      marker.bindTooltip(tooltipHtml, {
        permanent: false,
        direction: "top",
        offset: [0, -20],
        className: "custom-tooltip",
      });

      // ✅ کلیک همچنان کار می‌کند
      marker.on("click", () => {
        if (setSelected) {
          setSelected(item.id);
          // console.log("Marker clicked:", item.id);
        }
      });
    }
  });
};

    updateMarkers();

    // Handle map click for single or multiple markers
    const handleClick = (event) => {
      if (markers) {
        let clickedMarkerId = null;
        let isClusterMarker = false;

        markerLayerGroup.current.eachLayer((layer) => {
          const latlng = layer.getLatLng();
          const pixel = currentMap.latLngToContainerPoint(latlng);
          const clickPixel = event.containerPoint;
          if (pixel.distanceTo(clickPixel) < CLICK_RADIUS) {
            clickedMarkerId = layer.feature?.properties?.id;
            isClusterMarker = layer.feature?.properties?.isCluster;
          }
        });

        // اگر marker کلاستر شده باشد، کلیک را نادیده بگیر
        if (clickedMarkerId && !isClusterMarker && setSelected) {
          setSelected(clickedMarkerId);
          // console.log("Marker clicked:", clickedMarkerId);
        }
      } else if (setData) {
        const { lat, lng } = event.latlng;
        setData({ lat, lng });
        if (markerRef.current) {
          markerRef.current.setLatLng([lat, lng]);
        }
      }
    };

    // Hover effects for multiple markers
    const handleMouseOver = (event) => {
      const layer = event.layer;
      if (
        layer instanceof L.Marker &&
        layer !== markerRef.current &&
        !layer.feature?.properties?.isCluster
      ) {
        updateMarkerIcon(layer, true);
      }
    };

    const handleMouseOut = (event) => {
      const layer = event.layer;
      if (
        layer instanceof L.Marker &&
        layer !== markerRef.current &&
        !layer.feature?.properties?.isCluster
      ) {
        updateMarkerIcon(layer, false);
      }
    };

    currentMap.on("click", handleClick);
    currentMap.on("mouseover", handleMouseOver);
    currentMap.on("mouseout", handleMouseOut);
    currentMap.on("zoomend", updateMarkers);

    return () => {
      currentMap.off("click", handleClick);
      currentMap.off("mouseover", handleMouseOver);
      currentMap.off("mouseout", handleMouseOut);
      currentMap.on("zoomend", updateMarkers);
      if (helpLegendRef.current) {
        helpLegendRef.current.remove();
        helpLegendRef.current = null;
      }
    };
  }, [data, setData, markers, setSelected, zoomChanger, location.pathname]);

  return <div ref={mapRef} className="w-full h-[calc(100vh-100px)] z-index-8" />;
};

export default MapComponent;
