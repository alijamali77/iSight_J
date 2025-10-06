import { useMutation } from "@tanstack/react-query";
import { Form, Formik, useFormikContext } from "formik";
import { observer } from "mobx-react-lite";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import Checkbox from "../../../components/common/inputs/Checkbox";
import CustomInput from "../../../components/common/inputs/CustomInput";
import Togglebox from "../../../components/common/inputs/Togglebox";
import MulitiSelectOption from "../../../components/common/select/MultiSelectOption";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import Styles from "./createNewGroup.module.css";
import { TimePicker as AntdTimePicker } from "antd";
import dayjs from "dayjs";
import "antd/dist/reset.css";

const initialValues = {
  id: 0,
  name: "",
  isUserWebGroup: "true",
  province: [],
  city: [],
  emailSendTime: null,
  smsSendTime: null,
};

const validationSchema = Yup.object({
  name: Yup.string().required("Group name is required"),
  isUserWebGroup: Yup.string().required("Group type is required"),
});

const permissions = {
  menu: [
    { title: "Dashboard", value: "Dashboard", isUserWebGroup: true },
    { title: "Map View", value: "MapView", isUserWebGroup: true },
    { title: "Alarm Monitoring", value: "AlarmMonitoring", isUserWebGroup: true },
    { title: "Masterkey", value: "Masterkey", isUserWebGroup: true },
    { title: "Site Reporting", value: "SiteReport", isUserWebGroup: true },
    { title: "Web App User Reports", value: "UserReport", isUserWebGroup: true },
    { title: "Mobile App User Reports", value: "DoMission", isUserWebGroup: true },
    { title: "Mission Report", value: "MissionReport", isUserWebGroup: true },
    { title: "Notification Report", value: "NotificationReport", isUserWebGroup: true },
    { title: "Camera Report", value: "CameraReport", isUserWebGroup: true },
    { title: "Camera Live", value: "CameraLive", isUserWebGroup: true },
    { title: "Control", value: "ApproveMission", isUserWebGroup: true },
    { title: "DoMission", value: "domission", isUserWebGroup: false },
  ],
  site: [
    { title: "Add", value: "AddSite", isUserWebGroup: true },
    { title: "Edit", value: "EditSite", isUserWebGroup: true },
    { title: "Delete", value: "DeleteSite", isUserWebGroup: true },
  ],
  mission: [
    { title: "Add", value: "AddMission", isUserWebGroup: true },
    { title: "Edit", value: "EditMission", isUserWebGroup: true },
    { title: "Delete", value: "DeleteMission", isUserWebGroup: true },
  ],
  webUser: [
    { title: "Add Web User", value: "AddWebUser", isUserWebGroup: true },
    { title: "Edit Web User", value: "EditWebUser", isUserWebGroup: true },
    { title: "Delete Web User", value: "DeleteWebUser", isUserWebGroup: true },
  ],
  mobileUser: [
    { title: "Add Mobile User", value: "AddMobileUser", isUserWebGroup: false },
    { title: "Edit Mobile User", value: "EditMobileUser", isUserWebGroup: false },
    { title: "Delete Mobile User", value: "DeleteMobileUser", isUserWebGroup: false },
  ],
  group: [
    { title: "Add Group", value: "AddGroup", isUserWebGroup: true },
    { title: "Edit Group", value: "EditGroup", isUserWebGroup: true },
    { title: "Delete Group", value: "DeleteGroup", isUserWebGroup: true },
  ],
};

const notifications = {
  sms: [
    { title: "Per Alarm", value: "SMSPerAlarm" },
    { title: "Daily Report", value: "SMS_DailyReport" },
    { title: "Weekly Report", value: "SMS_WeeklyReport" },
    { title: "Monthly Report", value: "SMS_MonthlyReport" },
  ],
  email: [
    { title: "Per Alarm", value: "EmailPerAlarm" },
    { title: "Daily Report", value: "EMAIL_DailyReport" },
    { title: "Weekly Report", value: "EMAIL_WeeklyReport" },
    { title: "Monthly Report", value: "EMAIL_MonthlyReport" },
  ],
  call: [{ title: "Per Alarm", value: "CallPerAlarm" }],
};

const groupTypeOptions = [
  { text: "Web", value: "true" },
  { text: "Mobile", value: "false" },
];

function getInterval(text) {
  if (text.includes("Daily")) return "DAILY";
  if (text.includes("Weekly")) return "WEEKLY";
  return "MONTHLY";
}

function ProvinceWatcher({ cities, setFilteredCities, provinces, data }) {
  const { values, setFieldValue } = useFormikContext();

  useEffect(() => {
    if (!cities.length || !provinces.length) return;

    // Filter cities based on selected provinces
    const filtered = cities.filter((city) => 
      values.province.includes(city.prov)
    );
    setFilteredCities(filtered);

    // Update city selection based on province changes
    const validCities = values.city.filter((cityName) =>
      filtered.some((city) => city.city === cityName)
    );
    
    if (validCities.length !== values.city.length) {
      setFieldValue("city", validCities);
    }
  }, [values.province, cities, provinces, setFieldValue, setFilteredCities]);

  return null;
}

export default observer(function UpdateGroup() {
  const navigate = useNavigate();
  const {
    commonStore: { selectedGroup: data },
  } = useStore();

  const [regions, setRegions] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [selectedReports, setSelectedReports] = useState([]);
  const [selectedGroupType, setSelectedGroupType] = useState("true");
  const [filteredCities, setFilteredCities] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [hasFetchedProvinces, setHasFetchedProvinces] = useState(false);
  const [hasFetchedCities, setHasFetchedCities] = useState(false);

  const toggleRegion = (reg) => {
    // console.log('Toggling region:', reg, 'Current regions:', regions);
    setRegions(prev => {
      const updated = prev.includes(reg) 
        ? prev.filter(r => r !== reg)
        : [...prev, reg];
      // console.log('Updated regions:', updated);
      return updated;
    });
  };

  const togglePriorities = (priority) => {
    // console.log('Toggling priority:', priority, 'Current priorities:', priorities);
    setPriorities(prev => {
      const updated = prev.includes(priority)
        ? prev.filter(p => p !== priority)
        : [...prev, priority];
      // console.log('Updated priorities:', updated);
      return updated;
    });
  };

  const togglePermission = (permission) => {
    // console.log('Toggling permission:', permission,
    //    'Current permissions:', selectedPermissions);
    setSelectedPermissions(prev => {
      const updated = prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission];
      // console.log('Updated permissions:', updated);
      return updated;
    });
  };

  const toggleNotification = (notification) => {
    // console.log('Toggling notification:', 
    //   notification, 'Current notifications:', selectedReports);
    setSelectedReports(prev => {
      const updated = prev.includes(notification)
        ? prev.filter(n => n !== notification)
        : [...prev, notification];
      // console.log('Updated notifications:', updated);
      return updated;
    });
  };

  const provincesMutation = useMutation({
    mutationFn: () => agent.isite.provinces(),
    onSuccess: (response) => {
      // console.log('Provinces loaded:', response.body?.provinces);
      setProvinces(response.body?.provinces || []);
      setHasFetchedProvinces(true);
    },
    onError: (error) => {
      toast.error("Failed to load provinces");
      console.error("Provinces error:", error);
      setProvinces([]);
      setHasFetchedProvinces(true);
    }
  });

  const citiesMutation = useMutation({
    mutationFn: () => agent.isite.allCities(),
    onSuccess: (response) => {
      // console.log('Cities loaded:', response.body);
      let citiesData = [];
      Object.keys(response.body || {}).forEach((prov) => {
        response.body[prov].forEach((city) => {
          citiesData.push({ prov, ...city });
        });
      });
      setCities(citiesData);
      setHasFetchedCities(true);
    },
    onError: (error) => {
      toast.error("Failed to load cities");
      console.error("Cities error:", error);
      setCities([]);
      setHasFetchedCities(true);
    }
  });

  const updateGroupMutation = useMutation({
    mutationFn: (model) => agent.account.groups.update(model),
    onSuccess: (response) => {
      toast.success("Group updated successfully");
      navigate("/admin/users");
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || "Update failed. Please try again.";
      toast.error(errorMessage);
      console.error("Update error:", error);
    }
  });

  const groupChanged = (value) => {
    // console.log('Group type changed to:', value);
    setSelectedGroupType(value);
    // Don't automatically reset permissions in edit mode
    // Let user decide what to keep or change
  };

  // Load provinces and cities
  useEffect(() => {
    if (!hasFetchedProvinces && !provincesMutation.isPending && provinces.length === 0) {
      provincesMutation.mutate();
    }
    if (!hasFetchedCities && !citiesMutation.isPending && cities.length === 0) {
      citiesMutation.mutate();
    }
  }, [hasFetchedProvinces, hasFetchedCities, provinces.length, cities.length, provincesMutation, citiesMutation]);

  // Initialize data when component loads
  useEffect(() => {
    if (!data || !data.Id) {
      toast.error("No group data found");
      navigate("/admin/users");
      return;
    }

    // console.log("Initializing with group data:", data);

    // Set basic group info
    setSelectedGroupType(data.IsUserWebGroup ? "true" : "false");
    setRegions(data.Regions || []);
    setPriorities(data.Priorities || []);
    setSelectedPermissions(data.Permissions || []);

    // Process communications (per-alarm notifications)
    let initialReports = [];
    if (data.Communications && Array.isArray(data.Communications)) {
      const allNotifications = [...notifications.sms, ...notifications.email, ...notifications.call];
      data.Communications.forEach(comm => {
        const matchingNotif = allNotifications.find(notif => 
          notif.value.toLowerCase() === comm.toLowerCase()
        );
        if (matchingNotif) {
          initialReports.push(matchingNotif.value);
        }
      });
    }

    // Process reports (scheduled notifications)
    if (data.Reports && Array.isArray(data.Reports)) {
      data.Reports.forEach(report => {
        const deliveryPrefix = report.Delivery === "EMAIL" ? "EMAIL_" : "SMS_";
        const intervalSuffix = report.Interval === "DAILY" ? "DailyReport" : 
                              report.Interval === "WEEKLY" ? "WeeklyReport" : "MonthlyReport";
        const reportValue = `${deliveryPrefix}${intervalSuffix}`;
        
        const matchingNotif = [...notifications.sms, ...notifications.email].find(notif => 
          notif.value === reportValue
        );
        if (matchingNotif) {
          initialReports.push(reportValue);
        }
      });
    }

    setSelectedReports(initialReports);
    setIsDataLoaded(true);

    // console.log("Initialized states:", {
    //   selectedGroupType: data.IsUserWebGroup ? "true" : "false",
    //   regions: data.Regions || [],
    //   priorities: data.Priorities || [],
    //   selectedPermissions: data.Permissions || [],
    //   selectedReports: initialReports
    // });

  }, [data, navigate]);

  const handleSubmit = (values) => {
    // console.log("Form values:", values);
    // console.log("Current states:", {
    //   regions,
    //   priorities,
    //   selectedPermissions,
    //   selectedReports
    // });

    // Prepare data for API
    const submitData = {
      Id: data.Id,
      Name: values.name,
      IsUserWebGroup: values.isUserWebGroup === "true",
      Provinces: values.province,
      Cities: values.city,
      Regions: regions,
      Priorities: priorities,
      Permissions: values.isUserWebGroup === "false" 
        ? ["DoMission"] 
        : selectedPermissions.filter(perm => perm !== "DoMission"),
      Communications: selectedReports.filter(report => 
        report.includes("PerAlarm")
      ),
      Reports: selectedReports
        .filter(report => !report.includes("PerAlarm"))
        .map(item => ({
          Interval: getInterval(item),
          Delivery: item.split("_")[0],
          SendTime: item.split("_")[0] === "EMAIL"
            ? values.emailSendTime?.format("HH:mm:ss") || null
            : values.smsSendTime?.format("HH:mm:ss") || null,
        }))
    };

    // console.log("Submitting data:", submitData);
    updateGroupMutation.mutate(submitData);
  };

  if (!data || !isDataLoaded) {
    return (
      <div className="flex justify-center items-center h-64">
        <div>Loading group data...</div>
      </div>
    );
  }

  return (
    <div className="py-5 mt-2">
      <div className="flex justify-between border-b px-10 md:px-5 pb-5">
        <div className="flex gap-3 items-center">
          <button
            onClick={() => navigate(-1)}
            className="rounded-full w-9 h-9 border flex justify-center items-center"
          >
            <svg className="w-6 h-6">
              <use href="#icon-arrow-left"></use>
            </svg>
          </button>
          <h3 className="text-xl">Edit Group</h3>
        </div>
      </div>

      <div className="mt-10 px-10 md:px-5">
        <DashboardReports showFull={true} />

        <Formik
          enableReinitialize={true}
          initialValues={{
            id: data.Id || 0,
            name: data.Name || "",
            isUserWebGroup: data.IsUserWebGroup ? "true" : "false",
            province: data.Provinces || [],
            city: data.Cities || [],
            emailSendTime: null,
            smsSendTime: null,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="mt-10">
              <ProvinceWatcher
                cities={cities}
                setFilteredCities={setFilteredCities}
                data={data}
                provinces={provinces}
              />

              <h3 className="text-xl">General</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-4 mb-4">
                  <div className="w-half md:w-full">
                    <CustomInput
                      name="name"
                      placeholder="Enter Group Name..."
                      label="Group Name"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-half md:w-full">
                    <SelectOption
                      placeHolder="Select Group Type"
                      label="Group Type"
                      options={groupTypeOptions}
                      name="isUserWebGroup"
                      errors={errors}
                      handleChange={groupChanged}
                      touched={touched}
                    />
                  </div>
                </div>

                <div className="flex md:flex-wrap gap-4">
                  <div className="w-half md:w-full">
                    <MulitiSelectOption
                      placeHolder="Select Province"
                      label="Province"
                      name="province"
                      errors={errors}
                      touched={touched}
                      options={provinces?.map((prov) => ({
                        text: prov,
                        value: prov,
                      })) || []}
                      handleSelectAll={() =>
                        setFieldValue(
                          "city",
                          cities.map((city) => city.city)
                        )
                      }
                    />
                  </div>
                  <div className="w-half md:w-full">
                    <MulitiSelectOption
                      placeHolder="Select City"
                      label="City"
                      name="city"
                      errors={errors}
                      touched={touched}
                      options={filteredCities?.map((city) => ({
                        text: city.city,
                        value: city.city,
                      })) || []}
                    />
                  </div>
                </div>

                <div className="mt-10">
                  <div>
                    <div>
                      <h3 className="text-lg mb-3">Region</h3>
                      <div className="flex gap-1 flex-wrap">
                        {Array.from({ length: 10 }).map((_, index) => {
                          const regionValue = `R${index + 1}`;
                          return (
                            <div key={regionValue} className="flex-child-0">
                              <Checkbox
                                label={regionValue}
                                active={regions.includes(regionValue)}
                                clicked={() => toggleRegion(regionValue)}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="mt-5">
                      <h3 className="text-lg mb-3">Priority</h3>
                      <div className="flex gap-1 flex-wrap">
                        {Array.from({ length: 4 }).map((_, index) => {
                          const priorityValue = `P${index + 1}`;
                          return (
                            <div key={priorityValue} className="flex-child-0">
                              <Checkbox
                                label={priorityValue}
                                active={priorities.includes(priorityValue)}
                                clicked={() => togglePriorities(priorityValue)}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-xl mt-13">Permissions</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div>
                  <h3 className="text-lg mb-3">Menu</h3>
                  <div className="flex gap-3 flex-wrap mb-3">
                    {permissions.menu
                      .filter((perm) => perm.isUserWebGroup === true)
                      .map((permission) => (
                        <div key={permission.value} className={formatedClasses(Styles, "menu-item")}>
                          <Checkbox
                            label={permission.title}
                            clicked={() => togglePermission(permission.value)}
                            active={selectedPermissions.includes(permission.value)}
                            disabled={selectedGroupType === "false"}
                          />
                        </div>
                      ))}
                  </div>
                </div>

                <div className="flex sm:flex-wrap gap-3 mt-6">
                  <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                    <h3 className="text-lg mb-3">Sites</h3>
                    {permissions.site.map((perm) => (
                      <div key={perm.value} className="mb-3">
                        <Checkbox
                          label={perm.title}
                          clicked={() => togglePermission(perm.value)}
                          active={selectedPermissions.includes(perm.value)}
                          disabled={selectedGroupType === "false"}
                        />
                      </div>
                    ))}
                  </div>

                  <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                    <h3 className="text-lg mb-3">Mission</h3>
                    {permissions.mission.map((perm) => (
                      <div key={perm.value} className="mb-3">
                        <Checkbox
                          label={perm.title}
                          clicked={() => togglePermission(perm.value)}
                          active={selectedPermissions.includes(perm.value)}
                          disabled={selectedGroupType === "false"}
                        />
                      </div>
                    ))}
                  </div>

                  <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                    <h3 className="text-lg mb-3">Web User</h3>
                    {permissions.webUser.map((perm) => (
                      <div key={perm.value} className="mb-3">
                        <Checkbox
                          label={perm.title}
                          clicked={() => togglePermission(perm.value)}
                          active={selectedPermissions.includes(perm.value)}
                          disabled={selectedGroupType === "false"}
                        />
                      </div>
                    ))}
                  </div>

                  <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                    <h3 className="text-lg mb-3">Mobile User</h3>
                    {permissions.mobileUser.map((perm) => (
                      <div key={perm.value} className="mb-3">
                        <Checkbox
                          label={perm.title}
                          clicked={() => togglePermission(perm.value)}
                          active={selectedPermissions.includes(perm.value)}
                          disabled={selectedGroupType === "false"}
                        />
                      </div>
                    ))}
                  </div>

                  <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                    <h3 className="text-lg mb-3">Group</h3>
                    {permissions.group.map((perm) => (
                      <div key={perm.value} className="mb-3">
                        <Checkbox
                          label={perm.title}
                          clicked={() => togglePermission(perm.value)}
                          active={selectedPermissions.includes(perm.value)}
                          disabled={selectedGroupType === "false"}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {selectedGroupType === "true" && (
                <>
                  <h3 className="text-xl mt-13">Notifications</h3>
                  <div className="bg-white rounded-4 mt-4 py-13 px-5">
                    <div className="flex md:flex-wrap gap-3 mt-6">
                      <div className={formatedClasses(Styles, "group-permissions w-1/3 md:w-full")}>
                        <h3 className="text-lg mb-3">SMS</h3>
                        {notifications.sms.map((notif) => (
                          <div key={notif.value} className="mb-3">
                            <Togglebox
                              label={notif.title}
                              clicked={() => toggleNotification(notif.value)}
                              active={selectedReports.includes(notif.value)}
                            />
                          </div>
                        ))}
                        <AntdTimePicker
                          name="smsSendTime"
                          format="HH:mm"
                          placeholder="Select Time"
                          onChange={(time) => setFieldValue("smsSendTime", time)}
                          style={{ width: "100%" }}
                        />
                      </div>

                      <div className={formatedClasses(Styles, "group-permissions w-1/3 md:w-full")}>
                        <h3 className="text-lg mb-3">E-mail</h3>
                        {notifications.email.map((notif) => (
                          <div key={notif.value} className="mb-3">
                            <Togglebox
                              label={notif.title}
                              clicked={() => toggleNotification(notif.value)}
                              active={selectedReports.includes(notif.value)}
                            />
                          </div>
                        ))}
                        <AntdTimePicker
                          name="emailSendTime"
                          format="HH:mm"
                          placeholder="Select Time"
                          onChange={(time) => setFieldValue("emailSendTime", time)}
                          style={{ width: "100%" }}
                        />
                      </div>

                      <div className={formatedClasses(Styles, "group-permissions w-1/3 md:w-full")}>
                        <h3 className="text-lg mb-3">Call</h3>
                        {notifications.call.map((notif) => (
                          <div key={notif.value} className="mb-3">
                            <Togglebox
                              label={notif.title}
                              clicked={() => toggleNotification(notif.value)}
                              active={selectedReports.includes(notif.value)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              <div className="mt-10" dir="rtl">
                <AuthButton
                  disabled={updateGroupMutation.isPending}
                  type="submit"
                  text="Confirm"
                />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
});




