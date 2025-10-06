import { observer } from "mobx-react-lite";
import React, {
  useRef,
  useEffect,
  useState,
  useImperativeHandle,
  forwardRef,
} from "react";
import { useStore } from "../../../app/stores/store";
import { SlRefresh } from "react-icons/sl";

const TableSearchBox = forwardRef(function TableSearchBox(
  { placeHolder, onSearch, onRefresh, width },
  ref
) {
  const { commonStore } = useStore();
  const inputRef = useRef(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // آیکون رفرش بچرخه
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpinning((prev) => !prev);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // متد جستجو
  const applySearchFilter = () => {
    if (onSearch) {
      onSearch(commonStore.searchText);
    } else {
      commonStore.RefetchData();
    }
  };

  // متد پاک کردن سرچ
  const clearSearchFilter = () => {
    commonStore.setSearchText("");
    if (inputRef.current) inputRef.current.value = "";
    if (onSearch) {
      onSearch("");
    } else {
      commonStore.RefetchData();
    }
  };

  // اینتر بزنیم جستجو کنه
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      applySearchFilter();
    }
  };

  // دسترسی از بیرون (مثلاً MissionsFilter)
  useImperativeHandle(ref, () => ({
    applySearchFilter,
  }));

  return (
    <div className="items-center justify-between gap-2 flex">
      {/* دکمه رفرش */}
      <div
        onClick={onRefresh || (() => commonStore.RefetchData())}
        className="pointer rounded-full border border-gray-100"
      >
        <SlRefresh
          className={`text-[22px] text-gray-500 m-3 ${
            isSpinning ? "animate-spin" : ""
          }`}
        />
      </div>

      {/* باکس سرچ */}
      <div className="relative">
        <input
          type="search"
          className={`${width || "w-56"} h-10 px-4 rounded-4 border border-gray-300`}
          ref={inputRef}
          placeholder={placeHolder}
          value={commonStore.searchText}
          onChange={(e) => commonStore.setSearchText(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {commonStore.searchText && (
          <button
            onClick={clearSearchFilter}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
});

export default observer(TableSearchBox);
