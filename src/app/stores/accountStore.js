import { makeAutoObservable } from "mobx";
import { decodeFromBase64, decodeJWT, encodeToBase64 } from "../utilities/commonUtility";
import agent from "../agent";

export default class AccountStore {
  token = localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null;
  loading = false;
  showAlarmMenu = localStorage.getItem("alarmMenu") ? JSON.parse(localStorage.getItem("alarmMenu")) : false;
  info = {
    username: '',
    password: ''
  }
  constructor() {
    makeAutoObservable(this);
  }
  setInfo(value) {
    this.info = {
      username: value.username,
      password: value.password
    };

    let encryptedData = {};
    encryptedData[`${encodeToBase64('username')}`] = `${encodeToBase64(value.username)}`;
    encryptedData[`${encodeToBase64('password')}`] = `${encodeToBase64(value.password)}`;
    localStorage.setItem('user-info', JSON.stringify(encryptedData));
  }

  getInfo() {
    if (this.info.username) {
      return this.info;
    }

    const encryptedData = localStorage.getItem('user-info') ? JSON.parse(localStorage.getItem('user-info')) : null;
    if (encryptedData) {
      this.info.username = decodeFromBase64(encryptedData[`${encodeToBase64('username')}`]);
      this.info.password = decodeFromBase64(encryptedData[`${encodeToBase64('password')}`]);
    }

    return this.info;
  }

  setToken(value) {
    this.token = value;
    localStorage.setItem('token', JSON.stringify(this.token));
  }

  setShowAlarmMenu(value) {
    this.showAlarmMenu = !!value;
    localStorage.setItem('alarmMenu', JSON.stringify(value));
  }

  async logout() {
    try {
      await agent.account.logout();
      localStorage.removeItem('token');
      this.token = null;
    } catch (error) {
      console.error('Logout failed:', error);
      localStorage.removeItem('token');
      this.token = null;
    }
  }

  get userDetails() {
    try {
      let decodedToken = decodeJWT(this.token);
      return JSON.parse(decodedToken.payload['userDetails']);
    } catch (error) {
      return { permissions: [] };
    }
  }
}