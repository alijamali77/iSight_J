import { useField } from "formik";

export default function TextareaField({ label, ...props }){
  const [field, meta] = useField(props);

  return (
    <div className="flex flex-column text-base w-full gap-4 ">
      <label className="font-medium color-4 text-lg" htmlFor={props.id || props.name}>{label}</label>
      <textarea
        {...field}
        {...props}
        className="  w-full  rounded-4 border text-base py-3 px-4"
      />
      {meta.touched && meta.error && (
        <div className="text-red text-xs">{meta.error}</div>
      )}
    </div>
  );
};
