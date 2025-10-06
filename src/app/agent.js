import axios from "axios";
import {toast} from "react-toastify";
import ValidateOtp from "../components/auth/verification/ValidateOtp.jsx";
import {store} from "./stores/store.js";
import {convertKeysToLowerCase} from "./utilities/commonUtility.js";

axios.defaults.baseURL = "";

const responseBody = (response) => {
    return response.data;
};

axios.interceptors.request.use((config) => {
    let otpToken = localStorage.getItem("otp") ? JSON.parse(localStorage.getItem("otp")) : null;
    config.headers = {
        ...config.headers,
        Authorization: `Bearer ${store.accountStore.token}`,
        otpToken: otpToken ?? "fuxk",
    };
    return config;
});
axios.interceptors.response.use(async (response) => {
        return response;
    },
    async (error) => {
        let {data, status} = error.response;
        data = convertKeysToLowerCase(data);
        switch (status) {
            case 400:
                if (typeof data.message === "string")
                {
                    toast.error(data.message);
                    if (data.message === "otp token is not valid") openOtpModal();
                    throw data;
                }
                if (data.errors)
                {
                    const modelStateErrors = Object.keys(data.errors).map((key) =>
                    {
                        if (typeof data.errors[key] === "string")
                        {
                            return data.errors[key];
                        }
                        return data.errors[key][0];
                    });
                    if (modelStateErrors.find((error) => "The otpToken field is required.".includes(error))) {openOtpModal();}
                    let text = "";
                    modelStateErrors.forEach((error) =>
                    {
                        text += `<p>${error}</p>`;
                    });
                    toast.error(text);
                    throw modelStateErrors.flat();
                }
                break;
            case 401:
                if (
                    data?.message === "Invalid OTP." ||
                    data?.Message === "Invalid OTP."
                ) {
                    let modalData = store.modalStore.data;
                    // console.log("invalid OTP");

                    if (modalData?.className && modalData?.action) {
                        store.modalStore.open(
                            <ValidateOtp
                                request={{ className: modalData?.className, action: modalData?.action }}
                            />
                        );
                    }
                } else {
                    if (window.location.pathname.includes("/change-password/force"))
                    {
                        window.location.href = "/change-password/force";
                    }
                    else
                    {
                        window.location.href = "/";
                    }
                }
                break;
            case 403: toast.error("403 error",data.message);
                break;
            case 404: toast.error("404 error",data.message);
                break;
            case 500: toast.error("500 error",data.message);
                break;
            default: break;
        }
        return Promise.reject(error);
    });

const openOtpModal = () => {
    let modalData = store.modalStore.dataFromStorage;
    if (modalData?.className && modalData?.action) {
        store.modalStore.open(
            <ValidateOtp
                request={{ className: modalData?.className, action: modalData?.action }}
            />,
            "",
            "",
            modalData
        );
        // console.log("Modal state after opening:", store.modalStore.isOpen);
    }
};
export const requests = {
    get: (url) => axios.get(url).then(responseBody),
    post: (url, body) => axios.post(url, body).then(responseBody),
    put: (url, body) => axios.put(url, body).then(responseBody),
    delete: (url) => axios.delete(url).then(responseBody),
};
const account = {
    login: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/login`, model),
    logout: () => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/logout`,
        {}),
    verification: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/code-verification`, model),
    users:
        {
            all: (isMobileUser) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/user/${
                isMobileUser ? "mobileusers" : "webusers"
            }`),
            allByGroupId: (groupId) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/user/get-users/${groupId}`),
            add: (model, isMobileUser) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/add-${
                isMobileUser ? "mobileuser" : "webuser"
            }`, model),
            update: (model, isMobileUser) => requests.put(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/edit-${
                isMobileUser ? "mobileuser" : "webuser"
            }`, model),
            delete: (userId, isMobileUser) => requests.delete(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/delete-${
                isMobileUser ? "mobileuser" : "webuser"
            }/${userId}`),
        },
    groups:
        {
            all: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/groups`),
            add: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/add-group`, model),
            update: (model) => requests.put(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/update-group`, model),
            remove: (id) => requests.delete(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/delete-group/${id}`),
        },
    otp:
        {
            generate: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/generate-otp`, model),
            validate: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/validate-otp`, model),
        },
    profile: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/user/mine`),
    forgetPassword: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/forget-password`, model),
    forgetPasswordValidation: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/forget-password-code-verification`,
        model),
    forgetPasswordSetPassword: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/forget-password-set-password`,
        model),
    setNewPassword: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/auth/api/v1/set-password-webuser`, model),
};
const isite = {
    dashboard: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/dashboard`),
    alarms:
        {
            dashboard: (region) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/notification/alarm-dashboard?${
                region ? "region=" + region : ""
            }`),
            active: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-active-alarms`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            exportActiveAlarms: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-active-alarms-export`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            withComment: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-with-comment-alarms`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            exportWithCommentAlarms: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-with-comment-alarms-export`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            withoutComment: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-without-comment-alarms`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            exportWithoutCommentAlarms: (province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
            {
                const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/get-without-comment-alarms-export`;
                const queryParams = [`province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
                    `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
                    `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
                    `toDate=${toDate || ""}`,
                ].filter(Boolean).join("&");
                return requests.get(`${baseUrl}?${queryParams}`);
            },
            close: (alarmId) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/close/${alarmId}`),
        },
    paginationSitesList: (pageNumber = 1, pageSize = 20, region = null, province, city, search = "") =>
    {
        const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/get-all-sites`;
        const queryParams = [`pageNumber=${encodeURIComponent(pageNumber)}`, `pageSize=${encodeURIComponent(pageSize)}`,
            `region=${encodeURIComponent(region ?? '')}`, `province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
            `search=${encodeURIComponent(search)}`,
        ].filter(Boolean).join("&");
        return requests.get(`${baseUrl}?${queryParams}`);
    },
    provinces: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/provinces`),
    cities: (province) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/cities/${province}`),
    allCities: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/all-cities`),
    notifications: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/notification/not-done`),
    reportNotification: (notificationType, province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
    {
        const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/notification/notification-report`;
        const queryParams = [`notificationType=${encodeURIComponent(notificationType)}`, `province=${encodeURIComponent(province)}`,
            `city=${encodeURIComponent(city)}`, `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
            `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
            `toDate=${toDate || ""}`,
        ].filter(Boolean).join("&");
        return requests.get(`${baseUrl}?${queryParams}`);
    },
    exportReportNotification: (notificationType, province, city, region, pageNumber, pageSize, search = "", fromDate = "", toDate = "") =>
    {
        const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/notification/notification-report-export`;
        const queryParams = [`notificationType=${encodeURIComponent(notificationType)}`, `province=${encodeURIComponent(province)}`,
            `city=${encodeURIComponent(city)}`, `region=${encodeURIComponent(region)}`, `pageSize=${encodeURIComponent(pageSize)}`,
            `pageNumber=${encodeURIComponent(pageNumber)}`, `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`,
            `toDate=${toDate || ""}`,
        ].filter(Boolean).join("&");
        return requests.get(`${baseUrl}?${queryParams}`);
    },
    getSiteById: (siteId) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/get-site/${siteId}`),
    addSite: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/add-site`, model),
    updateSite: (model) => requests.put(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/update-site`, model),
    deleteSite: (id) => requests.delete(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/delete-site/${id}`),
    addComment: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/alarm/add-comment`, model),
    updateSiteInputValue: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/deviceio/update-output-value`, model),
    deviceReport: (siteId, model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/device-report/${siteId}`, model),
    getAllSitesLocation: () => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/get-all-sites-location`),
    getSiteDeviceSpace: (siteId) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/site/get-site-device-space/${siteId}`),
};
const missions = {
    all: (filterType, pageNumber = 1, pageSize = 20, province = "", city = "", search = "", fromDate = "", toDate = "") =>
    {
        const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/all-missions`;
        const queryParams = [`filterType=${encodeURIComponent(filterType)}`, `pageNumber=${encodeURIComponent(pageNumber)}`,
            `pageSize=${encodeURIComponent(pageSize)}`, `province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
            `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`, `toDate=${toDate || ""}`,
        ].filter(Boolean).join("&");
        return requests.get(`${baseUrl}?${queryParams}`);
    },
    exportMissions: (filterType, pageNumber = 1, pageSize = 20, province = "", city = "", search = "", fromDate = "", toDate = "") =>
    {
        const baseUrl = `${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/all-missions-export`;
        const queryParams = [`filterType=${encodeURIComponent(filterType)}`, `pageNumber=${encodeURIComponent(pageNumber)}`,
            `pageSize=${encodeURIComponent(pageSize)}`, `province=${encodeURIComponent(province)}`, `city=${encodeURIComponent(city)}`,
            `search=${encodeURIComponent(search)}`, `fromDate=${fromDate || ""}`, `toDate=${toDate || ""}`,
        ].filter(Boolean).join("&");
        return requests.get(`${baseUrl}?${queryParams}`);
    },
    find: (id) => requests.get(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/get-mission/${id}`),
    add: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/add-mission`, model),
    update: (model) => requests.put(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/update-mission`, model),
    approveMission: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/approve-mission`, model),
    rejectMission: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/reject-mission`, model),
    approveExtratime: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/accept-extratime-request`, model),
    rejectExtratime: (model) => requests.post(`${process.env.REACT_APP_SERVER_URL_PRIMARY}/isite/api/v1/mission/reject-extratime-request`, model),
};
const agent = {
    account,
    isite,
    missions,
};
export default agent;