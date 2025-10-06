import React from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import IconIrancellMini from "../../icons/IconIrancellMini";
import HamburgerBtn from "../HamburgerBtn";
import Styles from "./sidebar.module.css";

export default function SidebarHeader({ CloseSidebar }) {
  return (
    <div
      className={formatedClasses(
        Styles,
        `sidebar-header`
      )}
    >
      <div className="flex items-center gap-3">
        <HamburgerBtn isHeaderBtn={false} onClick={CloseSidebar} />
        <p className="text-sm">Irancell</p>
      </div>

      <div className={formatedClasses(Styles, "sidebar-header--logo")}>
        <IconIrancellMini/>
      </div>
    </div>
  );
}
