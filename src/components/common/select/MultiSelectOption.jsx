import { ErrorMessage, Field } from "formik";
import { useEffect, useRef, useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./selectOptions.module.css";
export default function MulitiSelectOption({
  label,
  placeHolder,
  options,
  name,
  errors,
  touched,
  handleChange,
  canSelectAll = true,
  handleSelectAll,
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <>
      <Field name={name}>
        {({ field, form }) => {
          const handleSelect = (value) => {
            if (field.value.includes(value))
              form.setFieldValue(
                name,
                field.value.filter((item) => item !== value)
              );
            else form.setFieldValue(name, [...field.value, value]);
            if (handleChange) handleChange(field.value);
          };

          return (
            <div
              className={formatedClasses(
                Styles,
                `select-container rounded-3 ${open ? "open" : ""}`
              )}
              ref={dropdownRef}
            >
              <div
                onClick={() => setOpen(!open)}
                className={formatedClasses(
                  Styles,
                  "select-container-btn h-full"
                )}
                type="button"
              >
                <label
                  className={formatedClasses(
                    Styles,
                    "label-site-ID color-4 text-lg px-2"
                  )}
                >
                  {label}
                </label>
                <span
                  className={formatedClasses(Styles , `selected-item-box color-4 px-6 text-gray text-sm select-none flex flex-wrap gap-2 py-5`)}
                >
                  {field?.value?.length === 0
                    ? placeHolder
                    : field?.value?.map((value) => (
                        <span className="bg-light-gray px-2 rounded-1 ml-1">
                          {options?.find((opt) => opt.value === value)?.text}
                        </span>
                      ))}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M16.6004 7.45703L11.1671 12.8904C10.5254 13.532 9.47539 13.532 8.83372 12.8904L3.40039 7.45703"
                    stroke="#18191B"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {open && (
                <ul className={formatedClasses(Styles, `select-list pointer`)}>
                  {canSelectAll && (
                    <li
                      className={formatedClasses(
                        Styles,
                        `select-item ${
                          field.value.length === options?.length
                            ? "bg-primary-50 active"
                            : null
                        }`
                      )}
                      onClick={() => {
                        if (field.value.length === options?.length)
                          form.setFieldValue(name, []);
                        else {
                          form.setFieldValue(
                            name,
                            options?.map((opt) => opt.value)
                          );

                          if (handleSelectAll) handleSelectAll(field.value);
                        }
                      }}
                    >
                      All
                    </li>
                  )}
                  {options?.map((opt) => (
                    <li
                      key={opt.value}
                      className={formatedClasses(
                        Styles,
                        `select-item ${
                          field.value.includes(opt.value)
                            ? "bg-primary-50 active"
                            : null
                        }`
                      )}
                      onClick={() => handleSelect(opt.value)}
                    >
                      {opt.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }}
      </Field>
      {touched[name] && errors[name] && (
        <ErrorMessage name={name} component="p" className="text-red text-xs" />
      )}
    </>
  );
}
