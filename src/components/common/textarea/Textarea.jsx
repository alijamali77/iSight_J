export default function  ({ label, placeHolder }) {
  return (
    <div className="flex flex-column text-base w-full gap-4 ">
      <p className="font-medium color-4 text-base">{label}</p>
      <textarea
        className="  w-full  rounded-4 border-D py-3 px-4"
        style={{ height: "calc(0.8vw + 88.8px) " }}
        placeholder={placeHolder}
      ></textarea>
    </div>
  );
}
