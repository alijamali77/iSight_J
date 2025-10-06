import React from "react";
import { Link, useLocation } from "react-router-dom";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./sidebar.module.css";

export default function SidebarLinkItem({ item, link , clicked }) {
  const location = useLocation();

  return (
    <li
      key={item.title}
      className={formatedClasses(
        Styles,
        `sidebar-links-item ${
          location.pathname.startsWith(link) ? "active" : null
        }`
      )}
      onClick={clicked}
    >
      <Link
        to={link}
        className={formatedClasses(
          Styles,
          "flex gap-1 sidebar-links-item-content"
        )}
      >
        <svg width="16px" height="16px">
          <use href={`#${item.icon}`}></use>
        </svg>
        <span className="color-4">{item.title}</span>
      </Link>
    </li>
  );
}
