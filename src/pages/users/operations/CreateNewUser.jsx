import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import agent from "../../../app/agent";
import AuthButton from "../../../components/auth/button/AuthButton";
import CustomInput from "../../../components/common/inputs/CustomInput";
import SelectOption from "../../../components/common/select/SelectOption";
import DashboardReports from "../../../components/dashboard/DashboardReports";

const validationSchema = Yup.object({
  groupId: Yup.number().required(),
  username: Yup.string().required(),
  firstname: Yup.string().required(),
  lastname: Yup.string().required(),
  phonenumber1: Yup.string().required('primary phone is required').matches(/^(\+98|0)?9\d{2}\d{7}$/, 'Phone number is not valid'),
  phonenumber2: Yup.string().matches(/^(\+98|0)?9\d{2}\d{7}$/, 'Phone number is not valid'),
  email: Yup.string().required(),
  password: Yup.string().required().matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&_-]{12,}$/,
    'Password must be at least 12 characters long, contain at least one uppercase letter, one lowercase letter, and one number'
  )
});

const initialValues = {
  username: '',
  firstname: '',
  lastname: '',
  phonenumber1: '',
  phonenumber2:'',
  email: '',
  password : '',
  groupId: 0
}

export default function CreateNewUser() {
  const navigate = useNavigate();
  const [groups, setGroups] = useState();

  const groupMutation = useMutation({
    mutationFn: () => agent.account.groups.all(),
    onSuccess: (response) => {
      setGroups(response.Body.Groups);
    },
  });

  useEffect(() => {
    groupMutation.mutate();
  }, []);

  const addUserMutation = useMutation({
    mutationFn: (model) => agent.account.users.add(model , model.isMobileUser),
    onSuccess: (response) => {
      toast.success("User created successfully");
      navigate("/admin/users");
    },
  });

  const handleSubmit = (values) => {
    values.isMobileUser = !groups.find(g=>g.Id === values.groupId).IsUserWebGroup;

    addUserMutation.mutate(values);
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
          <h3 className="text-xl">Add New User</h3>
        </div>
      </div>

      <div className="mt-10 px-10 md:px-5">
        <DashboardReports showFull={true} />

        <Formik
          validationSchema={validationSchema}
          initialValues={initialValues}
          onSubmit={handleSubmit}
        >
          {({ errors, touched }) => (
            <Form className="mt-10">
              <h3 className="text-xl">Group</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <SelectOption
                  placeHolder="Select Group"
                  label="Group"
                  options={groups?.map((item) => {
                    return {  text: item.IsUserWebGroup ? '(web group)' + ` ${item.Name}`:'(mobile group)' + ` ${item.Name}`, value: item.Id };
                  })}
                  name="groupId"
                  errors={errors}
                  touched={touched}
                />
              </div>
              <h3 className="text-xl mt-13">User Details</h3>
              <div className="bg-white rounded-4 mt-4 py-13 px-5">
                <div className="flex md:flex-wrap gap-8 mt-6">
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="Username"
                      placeholder="enter Username..."
                      name="username"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="First Name"
                      placeholder="enter First Name..."
                      name="firstname"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="Last Name"
                      placeholder="enter Last Name..."
                      name="lastname"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                </div>
                <div className="flex md:flex-wrap gap-8 mt-8">
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="Primary Phone"
                      placeholder="0939 123 4678"
                      name="phonenumber1"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="Secondary Phone"
                      placeholder="0939 123 4678"
                      name="phonenumber2"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                  <div className="w-1/3 md:w-full">
                    <CustomInput
                      label="Email"
                      placeholder="Example@gmail.com"
                      name="email"
                      type="email"
                      errors={errors}
                      touched={touched}
                    />
                  </div>
                </div>
                <div className="mt-8 w-half">
                  <CustomInput
                    label="Password"
                    placeholder="enter Password..."
                    name="password"
                    errors={errors}
                    touched={touched}
                    type="password"
                  />
                </div>
              </div>
              <div className="mt-10" dir="rtl">
                <AuthButton disabled={addUserMutation.isPending}  type="submit" text="Confirm" />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
