
import { useMutation } from "@tanstack/react-query";
import { observer } from "mobx-react-lite";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import agent from "../../app/agent";
import { store, useStore } from "../../app/stores/store";
import {
  copyToClipboard,
  sortByPropertyNested,
} from "../../app/utilities/commonUtility";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import CustomTable from "../../components/common/table/CustomTable";
import TableFilters from "../../components/common/table/TableFilters";
import TablePages from "../../components/common/table/TablePages";
import Td from "../../components/common/table/Td";
import Th from "../../components/common/table/Th";
import Tr from "../../components/common/table/Tr";
import DashboardReports from "../../components/dashboard/DashboardReports";
import UserFilters from "./UserFilters";

export default observer(function UserView() {
  const headerData = [
    { title: "User Details", width: "30%", sort: "Username", isSorting: true },
    { title: "Primary Phone", width: "15%", isSorting: false },
    { title: "Secondary Phone", width: "20%", isSorting: false },
    { title: "Email", width: "20%", isSorting: false },
    { title: "", width: "15%", isSorting: false },
  ];

  const { commonStore, modalStore } = useStore();
  const [data, setData] = useState(null);
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState();
  const [expandedGroupIds, setExpandedGroupIds] = useState([]); // collapsible

  const computedUsers = useMemo(() => {
    return !data
      ? []
      : sortByPropertyNested(
          data?.filter((user) =>
            user.Username.includes(commonStore.searchText)
          ),
          commonStore.sortBy.property,
          commonStore.sortBy.order
        );
  }, [
    data,
    commonStore.searchText,
    commonStore.sortBy.property,
    commonStore.sortBy.order,
  ]);

  const usersMutation = useMutation({
    mutationFn: () => agent.account.users.allByGroupId(selectedGroup),
    onSuccess: (response) => {
      setData(response);
      // console.log("Users JSON:", response);
    },
  });

  const agentsMutation = useMutation({
    mutationFn: () => agent.account.groups.all(),
    onSuccess: (response) => {
      setGroups(response.Body.Groups);
      setSelectedGroup(response.Body.Groups[0]?.Id);
      // console.log("Groups JSON:", response.Body.Groups);
    },
  });

  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!store.accountStore.userDetails.permissions.includes("UserReport"))
      navigate("/403");
  }, []);

  useEffect(() => {
    if (selectedGroup) usersMutation.mutate();
    else agentsMutation.mutate();
  }, [selectedGroup, commonStore.refetchData]);

  const changeGroup = (groupId) => {
    setSelectedGroup(groupId);
  };

  // const updateGroup = (groupId) => {
  //   const group = groups?.find((item) => item.Id === groupId);
  //   commonStore.setSelectedGroup(group);
  //   navigate(`/group/update/${groupId}`);
  // };
const updateGroup = (groupId) => {
  const updateGroupData = { className: "group", action: "U" };
  const group = groups?.find((item) => item.Id === groupId);
  
  if (!group) {
    toast.error("Group not found!");
    return;
  }

  // فرمت صحیح داده‌ها برای commonStore - دقیقاً مطابق response API
  const formattedGroupData = {
    Id: groupId,
    Name: group.Name,
    IsUserWebGroup: group.IsUserWebGroup,
    Permissions: group.Permissions || ["Dashboard"],
    Regions: group.Regions || ["R1"],
    Priorities: group.Priorities || ["P1"],
    Provinces: group.Provinces || ["Tehran"],
    Cities: group.Cities || ["Tehran"],
    Communications: group.Communications || ["SmsPerAlarm"],
  };

  // ست کردن داده در store
  commonStore.setSelectedGroup(formattedGroupData);

  // باز کردن OTP modal
  modalStore.open(
    <ValidateOtp
      request={updateGroupData}
      afterOtpValidated={() => navigate(`/group/update/${groupId}`)}
    />,
    "",
    "",
    updateGroupData,
    true
  );
};


  const deleteGroupMutation = useMutation({
    mutationFn: (id) => agent.account.groups.remove(id),
    onSuccess: () => {
      Swal.fire("Deleted!", "The item has been deleted.", "success");
      agentsMutation.mutate();
    },
    onError: () => {
      Swal.fire("Cancelled", "Your item is safe!", "error");
    },
  });

  const openDeleteOptModal = (groupId) => {
    const removeGroupData = { className: "group", action: "D" };
    modalStore.open(
      <ValidateOtp
        request={removeGroupData}
        afterOtpValidated={() => deleteGroup(groupId)}
      />
    );
  };

  const deleteGroup = async (groupId) => {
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
      deleteGroupMutation.mutate(groupId);
    } else {
      Swal.fire("Cancelled", "Your item is safe!", "error");
    }
  };

  const deleteUserMutation = useMutation({
    mutationFn: ({ id, isMobileGroup }) =>
      agent.account.users.delete(id, isMobileGroup),
    onSuccess: () => {
      Swal.fire("Deleted!", "The item has been deleted.", "success");
      usersMutation.mutate();
    },
    onError: () => {
      Swal.fire("Error", "Your item is safe!", "error");
    },
  });

  const openUserDeleteOtpModal = async (userId) => {
    const removeGroupData = { className: "user", action: "D" };
    modalStore.open(
      <ValidateOtp
        request={removeGroupData}
        afterOtpValidated={() => deleteUser(userId)}
      />
    );
  };

  const deleteUser = async (userId) => {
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
      deleteUserMutation.mutate({
        id: userId,
        isMobileGroup: !groups?.find((g) => g.Id == selectedGroup)
          ?.IsUserWebGroup,
      });
    } else {
      Swal.fire("Cancelled", "Your item is safe!", "error");
    }
  };

  const openUpdateUserOtpModal = (user) => {
    const updateUserData = { className: "user", action: "U" };
    user.GroupId = selectedGroup;
    commonStore.setSelectedUser(user);
    modalStore.open(
      <ValidateOtp
        request={updateUserData}
        afterOtpValidated={() => navigate(`/users/update/${user.Id}`)}
      />,
      "",
      "",
      updateUserData,
      true
    );
  };

  return (
    <div className="pb-5">
      <DashboardReports />

      <UserFilters
        isWebGroupType={
          groups?.find((g) => g.Id === selectedGroup)?.IsUserWebGroup
        }
      />

      {/* بخش گروه‌ها */}
      <section className="mt-6 bg-white rounded-5 p-4 shadow">
        <TablePages
          items={groups?.map((item) => ({ title: item.Name, value: item.Id }))}
          clicked={changeGroup}
          active={selectedGroup}
          showAdd={false}
        />

        {/* جزئیات گروه انتخاب‌شده */}
      {selectedGroup && (
  <div
    className="mt-6 p-6 bg-white rounded-lg"
    style={{ maxHeight: "150px", overflowY: "auto" }}
  >
    {(() => {
      const group = groups.find((g) => g.Id === selectedGroup);
      if (!group) return null;

      return (
        <div className="space-y-4 ">
          <div className="flex items-center">
            <span className="color-4 text-xs">
              <span className="font-bold ">Group Name:</span>
              {group.Name}
            </span>
            <div className="flex gap-2 ml-3">
              <button
                onClick={() => updateGroup(group.Id)}
                className="text-primary-40 cursor-pointer"
              >
                <svg className="w-5 h-5">
                  <use href="#icon-color-edit"></use>
                </svg>
              </button>
              <button
                onClick={() => openDeleteOptModal(group.Id)}
                className="text-red cursor-pointer"
              >
                <svg className="w-5 h-5">
                  <use href="#icon-color-trash"></use>
                </svg>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 text-gray-700 text-sm">
            {group.IsUserWebGroup !== undefined && (
              <div className="px-3 py-1">
                <span className="color-4 text-xs">
                  <span className="font-bold pr-3">Type:</span>
                  {group.IsUserWebGroup ? "Web" : "Mobile"}
                </span>
              </div>
            )}

            {group.Regions && group.Regions.length > 0 && (
              <div className="px-3 py-1">
                <span className="color-4 text-xs">
                  <span className="font-bold pr-3">Regions:</span>
                  {group.Regions.join(", ")}
                </span>
              </div>
            )}

            {group.Priorities && group.Priorities.length > 0 && (
              <div className="px-3 py-1">
                <span className="color-4 text-xs">
                  <span className="font-bold pr-3">Priorities:</span>
                  {group.Priorities.join(", ")}
                </span>
              </div>
            )}
          </div>

          {/* 📍 Provinces به استایل City */}
          {group.Provinces && group.Provinces.length > 0 && (
            <div>
              <span className="color-4 text-xs font-bold pr-3">Provinces:</span>
              <div className="flex flex-wrap rounded-5 gap-3 p-2">
                {group.Provinces.map((province,idx) => (
                  <span
                    key={`${province}-${idx}`}  
                    className="border rounded-md bg-light-gray px-3 py-1 text-sm"
                  >
                    {province}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 📍 Permissions به استایل City */}
          {group.Permissions && group.Permissions.length > 0 && (
            <div>
              <span className="color-4 text-xs font-bold pr-3">Permissions:</span>
              <div className="flex flex-wrap rounded-5 gap-3 p-2">
                {group.Permissions.map((perm,idx) => (
                  <span
                     key={`${perm}-${idx}`}  
                    className="border rounded-md bg-light-gray px-3 py-1 text-sm"
                  >
                    {perm}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Cities (مثل قبل) */}
          {group.Cities && group.Cities.length > 0 && (
            <div className="col-span-4">
              <span className="color-4 text-xs">
                <strong>Cities:</strong>{" "}
              </span>
              <div className="flex flex-wrap rounded-5 gap-3 p-2">
                {group.Cities.map((city,idx) => (
                  <span
                    key={`${city}-${idx}`}
                    className="border rounded-md bg-light-gray px-3 py-1 text-sm"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      );
    })()}
  </div>
)}

      </section>

      {/* جداکننده بین گروه‌ها و کاربران */}
      <section className="my-6">
        <div className="h-1 bg-gray-200 rounded"></div>
      </section>

      {/* بخش کاربران */}
      <section className="mt-6 bg-white rounded-5 p-4 shadow">
        {false && <TableFilters />}
        <CustomTable isLoading={usersMutation.isPending} minWidth="900px">
          <thead>
            <Tr isHeader={true}>
              {headerData.map((item) => (
                <Th width={item.width} key={item.title}>
                  <div className="flex items-center gap-3">
                  
                    <span className="font-medium">{item.title}</span>
                    {item.isSorting && (
                      <svg
                        width="16"
                        height="16"
                        className="pointer"
                        onClick={
                          item.sort
                            ? () => commonStore.setSortBy(item.sort)
                            : null
                        }
                      >
                        <use href="#icon-arrow-down"></use>
                      </svg>
                    )}
                  </div>
                </Th>
              ))}
            </Tr>
          </thead>
          <tbody>
            {usersMutation.isPending &&
              Array.from({ length: 3 }).map((_, index) => (
                <Tr key={index}>
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Td key={i}></Td>
                  ))}
                </Tr>
              ))}

            {!usersMutation.isPending &&
              computedUsers?.map((item, index) => (
                <Tr key={item.Id}>
                  <Td>
                    <div className="leading-7 text-sm color-4 flex justify-between items-center pr-5">
                      <div>
                    
                        <p>{item.Username}</p>
                        <p className="flex items-center text-gray">
                          {item.Firstname} {item.Lastname}
                        </p>
                      </div>
                      <div className="icon-show">
                        {((groups?.find((g) => g.Id == selectedGroup)
                          ?.IsUserWebGroup &&
                          store.accountStore.userDetails.permissions.includes(
                            "EditWebUser"
                          )) ||
                          (!groups?.find((g) => g.Id == selectedGroup)
                            ?.IsUserWebGroup &&
                            store.accountStore.userDetails.permissions.includes(
                              "EditMobileUser"
                            ))) && (
                          <button
                            className="bg-transparent mr-3"
                            onClick={() => openUpdateUserOtpModal(item)}
                          >
                            <svg className="w-5 h-5">
                              <use href="#icon-color-edit"></use>
                            </svg>
                          </button>
                        )}

                        {((groups?.find((g) => g.Id == selectedGroup)
                          ?.IsUserWebGroup &&
                          store.accountStore.userDetails.permissions.includes(
                            "DeleteWebUser"
                          )) ||
                          (!groups?.find((g) => g.Id == selectedGroup)
                            ?.IsUserWebGroup &&
                            store.accountStore.userDetails.permissions.includes(
                              "DeleteMobileUser"
                            ))) && (
                          <button
                            className="bg-transparent"
                            onClick={() => openUserDeleteOtpModal(item.Id)}
                          >
                            <svg className="w-5 h-5">
                              <use href="#icon-color-trash"></use>
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                  </Td>
                  <Td>{item.Phonenumber1}</Td>
                  <Td>{item.Phonenumber2}</Td>
                  <Td>
                    <div
                      onClick={() => copyToClipboard(item.Email)}
                      className="w-max-content px-3 py-2 border rounded-6 flex gap-3 items-center pointer select-none"
                    >
                      <p>{item.Email}</p>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path
                          d="M10.6666 8.5987V11.3987C10.6666 13.732 9.73325 14.6654 7.39992 14.6654H4.59992C2.26659 14.6654 1.33325 13.732 1.33325 11.3987V8.5987C1.33325 6.26536 2.26659 5.33203 4.59992 5.33203H7.39992C9.73325 5.33203 10.6666 6.26536 10.6666 8.5987Z"
                          stroke="#44474B"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M14.6666 4.5987V7.3987C14.6666 9.73203 13.7333 10.6654 11.3999 10.6654H10.6666V8.5987C10.6666 6.26536 9.73325 5.33203 7.39992 5.33203H5.33325V4.5987C5.33325 2.26536 6.26659 1.33203 8.59992 1.33203H11.3999C13.7333 1.33203 14.6666 2.26536 14.6666 4.5987Z"
                          stroke="#FFCB05"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Td>
                  <Td></Td>
                </Tr>
              ))}
          </tbody>
        </CustomTable>
      </section>
    </div>
  );
});