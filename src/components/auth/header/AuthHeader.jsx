import { useLocation } from "react-router-dom";
import Styles from "./authHeader.module.css";
export default function AuthHeader() {
  const location = useLocation();
  return (
    <div className={Styles["auth-header"]}>
      <h3>
        {location.pathname.includes("forget-password-verification")
          ? "Forget Password Verification"
          : location.pathname.includes("forget-password")
          ? "Forget Password"
          : location.pathname.includes("change-password")
          ? "Change Password"
          : "Login to iSight"}
      </h3>
      <p>
        {location.pathname.includes("forget-password-verification")
          ? "Enter the OTP number to continue!"
          : location.pathname.includes("change-password")
          ? ""
          : "Confirm text fields to get verification code!"}
      </p>
    </div>
  );
}
