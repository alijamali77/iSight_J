import React from "react";
import {formatedClasses} from "../../../app/utilities/styleFotmatter";
import Styles from "./sidebar.module.css";

export default function SidebarFooter() {
    return (
        <>
        <div className={formatedClasses(Styles, "sidebar-footer items-center")}>
            <img srcSet="/images/tower.png" alt=""/>
            <p className="font-12 items-center">
                <span className="font-12"> Powered By </span> Nirooye Gharb Co.
            </p>
        </div>
            <p className={"text-gray-200 text-sm pl-2"}>version 1.0.0</p>
        </>
    );
}
