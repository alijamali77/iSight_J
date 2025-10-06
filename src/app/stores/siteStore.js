import { makeAutoObservable } from "mobx";

export default class SiteStore {
    selectedSite;


    constructor() {
        makeAutoObservable(this);
    }

    setSelectedSite(site) {
        this.selectedSite = site;
    }
}
