import { observer } from "mobx-react-lite";
import { store } from "../../../app/stores/store";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./sidebar.module.css";
import SidebarLinkDropdown from "./SidebarLinkDropdown";
import SidebarLinkItem from "./SidebarLinkItem";

export default observer(function SidebarLinks({ CloseSidebar }) {
    const hrefPrefix = "/admin";

    // list of required permissions
    const requiredUserPermissions = [
        "AddMobileUser",
        "EditMobileUser",
        "DeleteMobileUser",
        "AddWebUser",
        "EditWebUser",
        "DeleteWebUser"
    ];

    const elements = [
        {
            title: "Dashboard",
            href: "/dashboard",
            icon: "icon-sidebar-dashboard",
            visibility: store.accountStore.userDetails.permissions.includes("Dashboard"),
        },
        {
            title: "Alarm Dashboard",
            href: "/alarms",
            icon: "icon-sidebar-alarms",
            visibility: store.accountStore.userDetails.permissions.includes("AlarmMonitoring"),
        },
        {
            title: "Map View",
            href: "/map",
            icon: "icon-sidebar-map-view",
            visibility: store.accountStore.userDetails.permissions.includes("MapView"),
        },
        {
            title: "Site Management",
            href: "/sites",
            icon: "icon-sidebar-sites",
            visibility: store.accountStore.userDetails.permissions.includes("SiteReport") || true,
        },
        {
            title: "Reports",
            href: "/reports",
            icon: "icon-sidebar-reports",
            visibility:
                store.accountStore.userDetails.permissions.includes("SiteReport") ||
                store.accountStore.userDetails.permissions.includes("NotificationReport"),
            childs: [
                {
                    title: "Alarms",
                    href: "/sites",
                    visibility: store.accountStore.userDetails.permissions.includes("SiteReport"),
                },
                {
                    title: "Notifications",
                    href: "/notifications",
                    visibility: store.accountStore.userDetails.permissions.includes("NotificationReport"),
                },
            ],
        },
        {
            title: "Missions",
            href: "/missions",
            icon: "icon-sidebar-missions",
            visibility: store.accountStore.userDetails.permissions.includes("MissionReport"),
        },
        {
            title: "Users and Group",
            href: "/users",
            icon: "icon-sidebar-users",
            visibility:
                store.accountStore.userDetails.permissions.includes("UserReport") &&
                requiredUserPermissions.some(permission =>
                    store.accountStore.userDetails.permissions.includes(permission)
                ),
        },
    ];

    const AutoCloser = () => {
        if (window.innerWidth <= 1200) {
            CloseSidebar();
        }
    };

    return (
        <ul className={formatedClasses(Styles, "sidebar-links")}>
            {elements
                .filter((b) => b.visibility)
                .map((item, index) =>
                    item.childs ? (
                        <SidebarLinkDropdown
                            item={item}
                            link={hrefPrefix + item.href}
                            key={index}
                        />
                    ) : (
                        <SidebarLinkItem
                            item={item}
                            link={hrefPrefix + item.href}
                            key={index}
                            clicked={AutoCloser}
                        />
                    )
                )}
        </ul>
    );
});