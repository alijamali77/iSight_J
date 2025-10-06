import { useMutation } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import AuthHeader from "../../../components/auth/header/AuthHeader";
import VerificationInput from "../../../components/auth/input/VerificationInput";
import ResendTimer from "../../../components/auth/verification/ResendTimer";
import Styles from "../auth.module.css";

export default function VerificationPage() {
  const { accountStore } = useStore();
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const verificationMutation = useMutation({
    mutationFn: (model) => agent.account.verification(model),
    onSuccess: (data) => {
      store.accountStore.setToken(data.Body.AccessToken);
      navigate("/admin/dashboard");
    },
  });

  const handleSubmit = () => {
    let verificationCode = "";
    inputRefs.current.forEach((inp) => (verificationCode += inp.value));
    verificationMutation.mutate({ verificationCode: verificationCode });
  };

  const handleChange = (e, index) => {
    if (e.target.value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    } else {
      if (!inputRefs.current.find((b) => !b.value)) handleSubmit();
    }
  };

  const loginMutation = useMutation({
    mutationFn: (loginData) => agent.account.login(loginData),
    onSuccess: (data) => {
      store.accountStore.setToken(data.Body.Token);
      navigate("/verification");
    },
  });

  const resend = () => {
    const info = accountStore.getInfo();
    loginMutation.mutate({
      ...info,
      SendBySms: true,
    });
  };

  const handleKeyUp = (e, index) => {
    if (e.code === "Backspace" && index !== 0) {
      inputRefs.current[index - 1].focus();
      inputRefs.current[index - 1].value = "";
    }
  };

  return (
      <div className={formatedClasses(Styles, "wrapper")}>
        <div>
          <AuthHeader />
          <div className={formatedClasses(Styles, "container-input ")}>
            <p className={formatedClasses(Styles, "color")}>I -</p>
            {Array.from({ length: 5 }).map((_, index) => (
                <VerificationInput
                    key={index}
                    index={index}
                    handleChange={(e) => handleChange(e, index)}
                    handleKeyUp={(e) => handleKeyUp(e, index)}
                    setRef={(el) => (inputRefs.current[index] = el)}
                />
            ))}
          </div>
        </div>

        <div className="flex flex-column justify-between">
          <ResendTimer handleResend={resend} sender="SMS" />
          <div className="name">
            <AuthButton
                disabled={verificationMutation.isPending}
                type="button"
                clicked={handleSubmit}
                text="Login"
            />
            <div className={formatedClasses(Styles, "message flex-center")}>
              <p>
                <span>Powered By </span>
                Nirooye Gharb Co.
              </p>
            </div>
          </div>
        </div>
      </div>
  );
}