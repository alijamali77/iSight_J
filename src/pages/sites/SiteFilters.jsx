import {observer} from "mobx-react-lite";
import React, {useRef} from "react";
import {store, useStore} from "../../app/stores/store";
import ValidateOtp from "../../components/auth/verification/ValidateOtp";
import TableLocation from "../../components/common/table/TableLocation";
import TableSearchBox from "../../components/common/table/TableSearchBox";
import {CiSearch} from "react-icons/ci";

export default observer(function SiteFilters() {
    const {commonStore} = useStore();
    const searchBoxRef = useRef(null);
    const addSiteData = {className: "site", action: "C"};

    const handleSearch = (searchTerm) => {
        commonStore.setSearchText(searchTerm);
        commonStore.RefetchData();
    };

    return (

        <div className="flex bg-white rounded-2xl items-center justify-center md:justify-between p-4">

            <div className="flex flex-col md:flex-row items-center justify-center gap-2">

                <div className={"flex flex-row items-center gap-2"}>
                    <TableSearchBox
                        ref={searchBoxRef}
                        placeHolder="Search into sites’ names..."
                        onSearch={handleSearch}
                    />
                    <CiSearch
                        className="text-4xl p-1 text-gray-500 pointer border border-gray-300 rounded-full animate-zoom block md:hidden"
                        onClick={() => {
                            if (searchBoxRef.current) {
                                searchBoxRef.current.applySearchFilter();
                                setTimeout(() => {
                                    // console.log("CiSearch clicked,
                                    //      commonStore.searchText:", commonStore.searchText);
                                }, 0);
                            }
                        }}
                    />
                </div>

                <div className={"flex flex-row gap-2 justify-between"}>

                    <div className={"flex flex-row gap-2"}>
                        <TableLocation/>

                        <CiSearch
                            className="text-4xl p-1 text-gray-500 pointer border border-gray-300 rounded-full animate-zoom hidden md:block"
                            onClick={() => {
                                if (searchBoxRef.current) {
                                    searchBoxRef.current.applySearchFilter();
                                    setTimeout(() => {
                                        // console.log("CiSearch clicked, 
                                        //     commonStore.searchText:", commonStore.searchText);
                                    }, 0);
                                }
                            }}
                        />
                    </div>

                    {store.accountStore.userDetails.permissions.includes("AddSite") && (
                        <div className={"flex flex-row border items-center justify-center rounded-2xl px-2 md:hidden"}
                             onClick={() => store.modalStore.open(
                                 <ValidateOtp redirect="/sites/create" request={addSiteData}/>,
                                 "",
                                 "",
                                 addSiteData,
                                 true)}
                        >
                            <svg width="24" height="24">
                                <use href="#icon-plus"></use>
                            </svg>
                            <p className="text-lg">Add Site</p>
                        </div>
                    )}

                </div>

            </div>

            {store.accountStore.userDetails.permissions.includes("AddSite") && (
                <div className={"hidden md:flex flex-row border items-center justify-center rounded-2xl p-1 pointer"}
                     onClick={() => store.modalStore.open(
                         <ValidateOtp redirect="/sites/create" request={addSiteData}/>,
                         "",
                         "",
                         addSiteData,
                         true)}
                >
                    <svg width="24" height="24">
                        <use href="#icon-plus"></use>
                    </svg>
                    <p className="text-lg">Add Site</p>
                </div>
            )}

        </div>
    );
});