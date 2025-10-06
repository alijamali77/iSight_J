import React from "react";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import Styles from "./layout.module.css";

export default function HamburgerBtn({ onClick, isHeaderBtn, hidden }) {
  return (
    <button
      className={formatedClasses(
        Styles,
        `hamburger-btn ${isHeaderBtn ? "header-btn" : null} ${
          hidden ? "hidden" : null
        }`
      )}
      onClick={onClick}
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <span key={index} className={formatedClasses(Styles, "hamburger-btn-line")}></span>
      ))}
    </button>
  );
}
