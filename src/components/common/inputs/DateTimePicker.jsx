import { ErrorMessage, useField } from "formik";
import { useEffect, useRef, useState } from "react";
import Datetime from "react-datetime";
import "react-datetime/css/react-datetime.css";

export default function DateTimePicker({ placeholder, name }) {
  const [field, meta, helpers] = useField(name);
  const [isOpen, setIsOpen] = useState(false);
  const datetimeRef = useRef();

  
  const handleChange = (value) => {
    helpers.setValue(value);
    // console.log(field.value);
    
  };

  const handleButtonClick = () => {
    setIsOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (datetimeRef.current && !datetimeRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayValue = field.value
    ? field.value.format("YYYY-MM-DD HH:mm")
    : placeholder;

  return (
    <div>
      <div
        ref={datetimeRef}
        className="border rounded-4 flex gap-3 items-center relative"
      >
        <svg className="w-5 h-5 absolute left-2 top-half -translate-y-half">
          <use href="#icon-timepicker"></use>
        </svg>
        <button
          onClick={handleButtonClick}
          type="button"
          className="text-base pl-9 w-full text-left color-4 h-full border-none py-3 rounded-4 "
        >
          {displayValue}
        </button>
        {isOpen && (
          <Datetime
            value={field.value}
            onChange={handleChange}
            dateFormat="YYYY-MM-DD"
            timeFormat="HH:mm"
            closeOnSelect={true}
            open={isOpen}
          />
        )}
      </div>
      {meta.touched && meta.error && (
        <ErrorMessage name={name} component="p" className="text-red text-xs" />
      )}
    </div>
  );
}
