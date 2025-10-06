import { useEffect } from "react"; 
import { useMutation } from "@tanstack/react-query";
import { Form, Formik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import AuthHeader from "../../../components/auth/header/AuthHeader";
import AuthInput from "../../../components/auth/input/AuthInput";
import Styles from "../auth.module.css";

const validationSchema = Yup.object({
  username: Yup.string().required(),
  password: Yup.string().required(),
});

export default function LoginPage() {
  const initialValues = {
    username: "",
    password: "",
  };

  const navigate = useNavigate();
    
  // useEffect(() => {
  //   const token = store.accountStore.token; 
  //   if (token) {
  //     store.accountStore.logout(); 
  //     navigate("/"); 
  //   }
  // }, []);

  const loginMutation = useMutation({
    mutationFn: (loginData) => {
      store.accountStore.setInfo(loginData);
      return agent.account.login(loginData);
    },
    onSuccess: (data) => {
      store.accountStore.setToken(data.Body.Token);
      navigate("/verification");
    },
  });

  const handleSubmit = (values) => {
    loginMutation.mutate({
      ...values,
      SendBySms: true,
    });
  };

  return (
      <div className={Styles.wrapper}>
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
                        label="Username"
                        placeholder="enter username..."
                        icon="icon-user"
                        name="username"
                        errors={errors}
                        touched={touched}
                    />
                    <AuthInput
                        type="password"
                        label="Password"
                        placeholder="enter password..."
                        icon="icon-lock"
                        name="password"
                        errors={errors}
                        touched={touched}
                        className='mb-1'
                    />
                    <Link to="/forget-password" className="color-9 text-base mt-4 mb-8" >Forget Password?</Link>
                  </div>
                </div>
                <div>
                  <AuthButton disabled={loginMutation.isPending} text="Confirm" />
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
        <div className={"absolute bottom-0 right-0 md:hidden"}>version 1.0.0</div>
      </div>
  );
}