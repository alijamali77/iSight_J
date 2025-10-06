import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useStore } from "../../app/stores/store";
import { formatedClasses } from "../../app/utilities/styleFotmatter";
import Header from "./header/Header";
import Stlyes from "./layout.module.css";
import Notifications from "./notifications/Notifications";
import Sidebar from "./sidebar/Sidebar";

export default observer(function Layout() {
  const store = useStore();
  const [showNotifications, setShowNotifications] = useState(false);

  const changeSidebarVisibility = (value) => {
    store.commonStore.setShowSidebar(value);
  };

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    store.commonStore.setRegion("All");
    store.commonStore.setSearchText("");
    store.commonStore.setProvince('');
    store.commonStore.setCity('');
    store.commonStore.setSelectAll(false);

    if(store.accountStore.userDetails.forcePasswordChange){
      toast.warning('Your password must be changed')
      navigate('/change-password/force');
    }
    
  }, [location]);

  return (
    <div>
      <Sidebar
        visibiliy={store.commonStore.showSidebar}
        CloseSidebar={() => store.commonStore.setShowSidebar(false)}
      />
      <div
        className={formatedClasses(
          Stlyes,
          `body-wrapper ${!store.commonStore.showSidebar ? "expend" : null}`
        )}
      >
        <Header
          setNotificationsVisibility={setShowNotifications}
          sidebarClosed={store.commonStore.showSidebar}
          setOpenSidebar={changeSidebarVisibility}
        />
        <Outlet />

        <Notifications
          visibility={showNotifications}
          HideNotifications={() => setShowNotifications(false)}
        />
      </div>
    </div>
  );
});
