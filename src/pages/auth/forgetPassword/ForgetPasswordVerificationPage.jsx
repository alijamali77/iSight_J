import { useMutation } from "@tanstack/react-query";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import agent from "../../../app/agent";
import { useStore } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import AuthButton from "../../../components/auth/button/AuthButton";
import AuthHeader from "../../../components/auth/header/AuthHeader";
import VerificationInput from "../../../components/auth/input/VerificationInput";
import Styles from "../auth.module.css";

const validationSchema = Yup.object({
  emailOrPhone: Yup.string().required(),
});

export default function ForgetPasswordVerificationPage() {
  const inputRefs = useRef([]);
  const { accountStore } = useStore();
  const navigate = useNavigate();

  const forgetPasswordVerificationMutation = useMutation({
    mutationFn: (model) => agent.account.forgetPasswordValidation(model),
    onSuccess: (data) => {
      accountStore.setToken(data?.Body?.Token);
      navigate("/change-password/forget");
    },
  });

  const handleSubmit = () => {
    let verificationCode = "";
    inputRefs.current.forEach((inp) => (verificationCode += inp.value));
    forgetPasswordVerificationMutation.mutate({
      verificationCode: verificationCode,
    });
  };

  const handleChange = (e, index) => {
    if (e.target.value.length === 1 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    } else {
      if (!inputRefs.current.find((b) => !b.value)) handleSubmit();
    }
  };

  const handleKeyUp = (e, index) => {
    if (e.code === "Backspace" && index !== 0) {
      inputRefs.current[index - 1].focus();
      inputRefs.current[index - 1].value = "";
    }
  };

  return (
    <div className={Styles.wrapper} style={{ marginTop: "-15px" }}>
      <div>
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
      </div>

      <div>
        <AuthButton
          disabled={forgetPasswordVerificationMutation.isPending}
          type="button"
          clicked={handleSubmit}
          text="Confirm"
        />
        <div className={formatedClasses(Styles, "message flex-center")}>
          <p>
            <span>Powered By </span>
            Nirooye Gharb Co.
          </p>
        </div>
      </div>
    </div>
  );
}
