import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import AuthButton from "../../../components/auth/button/AuthButton";
import Checkbox from "../../../components/common/inputs/Checkbox";
import TextareaField from "../../../components/common/inputs/TextareaField";
import MulitiSelectOption from "../../../components/common/select/MultiSelectOption";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import { DatePicker } from "antd";
import "antd/dist/reset.css";

const initialValues = {
  siteId: 0,
  startTime: null,
  finishTime: null,
  accessDeviceIOs: [],
  teamMembersIds: [],
};

const validationSchema = Yup.object({
  siteId: Yup.number().required(),
  startTime: Yup.string().required("Start time is required"),
  finishTime: Yup.string().required("End time is required"),
});

export default function CreateNewMission() {
  const [sites, setSites] = useState([]);
  const [selectedSite, setSelectedSite] = useState();
  const [enterType, setEnterType] = useState("TICKET");
  const [users, setUsers] = useState([]);
  const [teamLead, setTeamLead] = useState();
  const [accessDeviceIOs, setAccessDeviceIOs] = useState([]);
  const [notifications, setNotifications] = useState({
    sentByEmail: false,
    sentByCall: false,
    sentBySms: false,
  });

  const toggleDevice = (value) => {
    if (accessDeviceIOs.includes(value))
      setAccessDeviceIOs(accessDeviceIOs.filter((ad) => ad !== value));
    else setAccessDeviceIOs([...accessDeviceIOs, value]);
  };

  const createMissionMutation = useMutation({
    mutationFn: (model) => agent.missions.add(model),
    onSuccess: (response) => {
      store.modalStore.clear();
      navigate("/admin/missions");
    },
  });

  const sitesMutation = useMutation({
    mutationFn: () =>
      agent.isite.paginationSitesList(1, 2000000000, null, "", ""),
    onSuccess: (response) => {
      setSites(response.body.sites);
    },
  });

  const usersMutation = useMutation({
    mutationFn: () => agent.account.users.all(true),
    onSuccess: (response) => {
      setUsers(
        response.map((item) => {
          return { text: item.Firstname + " " + item.Lastname, value: item.Id };
        })
      );
    },
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (!sites || sites.length === 0) sitesMutation.mutate();
    if (!users || users.length === 0) usersMutation.mutate();
  }, []);

  const selectedSiteChanged = (value) => {
    setSelectedSite(sites.find((b) => b.id === value));
  };

  const handleSubmit = (values) => {
    const payload = {
      ...values,
      enterType,
      accessDeviceIOs,
      sendByEmail: notifications.sentByEmail,
      sendByCall: notifications.sentByCall,
      sendBySms: notifications.sentBySms,
    };
    createMissionMutation.mutate(payload);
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
          <h3 className="text-xl">Add New Mission</h3>
        </div>
      </div>

      <div className="mt-10 px-10 md:px-5">
        <DashboardReports showFull={true} />

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ setFieldValue, errors, touched }) => (
            <Form className="mt-10">
              <h3 className="text-xl">Site</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-4 mb-4">
                  <div className="w-half md:w-full">
                    {/* <SelectOption
                            placeHolder="enter Site Name..."
                            label="Site Name"
                            options={sites?.map((item) => {
                              return { text: item.siteId, value: item.id };
                            })}
                            name="siteId"
                            handleChange={selectedSiteChanged}
                            errors={errors}
                            touched={touched}
                        /> */}
                    <SelectOption
                      placeHolder="enter Site Name..."
                      label="Site Name"
                      options={sites?.map((item) => ({
                        text: item.siteId,
                        value: item.id,
                      }))}
                      name="siteId"
                      handleChange={selectedSiteChanged}
                      errors={errors}
                      touched={touched}
                      /** ✅ فقط اینجا سرچ رو روشن می‌کنیم */
                      searchable
                      searchPlaceholder="Site name ...."
                    />
                  </div>
                  <div className="w-half md:w-full flex gap-4 items-center">
                    <div
                      className="bg-dark-gray rounded-3 flex justify-center items-center"
                      style={{
                        width: "calc(0.8vw + 48.8px)",
                        aspectRatio: 1,
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="28"
                        viewBox="0 0 20 28"
                        fill="none"
                      >
                        <path
                          d="M9.9999 11.1922C11.4358 11.1922 12.5999 10.0281 12.5999 8.59219C12.5999 7.15625 11.4358 5.99219 9.9999 5.99219C8.56396 5.99219 7.3999 7.15625 7.3999 8.59219C7.3999 10.0281 8.56396 11.1922 9.9999 11.1922Z"
                          stroke="#44474B"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M3.01675 7.07435C4.65842 -0.142316 15.3501 -0.133982 16.9834 7.08268C17.9417 11.316 15.3084 14.8994 13.0001 17.116C11.3251 18.7327 8.67508 18.7327 6.99175 17.116C4.69175 14.8994 2.05842 11.3077 3.01675 7.07435Z"
                          stroke="#44474B"
                          strokeWidth="1.5"
                        />
                        <circle cx="10" cy="26" r="2" fill="#44474B" />
                      </svg>
                    </div>
                    <div>
                      <div className="flex gap-2">
                        <p className="font-bold text-base">
                          {selectedSite?.province ?? "Province"}
                        </p>
                        <span className="text-gray text-sm">/</span>
                        <p className="font-bold text-base">
                          {selectedSite?.city ?? "City"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl mt-13">Details</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-4 mb-4">
                  <div className="w-half md:w-full">
                    <SelectOption
                      placeHolder="Enter Team Lead..."
                      label="Team Lead"
                      name="teamLeadId"
                      errors={errors}
                      touched={touched}
                      options={users}
                      handleChange={setTeamLead}
                    />
                  </div>
                  <div className="w-half md:w-full -mt-6 md:mt-0">
                    <span className="text-base">Access Type</span>
                    <div className="flex gap-4 items-center h-full">
                      <div className="rounded-5 border flex divide-x-1 w-full overflow-hidden">
                        <div
                          onClick={() => setEnterType("TICKET")}
                          className={`w-half flex justify-center items-center w-full h-full py-2 pointer text-base ${
                            enterType === "TICKET"
                              ? "bg-primary-50 text-black"
                              : "text-gray"
                          }`}
                        >
                          Ticket
                        </div>
                        <div
                          onClick={() => setEnterType("CHANGEREQUESTCODE")}
                          className={`w-half flex justify-center items-center w-full h-full py-2 pointer text-base ${
                            enterType === "CHANGEREQUESTCODE"
                              ? "bg-primary-50 text-black"
                              : "text-gray"
                          }`}
                        >
                          Change Request
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 py-4">
                  <TextareaField
                    label="Description"
                    name="description"
                    placeholder="prompt text..."
                    rows="4"
                  />
                </div>

                <div className="flex md:flex-wrap gap-4 mb-4 mt-6">
                  <div className="w-half md:w-full">
                    <label className="block text-base mb-2">
                      Select Start Time
                    </label>
                    <DatePicker
                      showTime
                      format="YYYY-MM-DD HH:mm" // display in UI
                      placeholder="Select Start Time"
                      onChange={(date, dateString) => {
                        if (dateString) {
                          // Convert "2025-03-15 00:00" to "2025-03-15T00:00:00"
                          const isoString =
                            dateString.replace(" ", "T") + ":00";
                          setFieldValue("startTime", isoString);
                        } else {
                          setFieldValue("startTime", null);
                        }
                      }}
                      className="w-full"
                      status={
                        errors.startTime && touched.startTime ? "error" : ""
                      }
                    />
                    {errors.startTime && touched.startTime && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.startTime}
                      </div>
                    )}
                  </div>
                  <div className="w-half md:w-full">
                    <label className="block text-base mb-2">
                      Select End Time
                    </label>
                    <DatePicker
                      showTime
                      format="YYYY-MM-DD HH:mm" // Display format in UI
                      placeholder="Select End Time"
                      onChange={(date, dateString) => {
                        if (dateString) {
                          // Convert "2025-03-15 00:00" to "2025-03-15T00:00:00"
                          const isoString =
                            dateString.replace(" ", "T") + ":00";
                          setFieldValue("finishTime", isoString);
                        } else {
                          setFieldValue("finishTime", null);
                        }
                      }}
                      className="w-full"
                      status={
                        errors.finishTime && touched.finishTime ? "error" : ""
                      }
                    />
                    {errors.finishTime && touched.finishTime && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.finishTime}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 py-4">
                  <MulitiSelectOption
                    name="teamMembersIds"
                    errors={errors}
                    touched={touched}
                    label="Team Members"
                    placeHolder="Team Members..."
                    options={users.filter((b) => b.value !== teamLead)}
                  />
                </div>

                <div className="mt-6 py-4">
                  <TextareaField
                    label="Notification Message"
                    name="notificationMessage"
                    placeholder="prompt text..."
                    rows="4"
                  />
                </div>

                <div className="mt-5">
                  <div className="mb-5">
                    <h3 className="font-medium color-4 text-lg">
                      Sensors Permission
                    </h3>
                    <div className="flex gap-2 flex-wrap">
                      {selectedSite?.deviceIOs?.map((item, index) => (
                        <div key={index} className="w-max-content">
                          <Checkbox
                            label={item.name}
                            clicked={() => toggleDevice(item.port)}
                            active={accessDeviceIOs.includes(item.port)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium color-4 text-lg">
                      Notifications
                    </h3>
                    <div className="flex gap-2">
                      <div className="w-max-content">
                        <Checkbox
                          label={"SMS"}
                          clicked={() =>
                            setNotifications({
                              ...notifications,
                              sentBySms: !notifications.sentBySms,
                            })
                          }
                          active={notifications.sentBySms}
                        />
                      </div>
                      <div className="w-max-content">
                        <Checkbox
                          label={"E-Mail"}
                          clicked={() =>
                            setNotifications({
                              ...notifications,
                              sentByEmail: !notifications.sentByEmail,
                            })
                          }
                          active={notifications.sentByEmail}
                        />
                      </div>
                      <div className="w-max-content">
                        <Checkbox
                          label={"Call"}
                          clicked={() =>
                            setNotifications({
                              ...notifications,
                              sentByCall: !notifications.sentByCall,
                            })
                          }
                          active={notifications.sentByCall}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-10" dir="rtl">
                <AuthButton
                  disabled={createMissionMutation.isPending}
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
