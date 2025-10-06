import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import AuthHeader from "../../../components/auth/header/AuthHeader";
import AuthInput from "../../../components/auth/input/AuthInput";
import Styles from "../auth.module.css";

// Updated validation schema
const validationSchema = Yup.object({
  password: Yup.string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&_-]{12,}$/,
      "Password must be at least 12 characters long, contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password"), null], "Passwords must match"),
});

export default function ForgetPasswordChangePasswordPage() {
  const initialValues = {
    password: "",
    confirmPassword: ""
  };

  const { type } = useParams();
  const navigate = useNavigate();

  const setNewPasswordMutation = useMutation({
    mutationFn: (model) => {
      if (type === "forget") return agent.account.forgetPasswordSetPassword(model);
      else if (type === "force") return agent.account.setNewPassword(model);
    },
    onSuccess: () => {
      toast.success("Password changed successfully");
      navigate("/");
    },
    onError: (error) => {
      // فرض می‌کنیم که خطا در قالب { message: "Your error message" } دریافت می‌گردد
      toast.error(error.response?.data?.message || "An error occurred. Please try again.");
    },
  });

  const handleSubmit = (values) => {
    const { password } = values;
    setNewPasswordMutation.mutate({ password });
  };

  return (
    <div className={Styles.wrapper} style={{ marginTop: "-15px" }}>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form>
            <div>
              <AuthHeader />
              <div className={Styles["login-Form"]}>
                <AuthInput
                  label="Password"
                  placeholder="Enter password..."
                  icon="icon-lock"
                  name="password"
                  type="password"
                  errors={errors}
                  touched={touched}
                />
                <AuthInput
                  label="Confirm Password"
                  placeholder="Confirm your password..."
                  icon="icon-lock"
                  name="confirmPassword"
                  type="password"
                  errors={errors}
                  touched={touched}
                />
              </div>
            </div>

            <div>
              <AuthButton
                disabled={setNewPasswordMutation.isPending}
                text="Confirm"
              />
              <div className={formatedClasses(Styles, "message flex-center")}>
                <p>
                  <span>Powered By </span>
                  Nirooye Gharb Co.
                </p>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}