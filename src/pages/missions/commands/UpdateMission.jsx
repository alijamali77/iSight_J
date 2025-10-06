/* eslint-disable no-console */
import { useMutation } from "@tanstack/react-query";
import { Form, Formik, useFormikContext } from "formik";
import moment from "moment";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import AuthButton from "../../../components/auth/button/AuthButton";
import MulitiSelectOption from "../../../components/common/select/MultiSelectOption";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";
import { DatePicker as AntdDatePicker } from "antd";
import "antd/dist/reset.css";

const initialValues = {
  startTime: null,
  finishTime: null,
  teamLeadId: null,
  teamMembersIds: [],
};

const validationSchema = Yup.object({
  teamLeadId: Yup.number().required(),
  startTime: Yup.string().required("Start time is required"),
  finishTime: Yup.string().required("End time is required"),
});

function MissionDetailsWatcher({ missionDetailsMutation }) {
  const { setValues } = useFormikContext();

  useEffect(() => {
    if (missionDetailsMutation.isSuccess && missionDetailsMutation.data) {
      const missionData = missionDetailsMutation.data.body.mission;

      setValues((prev) => ({
        ...prev,
        teamLeadId: missionData.teamLeadId || null,
        startTime: moment(missionData.startTime).format("YYYY-MM-DDTHH:mm:ss"),
        finishTime: moment(missionData.finishTime).format("YYYY-MM-DDTHH:mm:ss"),
        teamMembersIds: missionData.teamMembers?.map((m) => m.userId) || [],
      }));
    }
  }, [missionDetailsMutation.isSuccess, missionDetailsMutation.data, setValues]);

  return null;
}

export default function UpdateMission() {
  const { id } = useParams();
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  const missionDetailsMutation = useMutation({
    mutationFn: (missionId) => agent.missions.find(missionId),
  });

  const updateMissionMutation = useMutation({
    mutationFn: (model) => agent.missions.update(model),
    onSuccess: () => {
      store.modalStore.clear();
      toast.success("Mission updated successfully");
      navigate("/admin/missions");
    },
  });

  const usersMutation = useMutation({
    mutationFn: () => agent.account.users.all(true),
    onSuccess: (response) => {
      setUsers(
        response.map((item) => ({
          text: item.Firstname + " " + item.Lastname,
          value: item.Id,
        }))
      );
    },
  });

  useEffect(() => {
    if (users.length === 0) usersMutation.mutate();
    missionDetailsMutation.mutate(id);
  }, [id]);

  const handleSubmit = (values) => {
    const payload = {
      id,
      agentId: values.teamLeadId,
      teamLeadId: values.teamLeadId,
      teamMembersIds: values.teamMembersIds,
      startTime: values.startTime,
      finishTime: values.finishTime,
    };
    updateMissionMutation.mutate(payload);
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
          <h3 className="text-xl">Edit Mission</h3>
        </div>
      </div>

      <div className="mt-10 px-10 md:px-5">
        <DashboardReports showFull={true} />

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, setFieldValue, values }) => (
            <Form className="mt-10">
              <MissionDetailsWatcher missionDetailsMutation={missionDetailsMutation} />

              <h3 className="text-xl mt-13">Details</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className=" flex md:flex-wrap gap-4 mb-4">
                  <div className="w-half md:w-full">
                    <SelectOption
                      placeHolder="Enter Team Lead..."
                      label="Team Lead"
                      name="teamLeadId"
                      errors={errors}
                      touched={touched}
                      options={users}
                    />
                  </div>
                </div>

                <div className="mt-6 py-4">
                  <MulitiSelectOption
                    name="teamMembersIds"
                    errors={errors}
                    touched={touched}
                    label="Team Members"
                    placeHolder="Team Members..."
                    options={users.filter((u) => u.value !== values.teamLeadId)}
                  />
                </div>

                <div className=" flex md:flex-wrap gap-4 mb-4 mt-6">
                  <div className="w-half md:w-full">
                    <AntdDatePicker
                      showTime
                      format="YYYY-MM-DD HH:mm"
                      placeholder="Select Start Time"
                      onChange={(date, dateString) => {
                        if (dateString) {
                          const iso = dateString.replace(" ", "T") + ":00";
                          setFieldValue("startTime", iso);
                        } else {
                          setFieldValue("startTime", null);
                        }
                      }}
                      style={{ width: "100%" }}
                    />
                  </div>
                  <div className="w-half md:w-full">
                    <AntdDatePicker
                      showTime
                      format="YYYY-MM-DD HH:mm"
                      placeholder="Select End Time"
                      onChange={(date, dateString) => {
                        if (dateString) {
                          const iso = dateString.replace(" ", "T") + ":00";
                          setFieldValue("finishTime", iso);
                        } else {
                          setFieldValue("finishTime", null);
                        }
                      }}
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-10" dir="rtl">
                <AuthButton
                  disabled={updateMissionMutation.isPending}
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
