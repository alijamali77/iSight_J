import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import agent from "../../../app/agent";
import { store, useStore } from "../../../app/stores/store";
import { getDate, getTime } from "../../../app/utilities/datetimeUtility";
import CustomTable from "../../../components/common/table/CustomTable";
import TableFilters from "../../../components/common/table/TableFilters";
import TablePages from "../../../components/common/table/TablePages";
import Td from "../../../components/common/table/Td";
import Th from "../../../components/common/table/Th";
import Tr from "../../../components/common/table/Tr";
import Pagination from "../../../components/utility/Pagination";

export default observer(function ReportNotificationView() {
  const pages = [
    { title: "SMS", value: "SMS" },
    { title: "E-Mail", value: "EMAIL" },
    { title: "Call", value: "CALL" },
  ];

  const { commonStore } = useStore();
  const [currentPage, setCurrentPage] = useState("SMS");
  const [data, setData] = useState();

  const headerData = [
    { title: "Site Name", search: "siteIdName", width: "30%", isSorting: false },
    { title: "Trigger", search: "trigger", width: "15%", isSorting: true },
    { title: "Sent To", search: "groupName", width: "15%", isSorting: true },
    { title: "Sent Date", search: "createdAt", width: "20%", isSorting: true },
    { title: "", width: "20%", isSorting: false },
  ];

  const notifMutation = useMutation({
    mutationFn: (type) =>
        agent.isite.reportNotification(
            type,
            commonStore.province,
            commonStore.city,
            commonStore.region,
            commonStore.pagination.currentPage,
            commonStore.pagination.size,
            commonStore.searchText,
            commonStore.fromDate,
            commonStore.toDate
        ),
    onSuccess: (response) => {
      setData(response.body.notices);
      commonStore.setPagination({
        currentPage: response.body.currentPage,
        totalPages: response.body.totalPage,
      });
    },
    onError: (error) => {
    },
  });

  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!store.accountStore.userDetails.permissions.includes("NotificationReport")) {
      navigate("/403");
    }
  }, [navigate]);

  useEffect(() => {
    commonStore.setNotificationType(currentPage);
    notifMutation.mutate(currentPage);
  }, [
    currentPage,
    commonStore.triggerSearch,
    commonStore.region,
    commonStore.pagination.currentPage,
    commonStore.refetchData,
  ]);

  return (
      <section className="mt-6 bg-white rounded-5 overflow-hidden">
        <TablePages
            active={currentPage}
            clicked={(value) => setCurrentPage(value)}
            items={pages}
        />
        <TableFilters />
        <CustomTable isLoading={notifMutation.isPending} minWidth="900px">
          <thead>
          <Tr isHeader>
            {headerData.map((item) => (
                <Th
                    key={item.search}
                    className={
                      store.commonStore.sortBy.property === item.search ? "sorting" : ""
                    }
                    width={item.width}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{item.title}</span>
                    {item.isSorting && (
                        <svg
                            width="16"
                            height="16"
                            className="pointer"
                            onClick={() => store.commonStore.setSortBy(item.search)}
                        >
                          <use href="#icon-arrow-down" />
                        </svg>
                    )}
                  </div>
                </Th>
            ))}
          </Tr>
          </thead>
          <tbody>
          {notifMutation.isPending &&
              Array.from({ length: 3 }).map((_, index) => (
                  <Tr key={index}>
                    {Array.from({ length: 5 }).map((_, idx) => (
                        <Td key={idx}></Td>
                    ))}
                  </Tr>
              ))}
          {!notifMutation.isPending &&
              data?.map((item, index) => {
                const isSent = item.status?.toLowerCase() === 'sent';
                return (
                    <Tr key={index}>
                      <Td>{`${item.siteIdName} - ${item.province} - ${item.city}`}</Td>
                      <Td>
                        <p>{item.trigger}</p>
                        <p className="text-2xs text-gray">{item.triggerDetail}</p>
                      </Td>
                      <Td>
                        <p>{item.groupName}</p>
                        <p className="text-2xs text-gray">{item.username}</p>
                      </Td>
                      <Td>
                        <p className="flex items-center gap-1 mb-1">
                          <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11"
                              height="8"
                              viewBox="0 0 11 8"
                              fill="none"
                          >
                            <path
                                d="M1 3.99992L3.83 6.82992L9.5 1.16992"
                                stroke="#292D32"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                          </svg>
                          {getDate(item.createdAt)}
                          <div className="bg-light-gray w-2 h-2 rounded-full" />
                          {getTime(item.createdAt)}
                        </p>
                        <p className="flex items-center gap-1" style={{ color: isSent ? '#34C759' : '#FF3B30' }}>
                          {isSent ? (
                              <>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="8"
                                    viewBox="0 0 14 8"
                                    fill="none"
                                >
                                  <path
                                      d="M1 3.99992L3.83 6.82992L9.5 1.16992"
                                      stroke="#34C759"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                  />
                                  <path
                                      d="M4 3.99992L6.83 6.82992L12.5 1.16992"
                                      stroke="#34C759"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                  />
                                </svg>
                              </>
                          ) : (
                              <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 14 14"
                                  fill="none"
                              >
                                <line x1="1" y1="1" x2="13" y2="13" stroke="#FF3B30" strokeWidth="2" />
                                <line x1="13" y1="1" x2="1" y2="13" stroke="#FF3B30" strokeWidth="2" />
                              </svg>
                          )}
                          {getDate(item.resultCreateAt)}
                          <div className="bg-light-gray w-2 h-2 rounded-full" />
                          {getTime(item.resultCreateAt)}
                        </p>
                      </Td>
                      <Td></Td>
                    </Tr>
                );
              })}
          </tbody>
        </CustomTable>
        <Pagination />
      </section>
  );
});
