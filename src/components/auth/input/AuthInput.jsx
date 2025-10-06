import { ErrorMessage, Field } from "formik";
import { useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./authInput.module.css";

export default function AuthInput({
  label,
  placeholder,
  icon,
  name,
  type = "text",
  errors,
  touched,
  className,
}) {
  const [showPassword, setShowPassword] = useState(false);

  const hasError = touched[name] && errors[name];

  const inputContainerClass =
    className && className.includes("mb") ? "" : hasError ? "mb-6" : "mb-12";

  return (
    <div className={inputContainerClass + " " + className}>
      <div className="relative">
        <Field
          type={showPassword ? "text" : type}
          id={`input-${label}`}
          className={formatedClasses(Styles, "input")}
          placeholder={placeholder}
          name={name}
        />
        <label
          className={formatedClasses(Styles, "input-label")}
          htmlFor={`input-${label}`}
        >
          {label}
        </label>
        <svg
          className={formatedClasses(Styles, "input-icon")}
          width="24"
          height="24"
        >
          <use href={`#${icon}`}></use>
        </svg>
        {type === "password" && (
          <svg
            onClick={() => setShowPassword(!showPassword)}
            className={formatedClasses(Styles, "eye")}
            width="24"
            height="24"
          >
            <use href={showPassword ? "#icon-eye-close" : "#icon-eye"}></use>
          </svg>
        )}
      </div>
      {hasError && (
        <ErrorMessage
          name={name}
          component="p"
          className={formatedClasses(Styles, "text-red text-xs w-input")}
        />
      )}
    </div>
  );
}
