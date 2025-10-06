/* eslint-disable import/no-anonymous-default-export */
import { makeAutoObservable } from "mobx";

export default class CommentStore {
  isOpen = false;
  data = [];
  comments = [];

  constructor() {
    makeAutoObservable(this);
  }

  setIsOpen(value) {
    this.isOpen = value;
  }

  setData(value) {
    this.data = value;
  }

  addComment(comment) {
    const normalize = (s) => (s ?? "").toString().trim().replace(/\s+/g, " ");
    const userKey = (c) =>
      (c?.username || `${c?.firstname || ""}.${c?.lastname || ""}`)
        .toLowerCase()
        .trim();
    const keyOf = (c) =>
      `${String(c?.alarmId)}|${userKey(c)}|${normalize(c?.content)}`;

    const newKey = keyOf(comment);
    const exists = this.comments.some((c) => keyOf(c) === newKey);
    if (exists) return; // جلوگیری از دابل

    this.comments = [...this.comments, comment];
  }
}
