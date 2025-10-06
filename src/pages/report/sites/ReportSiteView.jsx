import { observer } from "mobx-react-lite";
import { useLayoutEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { store } from "../../../app/stores/store";
import TableFilters from "../../../components/common/table/TableFilters";
import TablePages from "../../../components/common/table/TablePages";
import Pagination from "../../../components/utility/Pagination";

export default observer(function ReportMissionView() {
  const pages = [
    {
      title: "Active Alarms",
      link: "/reports/sites/activeAlarms",
    },
    { title: "Closed Alarm/With Comment", link: "/reports/sites/withComment" },
    { title: "Closed Alarm/Without Comment", link: "/reports/sites/withoutComment" },
  ];

  const filters = [
    { title: "All", active: true },
    { title: "R1", active: false },
    { title: "R2", active: false },
    { title: "R3", active: false },
    { title: "R4", active: false },
    { title: "R5", active: false },
    { title: "R6", active: false },
    { title: "R7", active: false },
    { title: "R8", active: false },
    { title: "R9", active: false },
    { title: "R10", active: false },
  ];

  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!store.accountStore.userDetails.permissions.includes("SiteReport"))
      navigate("/403");
  }, []);
  return (
    <section className="mt-6 bg-white rounded-5 overflow-hidden">
      <TablePages items={pages} />
      <TableFilters filters={filters} />
      <Outlet />
      <Pagination />
    </section>
  );
});
