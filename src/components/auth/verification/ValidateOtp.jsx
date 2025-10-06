import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../../app/agent";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../button/AuthButton";
import VerificationInput from "../input/VerificationInput";
import ResendTimer from "./ResendTimer";
import Styles from "./validateOtp.module.css";

export default observer(function ValidateOtp({
                                               redirect,
                                               request,
                                               afterOtpValidated,
                                             }) {
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  useEffect(() => {
    sendOtpCode();
  }, []);

  const sendOtpCode = () => {
    generateMutation.mutate({
      className: request.className,
      action: request.action,
      sendBySms: true,
    });
  };

  const verificationMutation = useMutation({
    mutationFn: (model) => agent.account.otp.validate(model),
    onSuccess: (data) => {
      store.commonStore.setOtpToken(data.Body.Token);
      store.modalStore.close();
      if (redirect) navigate(redirect);
      if (afterOtpValidated) afterOtpValidated();
    },
  });

  const generateMutation = useMutation({
    mutationFn: (model) => agent.account.otp.generate(model),
    onSuccess: () => {
      store.modalStore.visible();
    },
    onError: (error) => {
      if (error.code === 400) {
        store.modalStore.close();
      }
    },
  });

  const handleSubmit = () => {
    let code = "";
    inputRefs.current.forEach((inp) => (code += inp.value));
    verificationMutation.mutate({ otpCode: code });
  };

  const handleChange = (e, index) => {
    if (e.target.value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    } else if (!inputRefs.current.find((b) => !b.value)) {
      handleSubmit();
    }
  };

  const handleKeyUp = (e, index) => {
    if (e.code === "Backspace" && index !== 0) {
      inputRefs.current[index - 1].focus();
      inputRefs.current[index - 1].value = '';
    }
  };

  const forward = () => {
    store.modalStore.close();
    if (redirect) navigate(redirect);
    if (afterOtpValidated) afterOtpValidated();
  };

  return (
      <div className={formatedClasses(Styles, "wrapper")}>
        <div>
          <h3 className="font-normal mb-3">Verification</h3>
          <p className="color-4 my-3">Enter the verification code!</p>
          <p className="color-4 mb-3 pb-5">Code Sent via SMS</p>
          <div className={formatedClasses(Styles, "container-input mx-auto")}>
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
        <div className="flex flex-column justify-between mt-6 pt-5">
          <div className="name flex justify-center flex-column items-center mt-5">
            <AuthButton
                disabled={verificationMutation.isPending}
                type="button"
                clicked={handleSubmit}
                text="Verify"
            />
            <ResendTimer handleResend={sendOtpCode} />
          </div>
        </div>
        {window.location.host === "localhost:3000" && (
            <button className="mt-3 text-base" onClick={forward}>
              Forward
            </button>
        )}
      </div>
  );
});