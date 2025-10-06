import { observer } from "mobx-react-lite";
import React from "react";
import { store } from "../../app/stores/store";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import TableSearchBox from "../../components/common/table/TableSearchBox";

export default observer(function UserFilters({ isWebGroupType }) {
    const addUserData = { className: "user", action: "C" };
    const addGroupData = { className: "group", action: "C" };

    return (
        <div className="flex flex-row justify-between items-center bg-white rounded-2xl p-4">
            <TableSearchBox placeHolder="Search usernames..." width="w-44 md:w-64" />
            {((isWebGroupType && store.accountStore.userDetails.permissions.includes("AddWebUser")) ||
                (!isWebGroupType && store.accountStore.userDetails.permissions.includes("AddMobileUser"))) && (
                <section className="flex">
                    <div
                        className="flex  mr-3 flex-row items-center rounded-5 border pointer hover:bg-gray h-10 p-2"
                        onClick={() => store.modalStore.open(
                            <ValidateOtp redirect="/users/create" request={addUserData} />,
                            "",
                            "",
                            addUserData,
                            true
                        )}
                    >
                        <svg width="24" height="24">
                            <use href="#icon-plus"></use>
                        </svg>
                        <p className="text-lg">Add User</p>
                    </div>

                    {/* شرط برای نمایش دکمه Add Group */}
                    {store.accountStore.userDetails.permissions.includes("AddGroup") && (
                        <div
                            className="flex flex-row items-center rounded-5 border pointer hover:bg-gray h-10 p-2"
                            onClick={() => store.modalStore.open(
                                <ValidateOtp
                                    request={addGroupData}
                                    redirect="/group/create"
                                />,
                                "",
                                "",
                                addGroupData,
                                true
                            )}
                        >
                            <svg width="24" height="24">
                                <use href="#icon-plus"></use>
                            </svg>
                            <p className="text-lg">Add Group</p>
                        </div>
                    )}
                </section>
            )}
        </div>
    );
});