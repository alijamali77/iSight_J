import { useMutation } from "@tanstack/react-query";
import { Form, Formik, useFormikContext } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import { store } from "../../../app/stores/store";
import AuthButton from "../../../components/auth/button/AuthButton";
import Checkbox from "../../../components/common/inputs/Checkbox";
import CustomInput from "../../../components/common/inputs/CustomInput";
import Togglebox from "../../../components/common/inputs/Togglebox";
import MulitiSelectOption from "../../../components/common/select/MultiSelectOption";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import Styles from "./createNewGroup.module.css";
import { TimePicker as AntdTimePicker } from "antd";
import "antd/dist/reset.css";

const initialValues = {
  name: "",
  isUserWebGroup: "",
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
    { title: "Alarm Monitoring", value: "AlarmMonitoring", isUserWebGroup: true },
    { title: "Masterkey", value: "Masterkey", isUserWebGroup: true },
    { title: "Map View", value: "MapView", isUserWebGroup: true },
    { title: "Site Reporting", value: "SiteReport", isUserWebGroup: true },
    { title: "Mission Report", value: "MissionReport", isUserWebGroup: true },
    { title: "Web App User Reports", value: "UserReport", isUserWebGroup: true },
    { title: "Agent Reporting", value: "AgentReport", isUserWebGroup: true },
    { title: "Notification Report", value: "NotificationReport", isUserWebGroup: true },
    { title: "Camera Report", value: "CameraReport", isUserWebGroup: true },
    { title: "Camera Live", value: "CameraLive", isUserWebGroup: true },
    { title: "Approving Mission", value: "ApproveMission", isUserWebGroup: true },
    { title: "Control", value: "Control", isUserWebGroup: true },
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

function ProvinceWatcher({ cities, setFilteredCities }) {
  const { values, setFieldValue } = useFormikContext();

  useEffect(() => {
    const filtered = cities.filter((b) => values.province.includes(b.prov));
    setFilteredCities(filtered);
    setFieldValue(
        "city",
        cities
            .filter((city) => values.city.includes(city.city) && values.province.includes(city.prov))
            .map((city) => city.city)
    );
  }, [values.province, cities, setFieldValue]);

  return null;
}

export default function CreateNewGroup() {
  const navigate = useNavigate();

  const [regions, setRegions] = useState([]);
  const [priorities, setPriorities] = useState([]);
  const [selectedPermissions, setSelectedPermissions] = useState([]);
  const [selectedReports, setSelectedReports] = useState([]);
  const [selectedGroupType, setSelectedGroupType] = useState();
  const [filteredCities, setFilteredCities] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [hasFetchedProvinces, setHasFetchedProvinces] = useState(false);
  const [hasFetchedCities, setHasFetchedCities] = useState(false);

  const provincesMutation = useMutation({
    mutationFn: () => agent.isite.provinces(),
    onSuccess: (response) => {
      setProvinces(response.body?.provinces || []);
      setHasFetchedProvinces(true);
    },
    onError: (error) => {
      console.error("Failed to fetch provinces:", error);
      setProvinces([]);
      setHasFetchedProvinces(true);
      toast.error("Failed to fetch provinces");
    },
  });

  const citiesMutation = useMutation({
    mutationFn: () => agent.isite.allCities(),
    onSuccess: (response) => {
      let cities = [];
      Object.keys(response.body || {}).forEach((prov) => {
        response.body[prov].forEach((city) => {
          cities.push({ prov, ...city });
        });
      });
      setCities(cities);
      setHasFetchedCities(true);
    },
    onError: (error) => {
      console.error("Failed to fetch cities:", error);
      setCities([]);
      setHasFetchedCities(true);
      toast.error("Failed to fetch cities");
    },
  });

  const addGroupMutation = useMutation({
    mutationFn: (model) => agent.account.groups.add(model),
    onSuccess: (response) => {
      toast.success("Group created successfully");
      navigate("/admin/users");
    },
    onError: (error) => {
      console.error("Failed to create group:", error);
      toast.error("Failed to create group");
    },
  });

  // Check AddGroup permission
  useEffect(() => {
    if (!store.accountStore.userDetails?.permissions?.includes("AddGroup")) {
      navigate("/403");
    }
  }, [navigate]);

  useEffect(() => {
    if (!hasFetchedProvinces && !provincesMutation.isPending && provinces.length === 0) {
      provincesMutation.mutate();
    }
    if (!hasFetchedCities && !citiesMutation.isPending && cities.length === 0) {
      citiesMutation.mutate();
    }
  }, [hasFetchedProvinces, hasFetchedCities, provinces.length, cities.length, provincesMutation, citiesMutation]);

  const toggleRegion = (reg) => {
    setRegions((prev) => (prev.includes(reg) ? prev.filter((b) => b !== reg) : [...prev, reg]));
  };

  const togglePriorities = (per) => {
    setPriorities((prev) => (prev.includes(per) ? prev.filter((b) => b !== per) : [...prev, per]));
  };

  const togglePermission = (per) => {
    setSelectedPermissions((prev) =>
        prev.includes(per) ? prev.filter((b) => b !== per) : [...prev, per]
    );
  };

  const toggleNotification = (notif) => {
    setSelectedReports((prev) =>
        prev.includes(notif) ? prev.filter((b) => b !== notif) : [...prev, notif]
    );
  };

  const groupChanged = (value) => {
    setSelectedGroupType(value);
    setSelectedPermissions([]);
  };

  const handleSubmit = (values) => {
    values.isUserWebGroup = values.isUserWebGroup === "true";
    values.provinces = values.province;
    values.cities = values.city;
    values.regions = regions;
    values.priorities = priorities;
    values.permissions =
        values.isUserWebGroup === false
            ? ["DoMission"]
            : selectedPermissions.filter((b) => b !== "DoMission");
    values.communications = selectedReports.filter((b) => b.includes("PerAlarm"));
    values.reports = selectedReports
        .filter((b) => !b.includes("PerAlarm"))
        .map((item) => ({
          Interval: getInterval(item),
          Delivery: item.split("_")[0],
          SendTime:
              item.split("_")[0] === "EMAIL"
                  ? values.emailSendTime?.format("HH:mm:ss") || null
                  : values.smsSendTime?.format("HH:mm:ss") || null,
        }));
        delete values.emailSendTime;
        delete values.smsSendTime;
        // console.log(values);


    addGroupMutation.mutate(values);
  };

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
            <h3 className="text-xl">Add New Group</h3>
          </div>
        </div>

        <div className="mt-10 px-10 md:px-5">
          <DashboardReports showFull={true} />

          <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
          >
            {({ errors, touched, setFieldValue }) => (
                <Form className="mt-10">
                  <ProvinceWatcher
                      cities={cities}
                      setFilteredCities={setFilteredCities}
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
                            options={provinces?.map((city) => ({
                              text: city,
                              value: city,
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
                            {Array.from({ length: 10 }).map((_, index) => (
                                <div className="flex-child-0" key={`R${index + 1}`}>
                                  <Checkbox
                                      label={`R${index + 1}`}
                                      active={regions.includes(`R${index + 1}`)}
                                      clicked={() => toggleRegion(`R${index + 1}`)}
                                  />
                                </div>
                            ))}
                          </div>
                        </div>
                        <div className="mt-5">
                          <h3 className="text-lg mb-3">Priority</h3>
                          <div className="flex gap-1 flex-wrap">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div className="flex-child-0" key={`P${index + 1}`}>
                                  <Checkbox
                                      label={`P${index + 1}`}
                                      active={priorities.includes(`P${index + 1}`)}
                                      clicked={() => togglePriorities(`P${index + 1}`)}
                                  />
                                </div>
                            ))}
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
                        {permissions.menu.map((permission) => (
                            <div className={formatedClasses(Styles, "menu-item")} key={permission.value}>
                              <Checkbox
                                  label={permission.title}
                                  clicked={() => togglePermission(permission.value)}
                                  active={selectedPermissions.includes(permission.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(permission.value)
                                  }
                              />
                            </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex sm:flex-wrap gap-3 mt-6">
                      <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                        <h3 className="text-lg mb-3">Sites</h3>
                        {permissions.site.map((per) => (
                            <div className="mb-3" key={per.value}>
                              <Checkbox
                                  label={per.title}
                                  clicked={() => togglePermission(per.value)}
                                  active={selectedPermissions.includes(per.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(per.value)
                                  }
                              />
                            </div>
                        ))}
                      </div>
                      <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                        <h3 className="text-lg mb-3">Mission</h3>
                        {permissions.mission.map((per) => (
                            <div className="mb-3" key={per.value}>
                              <Checkbox
                                  label={per.title}
                                  clicked={() => togglePermission(per.value)}
                                  active={selectedPermissions.includes(per.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(per.value)
                                  }
                              />
                            </div>
                        ))}
                      </div>
                      <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                        <h3 className="text-lg mb-3">Web User</h3>
                        {permissions.webUser.map((per) => (
                            <div className="mb-3" key={per.value}>
                              <Checkbox
                                  label={per.title}
                                  clicked={() => togglePermission(per.value)}
                                  active={selectedPermissions.includes(per.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(per.value)
                                  }
                              />
                            </div>
                        ))}
                      </div>
                      <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                        <h3 className="text-lg mb-3">Mobile User</h3>
                        {permissions.mobileUser.map((per) => (
                            <div className="mb-3" key={per.value}>
                              <Checkbox
                                  label={per.title}
                                  clicked={() => togglePermission(per.value)}
                                  active={selectedPermissions.includes(per.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(per.value)
                                  }
                              />
                            </div>
                        ))}
                      </div>
                      <div className={formatedClasses(Styles, "group-permissions w-1/5 sm:w-full")}>
                        <h3 className="text-lg mb-3">Group</h3>
                        {permissions.group.map((per) => (
                            <div className="mb-3" key={per.value}>
                              <Checkbox
                                  label={per.title}
                                  clicked={() => togglePermission(per.value)}
                                  active={selectedPermissions.includes(per.value)}
                                  disabled={
                                      selectedGroupType === "false" ||
                                      !store.accountStore.userDetails?.permissions?.includes(per.value)
                                  }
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
                                  <div className="mb-3" key={notif.value}>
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
                                  <div className="mb-3" key={notif.value}>
                                    <Togglebox
                                        label={notif.title}
                                        clicked={() => toggleNotification(notif.value)}
                                        active={selectedReports.includes(notif.value)}
                                    />
                                  </div>
                              ))}
                              <div>
                                <AntdTimePicker
                                    name="emailSendTime"
                                    format="HH:mm"
                                    placeholder="Select Time"
                                    onChange={(time) => setFieldValue("emailSendTime", time)}
                                    style={{ width: "100%" }}
                                />
                              </div>
                            </div>
                            <div className={formatedClasses(Styles, "group-permissions w-1/3 md:w-full")}>
                              <h3 className="text-lg mb-3">Call</h3>
                              {notifications.call.map((notif) => (
                                  <div className="mb-3" key={notif.value}>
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
                        disabled={addGroupMutation.isPending}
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
}