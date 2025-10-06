import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation
} from "react-router-dom";
import { store } from "../app/stores/store";
import GloablModal from "../components/common/modals/GloablModal";
import Layout from "../components/layout/Layout";
import AlarmDashboardView from "../pages/alarms/AlarmDashboardView";
import AuthWrapper from "../pages/auth/AuthWrapper";
import ForgetPasswordChangePasswordPage from "../pages/auth/forgetPassword/ForgetPasswordChangePasswordPage";
import ForgetPasswordPage from "../pages/auth/forgetPassword/ForgetPasswordPage";
import ForgetPasswordVerificationPage from "../pages/auth/forgetPassword/ForgetPasswordVerificationPage";
import LoginPage from "../pages/auth/login/LoginPage";
import VerificationPage from "../pages/auth/verification/VerificationPage";
import DashboardView from "../pages/dashboard/DashboardView";
import MapView from "../pages/map/MapView";
import MissionsView from "../pages/missions/MissionsView";
import CreateNewMission from "../pages/missions/commands/CreateNewMission";
import UpdateMission from "../pages/missions/commands/UpdateMission";
import ReportLayout from "../pages/report/ReportLayout";
import ReportMissionView from "../pages/report/missions/ReportMissionView";
import ReportNotificationView from "../pages/report/notifications/ReportNotificationView";
import ReportSiteActiveAlarms from "../pages/report/sites/ReportSiteActiveAlarms";
import ReportSiteView from "../pages/report/sites/ReportSiteView";
import ReportSiteWithComment from "../pages/report/sites/ReportSiteWithComment";
import ReportSiteWithoutComment from "../pages/report/sites/ReportSiteWithoutComment";
import SiteView from "../pages/sites/SiteView";
import CreateSite from "../pages/sites/create/CreateNewSite";
import SiteDetailsView from "../pages/sites/details/SiteDetailsView";
import UpdateSite from "../pages/sites/update/UpdateSite";
import UserView from "../pages/users/UserPage";
import CreateNewGroup from "../pages/users/groups/CreateNewGroup";
import UpdateGroup from "../pages/users/groups/UpdateGroup";
import CreateNewUser from "../pages/users/operations/CreateNewUser";
import UpdateUser from "../pages/users/operations/UpdateUser";
import VideoPage from "../pages/videos/VideoPage";
import Forbidden from "../pages/exception-routes/Forbidden";
import NotFound from "../pages/exception-routes/NotFound";
import ServerError from "../pages/exception-routes/ServerError";

// listens for route changes and resets pagination
function RouteListener() {
  const location = useLocation();
  useEffect(() => {
    store.commonStore.changePage(1);
  }, [location.pathname]);
  return null;
}

export default observer(function AppRouter() {
  return (
      <Router>
        <RouteListener />
        {store.modalStore.isOpen && <GloablModal />}
        <Routes>
          <Route path="/" element={<AuthWrapper />}>
            <Route index element={<LoginPage />} />
            <Route path="verification" element={<VerificationPage />} />
            <Route path="forget-password" element={<ForgetPasswordPage />} />
            <Route
                path="forget-password-verification"
                element={<ForgetPasswordVerificationPage />}
            />
            <Route
                path="change-password/:type"
                element={<ForgetPasswordChangePasswordPage />}
            />
          </Route>
          <Route path="/group/create" element={<CreateNewGroup />} />
          <Route path="/group/update/:id" element={<UpdateGroup />} />
          <Route path="/users/create" element={<CreateNewUser />} />
          <Route path="/users/update/:id" element={<UpdateUser />} />
          <Route path="/admin" element={<Layout />}>
            <Route path="dashboard" element={<DashboardView />} />
            <Route path="alarms" element={<AlarmDashboardView />} />
            <Route path="map" element={<MapView />} />
            <Route path="missions" element={<MissionsView />} />
            <Route
                path="sites/details/:id"
                element={<SiteDetailsView />}
            />
            <Route path="sites" element={<SiteView />} />
            <Route path="reports" element={<ReportLayout />}>
              <Route
                  path="missions"
                  element={<ReportMissionView />}
              />
              <Route path="sites" element={<ReportSiteView />}>
                <Route
                    index
                    element={<Navigate to="activeAlarms" replace />}
                />
                <Route
                    path="activeAlarms"
                    element={<ReportSiteActiveAlarms />}
                />
                <Route
                    path="withoutComment"
                    element={<ReportSiteWithoutComment />}
                />
                <Route
                    path="withComment"
                    element={<ReportSiteWithComment />}
                />
              </Route>
              <Route
                  path="notifications"
                  element={<ReportNotificationView />}
              />
            </Route>
            <Route path="users" element={<UserView />} />
          </Route>
          <Route path="/sites/create" element={<CreateSite />} />
          <Route path="/sites/update/:id" element={<UpdateSite />} />
          <Route
              path="/mission/create"
              element={<CreateNewMission />}
          />
          <Route
              path="/mission/update/:id"
              element={<UpdateMission />}
          />
          <Route path="/video/:url" element={<VideoPage />} />
          <Route path="/403" element={<Forbidden />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="/500" element={<ServerError />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
  );
});
