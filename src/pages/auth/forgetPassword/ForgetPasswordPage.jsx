import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import AuthHeader from "../../../components/auth/header/AuthHeader";
import AuthInput from "../../../components/auth/input/AuthInput";
import Styles from "../auth.module.css";

const validationSchema = Yup.object({
  emailOrPhone: Yup.string().required(),
});

export default function ForgetPasswordPage() {
  const initialValues = {
    emailOrPhone: "",
  };

  const navigate = useNavigate();

  const forgetPasswordMutation = useMutation({
    mutationFn: (model) => agent.account.forgetPassword(model),
    onSuccess: (data) => {
      store.accountStore.setToken(data.Body.Token);
      navigate('/forget-password-verification');
    },
  });

  const handleSubmit = (values) => {
    forgetPasswordMutation.mutate({
      emailOrPhoneNumber: values.emailOrPhone,
    });
  };

  return (
      <div className={Styles.wrapper} style={{marginTop:'-15px'}}>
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
                        label="Phone or Email"
                        placeholder="enter phone or email..."
                        icon="icon-user"
                        name="emailOrPhone"
                        errors={errors}
                        touched={touched}
                        className={"mt-10 mb-10"}
                    />
                  </div>
                </div>

                <div>
                  <AuthButton
                      disabled={forgetPasswordMutation.isPending}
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