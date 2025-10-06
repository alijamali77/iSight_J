import { makeAutoObservable } from "mobx";

export default class ModalStore {
    isOpen = false;
    body;
    title;
    styles;
    saved;
    data;

    get dataFromStorage() {
        return this.data ?? (localStorage.getItem('modalData') ? JSON.parse(localStorage.getItem('modalData')).data : null);
    }

    constructor() {
        makeAutoObservable(this);

        if (localStorage.getItem('modalData')) {
            const storageData = JSON.parse(localStorage.getItem('modalData'));

            this.title = storageData.title;
            this.data = storageData.data;
            this.styles = storageData.styles;
        }
    }

    open(body, title, styles, data, saved = false) {
        this.title = title;
        this.body = body;
        this.styles = styles;
        this.saved = saved;
        this.data = data;
        this.isOpen = true;

        if (this.saved) {
            localStorage.setItem('modalData', JSON.stringify({ data: this.data, styles: this.styles, title: this.title }));
        }
    }

    hidden() {
        this.isOpen = false;
    }

    visible() {
        this.isOpen = true;
    }

    clear() {
        localStorage.removeItem('modalData');
        this.data = null;
        this.styles = null;
    }

    close() {
        this.isOpen = false;
        this.body = null;
        if (!this.saved) {
            this.data = null;
            this.styles = null;
        }
    }
}