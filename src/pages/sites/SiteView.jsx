import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import agent from "../../app/agent";
import { store, useStore } from "../../app/stores/store";
import { sortByPropertyNested } from "../../app/utilities/commonUtility";
import {
  getDate,
  getRelativeTime,
  getTime,
} from "../../app/utilities/datetimeUtility";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import CustomTable from "../../components/common/table/CustomTable";
import TableFilters from "../../components/common/table/TableFilters";
import Td from "../../components/common/table/Td";
import Th from "../../components/common/table/Th";
import Tr from "../../components/common/table/Tr";
import DashboardReports from "../../components/dashboard/DashboardReports";
import Pagination from "../../components/utility/Pagination";
import Alarms from "./Alarms";
import SiteFilters from "./SiteFilters";

const priorities = ["All", "P1", "P2", "P3", "P4"];

export default observer(function SiteView() {
  const { commonStore, modalStore } = useStore();

  const [selectedPriority, setSelectedPriority] = useState("All");
  const [data, setData] = useState(null);

  const computedData = useMemo(() => {
    const filteredData = !data
        ? []
        : sortByPropertyNested(
            data?.filter(
                (item) =>
                    (selectedPriority === "All" || item.priority === selectedPriority)
            ),
            commonStore.sortBy.property,
            commonStore.sortBy.order
        );
    return filteredData;
  }, [
    data,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
    selectedPriority,
  ]);

  const sitesMutation = useMutation({
    mutationFn: () => {
      return agent.isite.paginationSitesList(
          commonStore.pagination.currentPage,
          commonStore.pagination.size,
          commonStore.region === "All"
              ? null
              : commonStore.region.replace("R", ""),
          commonStore.province,
          commonStore.city,
          commonStore.searchText
      );
    },
    onSuccess: (response) => {
      setData(response.body.sites);
      commonStore.setPagination({
        currentPage: response.body.currentPage,
        totalPages: response.body.totalPage,
      });
    },
    onError: (error) => {
    },
  });

  const navigate = useNavigate();

  useEffect(() => {
    sitesMutation.mutate();
  }, [
    commonStore.pagination.currentPage,
    commonStore.region,
    commonStore.refetchData,
    commonStore.province,
    commonStore.city,
    commonStore.searchText,
  ]);

  const GoToDetails = (site) => {
    store.siteStore.setSelectedSite(site);
    navigate(`/admin/sites/details/${site.id}`);
  };

  const openDeleteOtpModal = (id) => {
    const removeGroupData = { className: "site", action: "D" };
    store.modalStore.open(
        <ValidateOtp
            request={removeGroupData}
            afterOtpValidated={() => deleteSite(id)}
        />
    );
  };

  const deleteMutation = useMutation({
    mutationFn: (id) => agent.isite.deleteSite(id),
    onSuccess: (response) => {
      Swal.fire("Deleted!", "The item has been deleted.", "success");
      sitesMutation.mutate();
    },
    onError: (error) => {
      Swal.fire("Error", error);
    },
  });

  const deleteSite = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this action!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      deleteMutation.mutate(id);
    } else {
      Swal.fire("Cancelled", "Your item is safe!", "error");
    }
  };

  const goToUpdateSite = (id) => {
    const updateSiteModal = { className: "site", action: "U" };
    store.modalStore.open(
        <ValidateOtp
            request={updateSiteModal}
            afterOtpValidated={() => navigate(`/sites/update/${id}`)}
        />,
        "",
        "",
        updateSiteModal,
        true
    );
  };

  return (
      <div className="pb-5">
        <DashboardReports />
        <SiteFilters />
        <section className="mt-6 bg-white rounded-5 overflow-hidden">
          <TableFilters />
          <CustomTable isLoading={sitesMutation.isPending} minWidth="900px">
            <thead>
            <Tr isHeader={true}>
              <Th
                  className={
                    store.commonStore.sortBy.property === "siteId"
                        ? "sorting"
                        : ""
                  }
                  width="30%"
              >
                <div className="flex items-center gap-2">
                  <span
                      style={{ fontSize: "12px" }}
                      className="w-7 h-7 flex justify-center items-center rounded-full border border-gray pointer select-none"
                      onClick={() =>
                          setSelectedPriority(
                              priorities[
                              (priorities.findIndex(
                                  (b) => b === selectedPriority
                              ) + 1) % priorities.length
                                  ]
                          )
                      }
                  >
                    {selectedPriority}
                  </span>
                  <span className="font-medium">Site Name</span>
                  <svg
                      width="16"
                      height="16"
                      className="pointer"
                      onClick={() => commonStore.setSortBy("siteId")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th className="not-sort" width="10%">
                <div className="flex items-center gap-3">
                  <span className="font-medium">Sensors</span>
                </div>
              </Th>
              <Th width="10%" className="text-left not-sort">
                <span> Master Code</span>
              </Th>
              <Th
                  className={
                    store.commonStore.sortBy.property === "cameraStatus"
                        ? "sorting"
                        : ""
                  }
                  width="20%"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">Camera Status</span>
                  <svg
                      width="16"
                      height="16"
                      className="pointer"
                      onClick={() => commonStore.setSortBy("cameraStatus")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th
                  className={
                    store.commonStore.sortBy.property === "isUp" ? "sorting" : ""
                  }
                  width="15%"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">Device Status</span>
                  <svg
                      width="16"
                      height="16"
                      className="pointer"
                      onClick={() => commonStore.setSortBy("isUp")}
                  >
                    <use href="#icon-arrow-down"></use>
                  </svg>
                </div>
              </Th>
              <Th
                  className={
                    store.commonStore.sortBy.property === "updateAt"
                        ? "sorting"
                        : ""
                  }
                  width="15%"
              >
                <div className="flex items-center gap-3">
                  <span className="font-medium">Last Update</span>
                  <svg
                      width="16"
                      height="16"
                      className="pointer"
                      onClick={() => commonStore.setSortBy("updateAt")}
                  >
                    <use href="#icon-arrow-down-2"></use>
                  </svg>
                </div>
              </Th>
            </Tr>
            </thead>
            <tbody>
            {sitesMutation.isPending &&
                Array.from({ length: 3 }).map((_, index) => (
                    <Tr key={index}>
                      {Array.from({ length: 6 }).map((_, index) => (
                          <Td key={index}></Td>
                      ))}
                    </Tr>
                ))}
            {!sitesMutation.isPending && (
                <>
              
                  {computedData?.map((item, index) => (
                      <Tr key={item.id}>
                        <Td>
                          <div className="justify-between flex gap-2 pr-4">
                           
                            <div
                                onClick={() => GoToDetails(item)}
                                className="leading-7 text-sm color-4 pointer flex items-center gap-2"
                            >
                          <span className="w-7 h-7 pt-1 rounded-full border text-2xs flex justify-center items-center flex-child-0">
                            {item.priority}
                          </span>
                              <span className="w-max-content flex-child-0">
                            {item.siteId} - {item.province} - {item.city}
                          </span>
                            </div>
                            {(store.accountStore.userDetails.permissions.includes(
                                    "EditSite"
                                ) ||
                                store.accountStore.userDetails.permissions.includes(
                                    "DeleteSite"
                                )) && (
                                <div className=" icon-maassge icon-show margin-block w-max-content">
                                  {store.accountStore.userDetails.permissions.includes(
                                      "EditSite"
                                  ) && (
                                      <svg
                                          className="pointer mr-3"
                                          width="20px"
                                          height="20px"
                                          onClick={() => goToUpdateSite(item.id)}
                                      >
                                        <use href="#icon-color-edit"></use>
                                      </svg>
                                  )}
                                  {store.accountStore.userDetails.permissions.includes(
                                      "DeleteSite"
                                  ) && (
                                      <svg
                                          onClick={() => openDeleteOtpModal(item.id)}
                                          className="pointer"
                                          width="20px"
                                          height="20px"
                                      >
                                        <use href="#icon-color-trash"></use>
                                      </svg>
                                  )}
                                </div>
                            )}
                          </div>
                        </Td>
                        <Td>
                          <div
                              onClick={() =>
                                  modalStore.open(
                                      <Alarms data={item.deviceIOs} />,
                                      "Alarms"
                                  )
                              }
                              className="pointer select-none flex-row gap-3 flex items-center border border-gray px-3 py-1 rounded-7 w-max-content"
                          >
                            <p className="mt-1 color-4">{item.deviceIOs.length}</p>
                            <svg width="20px" height="20px">
                              <use href="#icon-alarm"></use>
                            </svg>
                          </div>
                        </Td>
                        <Td>{item.masterKey}</Td>
                        <Td className="color-4">
                      <span className="flex items-center">
                        {item.cameraStatus ? "Active" : "DeActive"}
                        {item.cameraStatus ? (
                            <span className="relative flex h-2 w-2 ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                          </span>
                        ) : (
                            <span className="relative flex h-2 w-2 ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                          </span>
                        )}
                      </span>
                        </Td>
                        <Td className="color-4">
                      <span className="flex items-center">
                        {item.isUp ? "Active" : "DeActive"}
                        {item.isUp ? (
                            <span className="relative flex h-2 w-2 ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                          </span>
                        ) : (
                            <span className="relative flex h-2 w-2 ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                          </span>
                        )}
                      </span>
                        </Td>
                        <Td>
                          <p className="text-xs leading-6 color-4">
                            {getRelativeTime(item.updateAt)}
                          </p>
                          <div className="flex gap-1 leading-6">
                        <span className="color-B text-xs">
                          {getDate(item.updateAt)}
                        </span>
                            <div className="circle-D"></div>
                            <span className="color-B text-xs">
                          {getTime(item.updateAt)}
                        </span>
                          </div>
                        </Td>
                      </Tr>
                  ))}
                </>
            )}
            </tbody>
          </CustomTable>
          <Pagination />
        </section>
      </div>
  );
});