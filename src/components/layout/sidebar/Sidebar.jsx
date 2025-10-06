import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./sidebar.module.css";
import SidebarFooter from "./SidebarFooter";
import SidebarHeader from "./SidebarHeader";
import SidebarLinks from "./SidebarLinks";

export default function Sidebar({ visibiliy, CloseSidebar }) {
  return (
    <nav
        style={{ zIndex: 9999 }}
      className={formatedClasses(
        Styles,
        `menue ${!visibiliy ? "close" : null}`
      )}
    >
      <div>
        <SidebarHeader CloseSidebar={CloseSidebar} />
        <SidebarLinks CloseSidebar={CloseSidebar} />
      </div>

      <SidebarFooter />
    </nav>
  );
}
