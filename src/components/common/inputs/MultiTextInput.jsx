import { useField } from "formik";
import { useRef, useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./multiTextInput.module.css";

export default function MultiTextInput({ label, placeholder, name }) {
  const [field, meta, helpers] = useField(name);
  const inputRef = useRef();
  const [error, setError] = useState("");

  const addValue = () => {
    const value = inputRef.current.value.trim();
    if (value && !field.value.includes(value) && value.length <= 20) {
      helpers.setValue([...field.value, value]);
      inputRef.current.value = "";
      setError("");
    } else if (!value) {
      setError("Input cannot be empty");
    } else if (field.value.includes(value)) {
      setError("This name is already added");
    } else if (value.length > 20) {
      setError("Name cannot exceed 20 characters");
    }
  };

  return (
      <div className="mt-3 w-full relative">
        <div className="text-base w-full p-4 justify-between items-center flex border rounded-3">
          <div
              className={formatedClasses(
                  Styles,
                  "box-Members color-B flex-column flex gap-2 w-full"
              )}
          >
            <label
                className={formatedClasses(
                    Styles,
                    "label-site-ID text-sm color-4 px-2"
                )}
            >
              {label}
            </label>
            <div className="flex flex-wrap gap-2">
              {field.value.map((item) => (
                  <div
                      key={item}
                      onClick={() =>
                          helpers.setValue(field.value.filter((value) => value !== item))
                      }
                      className={formatedClasses(
                          Styles,
                          "bg-1-4 px-4 py-3 flex gap-1 text-base rounded-2 mt-1 pointer w-max-content"
                      )}
                  >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                          d="M17.5 4.98307C14.725 4.70807 11.9333 4.56641 9.15 4.56641C7.5 4.56641 5.85 4.64974 4.2 4.81641L2.5 4.98307"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      ></path>
                      <path
                          d="M7.0835 4.14102L7.26683 3.04935C7.40016 2.25768 7.50016 1.66602 8.9085 1.66602H11.0918C12.5002 1.66602 12.6085 2.29102 12.7335 3.05768L12.9168 4.14102"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      ></path>
                      <path
                          d="M15.7082 7.61719L15.1665 16.0089C15.0748 17.3172 14.9998 18.3339 12.6748 18.3339H7.32484C4.99984 18.3339 4.92484 17.3172 4.83317 16.0089L4.2915 7.61719"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      ></path>
                      <path
                          d="M8.6084 13.75H11.3834"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      ></path>
                      <path
                          d="M7.9165 10.416H12.0832"
                          stroke="#44474B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                      ></path>
                    </svg>
                    <p className="color-4">{item}</p>
                  </div>
              ))}
            </div>
            <input
                placeholder={`${placeholder} ${field.value.length + 1}`}
                className={formatedClasses(
                    Styles,
                    "IutputName w-full px-4 py-2 border-none text-base"
                )}
                ref={inputRef}
                maxLength={20}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addValue();
                  }
                }}
            />
          </div>
          <div className="flex items-center gap-1 mr-4" onClick={addValue}>
            <div className="border border-black pointer rounded-full p-3 items-center color-9 center flex">
              <svg className="w-6 h-6 stroke-gray">
                <use href="#icon-plus"></use>
              </svg>
            </div>
          </div>
        </div>
        <p className="color-4 text-xs p-3">Press + or Enter to Add</p>
        {error && <p className="color-red text-xs p-3">{error}</p>}
        {meta.error && meta.touched && (
            <p className="color-red text-xs p-3">{meta.error}</p>
        )}
      </div>
  );
}