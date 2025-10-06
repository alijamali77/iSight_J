import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./checkbox.module.css";

export default function Checkbox({label , clicked , active , disabled}) {
  return (
    <div
      className={formatedClasses(Styles , `checkbox-container border gap-1  rounded-2 py-3 w-full ${disabled ? 'disabled' : ''} ${active ? 'active' : ''}`)}
      onClick={disabled ? null : clicked}
    >
      <div
        className={formatedClasses(Styles , "check-cube border center h-5  items-center flex flex-child-0")}
      >
        <svg
          width="11"
          height="8"
          viewBox="0 0 11 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 4.33L3.83 7.16L9.5 1.5"
            stroke="#18191B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p className="flex-child-0 text-base">{label}</p>
    </div>
  );
}
