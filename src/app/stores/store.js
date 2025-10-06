import { createContext, useContext } from "react";
import AccountStore from "./accountStore";
import CommentStore from "./commentStore";
import CommonStore from "./commonStore";
import ModalStore from "./modalStore";
import SiteStore from "./siteStore";


export const store = {
    commonStore: new CommonStore(),
    accountStore: new AccountStore(),
    commentStore: new CommentStore(),
    modalStore: new ModalStore(),
    siteStore: new SiteStore(),
};

export const StoreContext = createContext(store);

export function useStore() {
    return useContext(StoreContext);
}
