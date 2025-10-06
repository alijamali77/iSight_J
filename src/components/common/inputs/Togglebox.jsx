import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./togglebox.module.css";

export default function Togglebox({ label, clicked, active }) {
  return (
    <div
      className={formatedClasses(
        Styles,
        `checkbox-container gap-1  rounded-2 py-3 w-full ${
          active ? "active" : ""
        }`
      )}
      onClick={clicked}
    >
      <p className="flex-child-0 text-lg">{label}</p>
      <div className={formatedClasses(Styles, "togle-container")}>
        <input
          value={active}
          checked={active}
          onChange={clicked}
          type="checkbox"
          id="toggle"
        />
      </div>
    </div>
  );
}
