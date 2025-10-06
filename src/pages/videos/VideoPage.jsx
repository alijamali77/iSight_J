import React from "react";
import { useParams } from "react-router-dom";

export default function VideoPage() {
  const { url } = useParams();
  const decodedUrl = decodeURIComponent(url);

  const getVideoType = (url) => {
    const extension = url.split(".").pop().toLowerCase();
    const typeMap = {
      mp4: "video/mp4",
      avi: "video/x-msvideo", // نوع صحیح برای فایل‌های AVI
    };
    return typeMap[extension] || "video/mp4";
  };

  return (
    <div className="h-screen w-screen flex flex-col justify-center items-center gap-5">
      <div style={{ width: "calc(200px + 15vw)", height: "calc(130px + 8vw)" }}>
        <video controls width="100%" height="100%">
          <source src={decodedUrl} type={getVideoType(decodedUrl)} />
          Your browser does not support the video tag.
        </video>
      </div>
      <div
        style={{ width: "calc(200px + 15vw)" }}
        className="flex justify-between items-center"
      >
        <p
          onClick={() => window.history.back()}
          className="p-3 px-10 bg-light-gray rounded-2 pointer"
        >
          Back
        </p>
        <a href={decodedUrl} className="p-3 bg-blue rounded-4" download>
          Download
        </a>
      </div>
    </div>
  );
}
