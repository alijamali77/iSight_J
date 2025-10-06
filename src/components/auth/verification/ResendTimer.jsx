import React, { useEffect, useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./validateOtp.module.css";
export default function ResendTimer({ handleResend }) {
    const initialTime = 60;
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const formatTime = (seconds) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? "0" : ""}${remainingSeconds}`;
    };
    const Resend = () => {
        if (timeLeft > 0) return;
        handleResend();
        setTimeLeft(initialTime);
    };
    useEffect(() => {
        if (timeLeft <= 0) return;
        const intervalId = setInterval(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);
        return () => clearInterval(intervalId);
    }, [timeLeft]);
    return (
        <div className={formatedClasses(Styles, "message flex-center")}>
            <p>
        <span
            className={`ml-2 text-base ${timeLeft > 0 ? "" : "pointer color-9"}`}
            onClick={Resend}
        >
          Resend SMS
          <span className="color-9 text-sm">
            {timeLeft > 0 ? " in " + formatTime(timeLeft) : null}
          </span>
        </span>
            </p>
        </div>
    );
}