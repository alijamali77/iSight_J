import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./table.module.css";

export default function TablePages({
  items,
  showAdd,
  clicked = null,
  active = null,
  handleClickAddIcon,
  operations = {
    delete: false,
    update: false,
  },
}) {
  const location = useLocation();
  const [showOperations, setShowOperations] = useState();

  useEffect(() => {
    const handleClickOutside = () => {
      setShowOperations(false);
    };

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  const OpenOperations = (e, value) => {
    e.preventDefault();
    setShowOperations(value);
  };

  return (
    <ul className="flex text-lg font-medium color-B border-b buttom gap-1 overflow-x-auto whitespace-nowrap">
      {items?.map((item) => (
        <li
          onMouseEnter={(e) => OpenOperations(e, item.title)}
          onMouseLeave={(e) => OpenOperations(e, null)}
          key={item.title}
          className={formatedClasses(
            Styles,
            "relative z-index-10 filter-item"
          )}
        >
          {item.link && (
            <Link
              className={formatedClasses(
                Styles,
                `table-pages-item pointer text-base select-none ${
                  location.pathname.endsWith(item.link)
                    ? "border-b border-primary-25 text-primary-25 "
                    : null
                }`
              )}
              to={`/admin${item.link}`}
              key={item.value}
            >
              {item.title}
            </Link>
          )}
          {item.value && (
            <p
              onClick={() => clicked(item.value)}
              className={formatedClasses(
                Styles,
                `table-pages-item pointer text-base select-none ${
                  active === item.value
                    ? "border-b border-primary-25 text-primary-25 "
                    : null
                }`
              )}
              key={item.value}
            >
              {item.title}
            </p>
          )}
          {(operations.delete || operations.update) && (
            <div
              className={formatedClasses(
                Styles,
                "table-filter-operations z-index-10 absolute left-half -translate-x-half top-full w-max-content h-max-content "
              )}
            >
              <div className="flex gap-0 rounded-1 overflow-hidden border pointer">
                <span
                  className={formatedClasses(
                    Styles,
                    "table-filter-operations-tri bg-dark-gray"
                  )}
                ></span>
                {operations.update && (
                  <div
                    onClick={() => operations.update(item.value)}
                    className="w-full z-index-10 text-primary-40 py-2 px-4 text-sm bg-dark-gray select-none"
                  >
                    <svg className="w-5 h-5">
                      <use href="#icon-color-edit"></use>
                    </svg>
                  </div>
                )}
                {operations.delete && (
                  <div
                    onClick={() => operations.delete(item.value)}
                    className="w-full z-index-10 text-red py-2 px-4 text-sm bg-dark-gray select-none"
                  >
                    <svg className="w-5 h-5">
                      <use href="#icon-color-trash"></use>
                    </svg>
                  </div>
                )}
              </div>
            </div>
          )}
        </li>
      ))}
      {/* {showAdd && (
        <li className="ml-auto flex items-center">
          <div
            onClick={handleClickAddIcon}
            className="flex items-center rounded-5 border sticky-add-group pointer hover:bg-gray h-10 p-2 sticky right-0 bg-white z-20"
          >
            <svg width="24" height="24">
              <use href="#icon-plus"></use>
            </svg>
            <p className="flex justify-center items-center" style={{ color: '#000' }}> Add group</p>
          </div>
        </li>
        
      )} */}

         {showAdd && (
        <li className="mx-5 px-2 flex items-center ">
         <div
            onClick={handleClickAddIcon}
            className="flex items-center rounded-5 border pointer hover:bg-gray h-10 p-2 s bg-white"
          >
            <svg width="24" height="24">
              <use href="#icon-plus"></use>
            </svg>
            <p className="flex justify-center items-center" style={{ color: '#000' }}> Add group</p>
          </div>
        </li>
        )}
      
    </ul>
  );
}