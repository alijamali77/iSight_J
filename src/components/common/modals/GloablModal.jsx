import { observer } from "mobx-react-lite";
import React from "react";
import { useStore } from "../../../app/stores/store";
import CloseBtn from "../buttons/CloseBtn";

export default observer(function GloablModal() {
  const { modalStore } = useStore();

  return (
    <div
      className="fixed bottom-0 z-index-20 left-0 w-full h-screen pt-5 justify-center items-center"
      style={{ background: "rgba(0,0,0,.5)", backdropFilter: "blur(3px)", display:modalStore.isOpen ? 'flex' : 'none' }}
    >
      <div
        className="bg-white p-7 rounded-5 md:rounded-0 relative"
        style={{ width: `min(${modalStore?.styles?.maxWidth ?? '750px'} , 100%)` }}
      >
        <div className="flex items-center gap-3 mb-5">
          <CloseBtn clicked={() => modalStore.close()} />
          <h2 className="text-xl color-4">{modalStore.title}</h2>
        </div>
        {modalStore.body}
      </div>
    </div>
  );
})
