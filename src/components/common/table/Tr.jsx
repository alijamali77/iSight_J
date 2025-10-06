import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./table.module.css";
export default function Tr({ isHeader, children , className }) {
  return <tr className={formatedClasses(Styles , `table-tr ${isHeader ? "bg-gray" : null} ${className ?? ''}`)}>{children}</tr>;
}
