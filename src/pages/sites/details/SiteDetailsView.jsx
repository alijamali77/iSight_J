import { useMutation } from "@tanstack/react-query";
import cloneDeep from "lodash.clonedeep";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import {
    copyToClipboard,
    sortByPropertyNested,
} from "../../../app/utilities/commonUtility";
import { getDate, getTime } from "../../../app/utilities/datetimeUtility";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import VideoPlayer from "../../../components/utility/VideoPlayer";
import SiteAlarm from "./SiteAlarm";
import SiteOutput from "./SiteOutput";
import Styles from "./siteDetaila.module.css";
import SiteDetailsReportTempChart from "./report/SiteDetailsReportTempChart";
import SiteDetailsReportTables from "./report/SiteDetailsReportTables";
import { Divider } from "antd";
import StorageUsage from "./report/StorageUsage";

export default observer(function SiteDetailsView() {
    const { id } = useParams();
    const [site, setSite] = useState(null);
    
    // استفاده از useRef برای نگهداری آخرین مقدار id
    const currentIdRef = useRef(id);
    const handlersRegisteredRef = useRef(false);

    // بروزرسانی ref هنگام تغییر id
    useEffect(() => {
        currentIdRef.current = id;
    }, [id]);

    const siteDetailsMutation = useMutation({
        mutationFn: (siteId) => agent.isite.getSiteById(siteId),
        onSuccess: (response) => {
            setSite(response.body.site);
        },
    });

    // تعریف handlers خارج از useEffect با استفاده از useCallback
    const handleSiteDetailInfo = useCallback((notification) => {
        // console.log("📡 SiteDetailInfo received:", notification);
        
        // بررسی اینکه notification برای site فعلی است یا نه
        if (notification.siteId != currentIdRef.current) {
            // console.log(`🚫 Ignoring notification for site
            // ${notification.siteId}, current site is ${currentIdRef.current}`);
            return;
        }

        setSite((prevData) => {
            if (!prevData) {
                // console.log("⚠️ No previous site data, using notification data");
                return notification;
            }
            
            // console.log("🔄 Updating site info data");
            const newData = { ...prevData };
            newData.cameraStatus = notification.cameraStatus;
            newData.chargerFailoverStatus = notification.chargerFailoverStatus;
            newData.powerSupplyStatus = notification.powerSupplyStatus;
            newData.deviceTemp = notification.deviceTemp;
            newData.updateAt = notification.updateAt;
            newData.isUp = notification.isUp;
            newData.masterKey = notification.masterKey;
            return newData;
        });
    }, []); // dependencies خالی چون از ref استفاده می‌کنیم

    const handleSiteDetailDeviceIO = useCallback((notification) => {
        // console.log("🔌 SiteDetailDeviceIO received:", notification);
        
        // بررسی اینکه notification برای site فعلی است یا نه
        if (notification.siteId != currentIdRef.current) {
            // console.log(`🚫 Ignoring DeviceIO notification for
            //      site ${notification.siteId}, current site is ${currentIdRef.current}`);
            return;
        }

        setSite((prevData) => {
            if (!prevData) {
                // console.log("⚠️ No previous site data for DeviceIO, creating new structure");
                return { deviceIOs: [notification] };
            }
            
            // console.log("🔄 Updating device IO data");
            const newData = cloneDeep(prevData);
            if (!newData.deviceIOs) {
                newData.deviceIOs = [];
            }
            
            // حذف deviceIO قبلی با همان port و اضافه کردن جدید
            newData.deviceIOs = [
                ...newData.deviceIOs.filter((b) => b.port !== notification.port),
                notification,
            ];
            return newData;
        });
    }, []); // dependencies خالی چون از ref استفاده می‌کنیم

    // تابع ثبت event handlers
    const registerEventHandlers = useCallback((connection) => {
        if (!connection || handlersRegisteredRef.current) {
            // console.log("⚠️ Connection not available or handlers already registered");
            return;
        }

        // console.log("🔗 Registering SiteDetails SignalR event handlers...");
        
        // حذف handlers قبلی برای اطمینان
        connection.off("SiteDetailInfo");
        connection.off("SiteDetailDeviceIO");
        
        // ثبت handlers جدید
        connection.on("SiteDetailInfo", handleSiteDetailInfo);
        connection.on("SiteDetailDeviceIO", handleSiteDetailDeviceIO);
        
        handlersRegisteredRef.current = true;
        // console.log("✅ SiteDetails SignalR event handlers registered successfully");
    }, [handleSiteDetailInfo, handleSiteDetailDeviceIO]);

    // تابع حذف event handlers
    const unregisterEventHandlers = useCallback((connection) => {
        if (!connection || !handlersRegisteredRef.current) {
            // console.log("⚠️ Connection not available or handlers not registered");
            return;
        }

        // console.log("🧹 Unregistering SiteDetails SignalR event handlers...");
        connection.off("SiteDetailInfo", handleSiteDetailInfo);
        connection.off("SiteDetailDeviceIO", handleSiteDetailDeviceIO);
        
        handlersRegisteredRef.current = false;
        // console.log("✅ SiteDetails SignalR event handlers unregistered successfully");
    }, [handleSiteDetailInfo, handleSiteDetailDeviceIO]);

    // مدیریت connection و event handlers
    useEffect(() => {
        const connection = store.commonStore?.connection;
        
        if (connection) {
            // console.log(`📡 Connection available for site ${id}, registering handlers`);
            registerEventHandlers(connection);
        } else {
            // console.log("⚠️ No SignalR connection available");
            handlersRegisteredRef.current = false;
        }

        // cleanup function
        return () => {
            if (connection) {
                // console.log(`🧹 Cleaning up handlers for site ${id}`);
                unregisterEventHandlers(connection);
            }
        };
    }, [id, store.commonStore?.connection, registerEventHandlers, unregisterEventHandlers]);

    // بارگذاری اطلاعات site هنگام تغییر id
    useEffect(() => {
        // console.log(`🔄 Loading site data for ID: ${id}`);
        setSite(null); // پاک کردن داده‌های قبلی
        siteDetailsMutation.mutate(id);
    }, [id]);

    // مانیتورینگ تغییرات connection برای re-registration
    useEffect(() => {
        const connection = store.commonStore?.connection;
        
        if (connection && !handlersRegisteredRef.current) {
            // console.log("🔄 Connection restored, re-registering handlers");
            registerEventHandlers(connection);
        } else if (!connection && handlersRegisteredRef.current) {
            // console.log("⚠️ Connection lost, marking handlers as unregistered");
            handlersRegisteredRef.current = false;
        }
    }, [store.commonStore?.connection, registerEventHandlers]);


    return (
        <div>
            <DashboardReports />
            <div className="flex-wrap flex gap-2 mt-5">
                <SiteAlarm
                    data={sortByPropertyNested(
                        site?.deviceIOs?.filter((b) => b.port.startsWith("DI")),
                        "id"
                    )}
                    isUp={site?.isUp}
                />
                {/*-----------------------------------------------------*/}
                <SiteOutput
                    data={sortByPropertyNested(
                        site?.deviceIOs?.filter((b) => b.port.startsWith("DO")),
                        "id"
                    )}
                    isUp={site?.isUp}
                />

                {/*-----------------------------------------------------*/}

                <div
                    className={formatedClasses(
                        Styles,
                        "componnet-img flex gap-7 my-2 w-full rounded-5 p-5"
                    )}
                >
                    <div className={formatedClasses(Styles, " imgFram ")}>
                        <VideoPlayer
                            siteName={site?.siteId}
                            token={store.accountStore.token}
                        />
                    </div>
                    <div
                        className={formatedClasses(
                            Styles,
                            " jeneral flex flex-column gap-3 gap-5 pb-6 px-2"
                        )}
                    >
                        <div className="flex justify-between items-center">
                            <div className={"flex flex-col gap-1"}>
                                <div className="flex flex-row gap-2 items-center ">
                                    <span className="w-7 h-7 text-base rounded-full bg-light-gray text-xs flex justify-center items-center pt-1">
                                        {site?.priority}
                                    </span>
                                    <span className="w-7 h-7 text-base rounded-full bg-light-gray text-xs flex justify-center items-center pt-1">
                                        {site?.region}
                                    </span>
                                    <p className="font-bold text-lg">{site?.siteId}</p>
                                    <div className="flex items-center gap-2">
                                        <div className={`${site?.isUp ? "text-green-500" : "text-red-500"} text-xs font-bold`}>
                                            {site?.isUp ? "Active" : "Deactive"}
                                        </div>
                                        <div className="relative flex items-center mb-1">
                                            <span className={`w-2 h-2 rounded-full ${site?.isUp ? "bg-green-500" : "bg-red-500"}`}></span>
                                            <span className={`absolute w-2 h-2 rounded-full ${site?.isUp ? "bg-green-500" : "bg-red-500"} animate-ping`}></span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <span className="color-4 text-xs">
                                        <span className={"font-bold"}>last update time:</span>{" "}
                                        {getTime(site?.updateAt)} {getDate(site?.updateAt)}
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-1 items-center flex-column">
                                <p className="text-xs flex justify-center items-center gap-1">
                                    <div
                                        onClick={() => copyToClipboard(site?.masterKey)}
                                        className="flex flex-col md:flex-row items-center pointer select-none border rounded-5 gap-3 p-2"
                                    >
                                        <span className={"inline whitespace-nowrap"}>Master Code : </span>
                                        <div className={"flex flex-row items-center gap-2"}>
                                        <span>{site?.masterKey}</span>
                                        <svg className="w-5 h-5 mb-1">
                                            <use href="#icon-colord-copy"></use>
                                        </svg>
                                        </div>
                                    </div>
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <div>
                                <p className="color-B text-xs">Device Serial Number</p>
                            </div>
                            <div className="flex-1 mx-2">
                                <Divider type="horizontal" dashed style={{ borderColor: '#000' }} />
                            </div>
                            <div>
                                <p className="color-4 text-xs">{site?.deviceSN}</p>
                            </div>
                        </div>

                        <div className="flex-wrap flex gap-7 justify-between my-4">
                            <div className="flex-column flex justify-center items-center gap-1">
                                <p
                                    className={`${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.deviceTemp < 31
                                                ? "text-green"
                                                : site?.deviceTemp < 41
                                                    ? "text-yellow"
                                                    : "text-red"
                                    } leading-5 text-xs flex items-center gap-1`}
                                >
                                    <svg
                                        fill={
                                            !site?.isUp
                                                ? "gray"
                                                : site?.deviceTemp < 31
                                                    ? "#34C759"
                                                    : site?.deviceTemp < 41
                                                        ? "#FFCC00"
                                                        : "red"
                                        }
                                        height="20px"
                                        width="20px"
                                        version="1.1"
                                        id="Layer_1"
                                        viewBox="0 0 512.001 512.001"
                                    >
                                        <g>
                                            <g>
                                                <path
                                                    d="M281.12,353.354V42.221C281.12,18.941,262.18,0,238.899,0c-23.282,0-42.221,18.941-42.221,42.221v311.133    c-26.391,15.093-42.646,42.761-42.756,73.36c-0.078,21.959,8.481,42.96,24.097,59.132c15.624,16.179,36.315,25.453,58.26,26.115    c0.886,0.026,1.767,0.04,2.649,0.04c22.227-0.001,43.14-8.461,59.142-23.987c16.642-16.149,25.806-37.809,25.806-60.992    C323.875,396.291,307.619,368.505,281.12,353.354z M286.905,476.506c-13.496,13.095-31.316,20.003-50.142,19.427    c-17.741-0.534-34.507-8.072-47.21-21.226c-12.701-13.152-19.661-30.176-19.597-47.937c0.093-26.181,14.773-49.723,38.31-61.438    c2.724-1.355,4.444-4.136,4.444-7.177V42.221c0-14.44,11.748-26.188,26.188-26.188c14.44,0,26.188,11.748,26.188,26.188v315.935    c0,3.042,1.721,5.821,4.444,7.177c23.632,11.762,38.311,35.4,38.311,61.689C307.842,445.831,300.407,463.405,286.905,476.506z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M246.915,376.889V93.528c0-4.427-3.589-8.017-8.017-8.017c-4.427,0-8.017,3.589-8.017,8.017v283.361    c-24.2,3.855-42.756,24.866-42.756,50.133c0,27.995,22.777,50.772,50.772,50.772c27.995,0,50.772-22.777,50.772-50.772    C289.671,401.755,271.115,380.744,246.915,376.889z M238.899,461.761c-19.155,0-34.739-15.584-34.739-34.739    c0-19.155,15.584-34.739,34.739-34.739s34.739,15.584,34.739,34.739C273.638,446.177,258.054,461.761,238.899,461.761z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M350.063,256.534h-42.756c-4.427,0-8.017,3.589-8.017,8.017s3.589,8.017,8.017,8.017h42.756    c4.427,0,8.017-3.589,8.017-8.017S354.492,256.534,350.063,256.534z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M332.961,213.778h-25.653c-4.427,0-8.017,3.589-8.017,8.017c0,4.427,3.589,8.017,8.017,8.017h25.653    c4.427,0,8.017-3.589,8.017-8.017C340.978,217.368,337.388,213.778,332.961,213.778z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M350.063,171.023h-42.756c-4.427,0-8.017,3.589-8.017,8.017c0,4.427,3.589,8.017,8.017,8.017h42.756    c4.427,0,8.017-3.589,8.017-8.017C358.08,174.612,354.492,171.023,350.063,171.023z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M332.961,128.267h-25.653c-4.427,0-8.017,3.589-8.017,8.017c0,4.427,3.589,8.017,8.017,8.017h25.653    c4.427,0,8.017-3.589,8.017-8.017C340.978,131.856,337.388,128.267,332.961,128.267z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M350.063,85.511h-42.756c-4.427,0-8.017,3.589-8.017,8.017c0,4.427,3.589,8.017,8.017,8.017h42.756    c4.427,0,8.017-3.589,8.017-8.017C358.08,89.101,354.491,85.511,350.063,85.511z"/>
                                            </g>
                                        </g>
                                    </svg>
                                    <span>Device Temp</span>
                                </p>
                                <p
                                    className={`leading-5 text-mini font-semibold ${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.deviceTemp < 31
                                                ? "text-green"
                                                : site?.deviceTemp < 41
                                                    ? "text-yellow"
                                                    : "text-red"
                                    }`}
                                >
                                    {site?.deviceTemp}
                                </p>
                            </div>
                            <div className="flex-column flex justify-center items-center gap-1">
                                <p
                                    className={`${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.chargerFailoverStatus
                                                ? "text-red"
                                                : "text-green"
                                    } text-xs leading-5 flex items-center gap-1`}
                                >
                                    <svg
                                        fill={
                                            !site?.isUp
                                                ? "gray"
                                                : site?.chargerFailoverStatus
                                                    ? "red"
                                                    : "#34C759"
                                        }
                                        version="1.1"
                                        id="Layer_1"
                                        viewBox="0 0 512 512"
                                        height="20px"
                                        width="20px"
                                    >
                                        <g>
                                            <g>
                                                <path
                                                    d="M512,73.519V42.237h-53.16V0.527h-72.941h-31.282H189.765v271.159h82.425v167.972c0,22.35-18.183,40.533-40.533,40.533    H115.424c-16.494,0-29.914-13.419-29.914-29.914V294.486h55.61V187.111h-15.204v-63.392H15.204v63.392H0v107.376h54.227v155.79    c0,33.744,27.452,61.197,61.197,61.197h116.234c39.599,0,71.815-32.217,71.815-71.815V271.686h82.425v-91.807h72.941v-41.71H512    v-31.282h-53.16V73.519H512z M46.487,155.001h48.146v32.109H46.487V155.001z M31.282,263.204v-0.001v-44.81h78.553v44.811H31.282z     M354.616,179.879v60.524H221.047V31.809h133.569V179.879z M427.557,148.597h-41.659V31.809h41.659V148.597z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <rect
                                                    x="51.923"
                                                    y="163.284"
                                                    width="15.347"
                                                    height="13.243"
                                                />
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <rect
                                                    x="73.846"
                                                    y="163.284"
                                                    width="15.347"
                                                    height="13.243"
                                                />
                                            </g>
                                        </g>
                                    </svg>
                                    <span>Charger Status</span>
                                </p>
                                <p
                                    className={`leading-5 text-mini font-semibold ${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.chargerFailoverStatus
                                                ? "text-red"
                                                : "text-green"
                                    }`}
                                >
                                    {site?.chargerFailoverStatus ? "Not Available" : "Available"}
                                </p>
                            </div>
                            <div className="flex-column flex justify-center items-center gap-1">
                                <p
                                    className={`${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.powerSupplyStatus
                                                ? "text-red"
                                                : "text-green"
                                    } text-xs leading-5 flex items-center gap-1`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20px"
                                        height="20px"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <path
                                            d="M7.5 10V14M11.5 10V14M21 13V11M6.2 18H16.8C17.9201 18 18.4802 18 18.908 17.782C19.2843 17.5903 19.5903 17.2843 19.782 16.908C20 16.4802 20 15.9201 20 14.8V9.2C20 8.0799 20 7.51984 19.782 7.09202C19.5903 6.71569 19.2843 6.40973 18.908 6.21799C18.4802 6 17.9201 6 16.8 6H6.2C5.0799 6 4.51984 6 4.09202 6.21799C3.71569 6.40973 3.40973 6.71569 3.21799 7.09202C3 7.51984 3 8.07989 3 9.2V14.8C3 15.9201 3 16.4802 3.21799 16.908C3.40973 17.2843 3.71569 17.5903 4.09202 17.782C4.51984 18 5.07989 18 6.2 18Z"
                                            stroke={
                                                !site?.isUp
                                                    ? "gray"
                                                    : site?.powerSupplyStatus
                                                        ? "red"
                                                        : "#34C759"
                                            }
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    <span>Power Supply Status</span>
                                </p>
                                <p
                                    className={`${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.powerSupplyStatus
                                                ? "text-red"
                                                : "text-green"
                                    } leading-5 text-mini font-semibold`}
                                >
                                    {site?.powerSupplyStatus ? "Internal Battry" : "DC plugin"}
                                </p>
                            </div>
                            <div className="flex-column flex justify-center items-center gap-1">
                                <p
                                    className={`${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.cameraStatus
                                                ? "text-green"
                                                : "text-red"
                                    } text-xs leading-5 flex gap-1 items-center`}
                                >
                                    <svg
                                        fill={
                                            !site?.isUp
                                                ? "gray"
                                                : site?.cameraStatus
                                                    ? "#34C759"
                                                    : "red"
                                        }
                                        height="20px"
                                        width="20px"
                                        version="1.1"
                                        viewBox="0 0 511.999 511.999"
                                    >
                                        <g>
                                            <g>
                                                <path
                                                    d="M511.181,239.932c-1.586-4.887-5.264-8.697-10.092-10.455L141.755,98.691c-6.305-2.294-13.127-1.997-19.208,0.839    c-6.081,2.836-10.693,7.87-12.988,14.174l-14.623,40.177c-3.123,8.584,1.318,18.11,9.903,21.234l0.501,0.183l-14.806,40.678    c-2.295,6.305-1.997,13.126,0.839,19.207c2.836,6.081,7.869,10.693,14.174,12.988l108.228,39.393v37.179    c-1.165,0.795-2.248,1.725-3.191,2.812c-0.764,0.882-1.423,1.835-1.977,2.839H50.237v-9.086c0-13.851-11.268-25.119-25.119-25.119    H8.017C3.589,296.19,0,299.78,0,304.207v102.612c0,4.427,3.589,8.017,8.017,8.017h17.102c13.851,0,25.119-11.268,25.119-25.119    v-9.086h162.588c3.395,10.007,12.936,17.102,23.8,17.102h21.641c12.42,0,23.11-9.271,24.866-21.567l5.059-35.413    c0.68-4.758-0.736-9.568-3.885-13.199c-0.944-1.088-2.026-2.017-3.191-2.812v-12.668L394.82,353.46    c2.804,1.021,5.709,1.529,8.607,1.529c3.618,0,7.224-0.792,10.6-2.367c6.081-2.836,10.693-7.869,12.988-14.174l3.107-8.537    l10.299,3.749c1.864,0.679,3.783,1.005,5.678,1.005c5.382,0,10.565-2.632,13.718-7.3l49.334-73.042    C512.027,250.063,512.766,244.818,511.181,239.932z M34.204,389.717c0,5.01-4.076,9.086-9.086,9.086h-9.085v-86.579h9.085    c5.01,0,9.086,4.076,9.086,9.086V389.717z M50.237,364.599v-18.171H207.51l2.595,18.171H50.237z M272.32,338.486l-5.059,35.413    c-0.635,4.448-4.502,7.801-8.995,7.801h-21.641c-4.493,0-8.359-3.353-8.995-7.801l-5.059-35.413    c-0.01-0.066-0.034-0.242,0.125-0.425s0.337-0.184,0.403-0.184h48.69c0.067,0,0.244,0,0.403,0.184    C272.352,338.244,272.328,338.42,272.32,338.486z M229.809,321.843V293.4l35.273,12.838v15.605H229.809z M495.865,245.346    l-49.334,73.042c-0.137,0.203-0.392,0.286-0.625,0.202l-49.972-18.189c-4.16-1.513-8.762,0.631-10.275,4.792    c-1.515,4.16,0.631,8.761,4.792,10.275l24.607,8.956l-3.107,8.537c-0.829,2.281-2.498,4.101-4.698,5.127    c-2.201,1.026-4.668,1.133-6.948,0.304L111.031,233.105c-2.28-0.829-4.101-2.498-5.126-4.698c-1.025-2.2-1.133-4.667-0.302-6.948    l14.806-40.678l60.441,21.999c7.251,2.639,13.845,6.585,19.599,11.73l49.012,43.825c7.281,6.511,15.626,11.504,24.802,14.845    l41.249,15.012c4.161,1.514,8.761-0.631,10.275-4.792c1.515-4.16-0.631-8.761-4.792-10.275l-41.249-15.012    c-7.251-2.639-13.845-6.586-19.599-11.73l-49.012-43.825c-7.281-6.509-15.626-11.503-24.802-14.844l-76.008-27.665    c-0.277-0.101-0.421-0.408-0.32-0.685l14.623-40.177c0.829-2.28,2.498-4.101,4.698-5.126c2.2-1.026,4.667-1.134,6.948-0.304    l359.334,130.786c0.073,0.027,0.245,0.089,0.326,0.338C496.011,245.13,495.909,245.282,495.865,245.346z"/>
                                            </g>
                                        </g>
                                        <g>
                                            <g>
                                                <path
                                                    d="M363.789,288.703l-10.987-3.999c-4.161-1.515-8.761,0.631-10.275,4.792c-1.515,4.16,0.631,8.76,4.792,10.275l10.987,3.999    c0.905,0.329,1.831,0.485,2.741,0.485c3.274,0,6.349-2.021,7.533-5.277C370.094,294.818,367.949,290.217,363.789,288.703z"/>
                                            </g>
                                        </g>
                                    </svg>
                                    <span>Camera Status</span>
                                </p>
                                <p
                                    className={`leading-5 text-mini font-semibold ${
                                        !site?.isUp
                                            ? "text-dark-gray"
                                            : site?.cameraStatus
                                                ? "text-green"
                                                : "text-red"
                                    }`}
                                >
                                    {site?.cameraStatus ? "Connected" : "Disconnected"}
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-column gap-4 pr-13">
                            <p className="font-semibold text-sm">General</p>
                            <div className="flex-wrap flex gap-7 justify-between">
                                <div className="flex-column flex">
                                    <p className="leading-5 color-B text-xs">BSC</p>
                                    <p className="leading-5 text-xs color-4 font-semibold">
                                        {site?.bsc}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="text-xs color-B leading-5">RNC</p>
                                    <p className="leading-5 text-xs color-4 font-semibold">
                                        {site?.rnc}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="color-B text-xs leading-5">GSM Vendor</p>
                                    <p className="leading-5 color-4 text-xs font-semibold">
                                        {site?.gsmVendor}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="color-B text-xs leading-5">Site Type</p>
                                    <p className="leading-5 color-4 text-xs font-semibold">
                                        {site?.siteType}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-column gap-5 pr-13">
                            <p className="font-semibold text-sm">Location</p>
                            <div className="flex-wrap flex gap-7 justify-between">
                                <div className="flex-column flex">
                                    <p className="leading-5 color-B text-xs">Province</p>
                                    <p className="leading-5 text-xs color-4 font-semibold">
                                        {site?.province}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="text-xs color-B leading-5">City</p>
                                    <p className="leading-5 text-xs color-4 font-semibold">
                                        {site?.city}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="color-B text-xs leading-5">Lat</p>
                                    <p className="leading-5 color-4 text-xs font-semibold">
                                        {site?.latitude}
                                    </p>
                                </div>
                                <div className="flex-column flex">
                                    <p className="color-B text-xs leading-5">Lng</p>
                                    <p className="leading-5 color-4 text-xs font-semibold">
                                        {site?.longitude}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={"bg-white w-full rounded-5"}>
                    {/*<div className={"font-bold text-[18px]"}>*/}
                    {/*    Device Storage Usage*/}
                    {/*</div>*/}
                    <StorageUsage />
                </div>
                <div className={"bg-white w-full rounded-5 p-5"}>
                    <div className={"font-bold text-[18px]"}>
                        Device Temperature History
                    </div>
                    <SiteDetailsReportTempChart />
                </div>
                <div className={"bg-white w-full rounded-5 p-5 my-4"}>
                    <div className={"font-bold text-[18px]"}>
                        Device Status History
                    </div>
                    <SiteDetailsReportTables />
                </div>
            </div>
        </div>
    );
});