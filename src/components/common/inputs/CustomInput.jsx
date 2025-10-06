import { ErrorMessage, Field, useField } from "formik";
import { useEffect, useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./customeInput.module.css";

export default function CustomInput({
  label,
  placeholder,
  icon,
  name,
  type = "text",
  errors,
  touched,
  value,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [field, meta, helpers] = useField(name);

  useEffect(() => {
    if (value && value !== field.value) {
      helpers.setValue(value);
    }
    
  }, [value, helpers, field.value]);
  return (
    <div>
      <div className="relative">
        <Field
          type={showPassword ? "text" : type}
          id={`input-${label}`}
          className={formatedClasses(Styles, "input text-sm border")}
          placeholder={placeholder}
          name={name}
        />

        <label
          className={formatedClasses(Styles, "input-label text-lg")}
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

      {touched[name] && errors[name] && (
        <ErrorMessage name={name} component="p" className="text-red text-xs" />
      )}
    </div>
  );
}
