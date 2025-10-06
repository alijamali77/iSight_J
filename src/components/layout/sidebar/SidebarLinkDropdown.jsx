import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./sidebar.module.css";
import SidebarLinkItem from "./SidebarLinkItem";

export default function SidebarLinkDropdown({ item , link }) {
  const location = useLocation();
  const [open, setOpen] = useState(location.pathname.startsWith(link));

  useEffect(()=>{
    setOpen(location.pathname.startsWith(link))
  } , [link, location.pathname])

  return (
    <li
      key={item.title}
      className={formatedClasses(
        Styles,
        `sidebar-links-item ${open ? 'dropdown' : null} ${
            link === location.pathname ? "active" : null
        }`
      )}
    >
      <div
        onClick={() => setOpen(!open)}
        className={formatedClasses(
          Styles,
          "flex select-none justify-between items-center gap-1 sidebar-links-item-content"
        )}
      >
        <div className="flex gap-3">
          <svg width="16px" height="16px">
            <use href={`#${item.icon}`}></use>
          </svg>
          <span className="color-4">{item.title}</span>
        </div>
        <svg width="16px" height="16px">
          <use href="#icon-arrow-down"></use>
        </svg>
      </div>
      <ul className={formatedClasses(Styles, `sidebar-links-item-list ${open ? 'open' : null}`)}>
        {item.childs.filter(item=>item.visibility).map((child, index) => (
          <SidebarLinkItem item={child} link={link + child.href} key={index} />
        ))}
      </ul>
    </li>
  );
}
