import { useField } from "formik";
import React from "react";

export default function CustomRadiobox({ label, options, name }) {
  const [field, meta, helpers] = useField(name);

  return (
    <div>
      <h3 className="font-medium color-4 text-lg">{label}</h3>
      <ul className="mt-3 flex border rounded-7 w-full divide-x-1 bg-gray overflow-hidden">
        {options.map((item) => (
          <li
           key={item}
            className={`w-full border-r py-3 text-center pointer select-none text-base font-bold ${
              item.value === field.value ? "bg-yellow text-black" : "text-gray"
            }`}
            onClick={() => helpers.setValue(item.value)}
          >
            {item.text}
          </li>
        ))}
      </ul>
      {meta.touched && meta.error && (
        <div className="text-red text-xs">{meta.error}</div>
      )}
    </div>
  );
}
