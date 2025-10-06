import { makeAutoObservable, observable } from "mobx";

export default class CommonStore {
  constructor() {
    // deep:true باعث میشه همه propertyهای تو در تو هم observable بشن
    makeAutoObservable(this, {}, { deep: true });
  }

  // --- اتصال SignalR ---
  connection = null;
  setConnection(value) {
    // console.log("🔗 [CommonStore] setConnection:", value ? "connected" : "null");
    this.connection = value;
  }

  // --- انتخاب‌ها ---
  selectedGroup = null;
  setSelectedGroup(group) {
    this.selectedGroup = group;
  }

  selectedUser = null;
  setSelectedUser(user) {
    this.selectedUser = user;
  }

  selectedTap = null;
  setSelectedTap(value) {
    this.selectedTap = value;
  }

  // --- فیلترها ---
  region = "All";
  searchText = "";
  province = "";
  city = "";

  setRegion(value) {
    this.region = value === 0 ? "All" : value;
  }
  setSearchText(value) {
    this.searchText = value.trim();
  }
  setProvince(value) {
    this.province = value;
    if (!value) this.city = "";
  }
  setCity(value) {
    this.city = value;
  }

  // --- سایدبار ---
  showSidebar = window.innerWidth > 1200;
  setShowSidebar(value) {
    this.showSidebar = value;
  }

  // --- کارت‌ها (اصلاح شده برای reactive بودن) ---
  cards = observable.object({
    showExtraMissionTimeRequest: false,
    showMissionConfirmation: false,
    profit: false,
    data: null,
  });

  setCardsData(data) {
    // console.log("📝 [CommonStore] setCardsData:", data);
    this.cards.data = data;
  }
  setShowExtraMissionTimeRequest(value) {
    // console.log("🖼️ [CommonStore] setShowExtraMissionTimeRequest:", value);
    this.cards.showExtraMissionTimeRequest = value;
    this.cards.showMissionConfirmation = false;
    this.cards.profit = false;
  }
  setShowMissionConfirmation(value) {
    // console.log("🖼️ [CommonStore] setShowMissionConfirmation:", value);
    this.cards.showMissionConfirmation = value;
    this.cards.showExtraMissionTimeRequest = false;
    this.cards.profit = false;
  }
  setShowProfit(value) {
    // console.log("🖼️ [CommonStore] setShowProfit:", value);
    this.cards.profit = value;
    this.cards.showMissionConfirmation = false;
    this.cards.showExtraMissionTimeRequest = false;
  }

  // --- داده‌های داشبورد ---
  reports = null;
  setReports(value) {
    this.reports = value;
  }

  excelData = null;
  setExcelData(value) {
    this.excelData = value;
  }

  // --- متفرقه ---
  showNotification = false;
  setShowNotification(value) {
    this.showNotification = value;
  }

  otpToken = "";
  setOtpToken(value) {
    this.otpToken = value;
    localStorage.setItem("otp", JSON.stringify(value));
  }

  fromDate = "";
  toDate = "";
  setFromDate(value) {
    this.fromDate = value ? value.format("YYYY-MM-DDTHH:mm:ss") + "Z" : "";
  }
  setToDate(value) {
    this.toDate = value ? value.format("YYYY-MM-DDTHH:mm:ss") + "Z" : "";
  }

  notificationType = "SMS";
  setNotificationType(value) {
    this.notificationType = value;
  }

  // --- مرتب‌سازی ---
  sortBy = {
    property: "",
    order: "asc",
  };
  setSortBy(value) {
    if (value === this.sortBy.property) {
      this.sortBy.order = this.sortBy.order === "asc" ? "desc" : "asc";
    } else {
      this.sortBy = { property: value, order: "asc" };
    }
  }

  // --- صفحه‌بندی ---
  pagination = {
    totalPages: 0,
    currentPage: 1,
    size: 20,
  };
  setPagination(value) {
    this.pagination = { size: 20, ...value };
  }
  changePage(page) {
    this.pagination.currentPage = page;
  }

  // --- پرچم‌های ساده ---
  selectAll = false;
  setSelectAll(value) {
    this.selectAll = value;
  }

  refetchData = 0;
  triggerSearch = 0;

  RefetchData() {
    this.refetchData = Math.random();
  }
  TriggerSearch() {
    this.triggerSearch = Math.random();
  }
}
