import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../app/stores/store";
import { getRelativeTime } from "../../../app/utilities/datetimeUtility";
import CloseBtn from "../buttons/CloseBtn";

export default observer(function CommentsModal() {
  const { commentStore } = useStore();

  return (
    <div
      className="fixed bottom-0 z-index-20 left-0 w-full h-screen pt-5 flex justify-center items-center md:items-end"
      style={{ background: "rgba(0,0,0,.5)", backdropFilter: "blur(3px)" }}
    >
      <div className="bg-white p-7 rounded-5 " style={{width : 'min(750px , 100%)'}}>
        <div className="flex items-center gap-3 mb-5">
          <CloseBtn clicked={() => commentStore.setIsOpen(false)} />
          <h2>Comments</h2>
        </div>
        <ul className="divide-bottom">
          {commentStore.data?.map((item, index) => (
            <li className="py-3">
              <div
                key={item}
                className="flex pb-2 justify-between items-center"
              >
                <p className="text-base">{item.firstname} {item.lastname}</p>
                <p className="text-xs text-gray">{getRelativeTime(item.createAt)}</p>
              </div>
              <p className="leading-8 color-4">
                {item.content}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});
