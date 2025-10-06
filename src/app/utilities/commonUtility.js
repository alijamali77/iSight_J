import { saveAs } from 'file-saver';
import { toast } from "react-toastify";
import * as XLSX from 'xlsx';

export function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
            () => {
                toast.success('Text copied to the clipborad');
            },
            (err) => {
                console.error('Failed to copy text: ', err);
            }
        );
    } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            toast.success('Text copied to the clipborad');
        } catch (err) {
            console.error('Failed to copy text using execCommand: ', err);
        }
        document.body.removeChild(textarea);
    }
}


export function convertKeysToLowerCase(obj) {
    if (Array.isArray(obj)) {
        // If it's an array, iterate over each item and apply the conversion
        return obj.map(item => convertKeysToLowerCase(item));
    }

    if (obj !== null && typeof obj === 'object') {
        // If it's an object, iterate over its keys
        return Object.keys(obj).reduce((acc, key) => {
            const lowerKey = key.toLowerCase();
            acc[lowerKey] = convertKeysToLowerCase(obj[key]);
            return acc;
        }, {});
    }

    // Return the value as is if it's not an object or array
    return obj;
}


export function convertBase64ToUtf8(base64) {
    const binaryString = atob(base64);
    let utf8String = '';
    for (let i = 0; i < binaryString.length; i++) {
        utf8String += String.fromCharCode(binaryString.charCodeAt(i));
    }
    return decodeURIComponent(escape(utf8String));
}


export function downloadExcel(fileName, data) {
    const worksheet = XLSX.utils.json_to_sheet(data);

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');

    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(blob, fileName + '.xlsx');
}

export function sortByPropertyNested(arr, property, order = 'asc') {
    if (!arr)
        return arr;
    return arr.sort((a, b) => {
        let valA = a[property];
        let valB = b[property];


        if (valA && typeof valA === "object" && !Array.isArray(valA)) {

            valA = Object.values(valA)[0];
        }
        if (valB && typeof valB === "object" && !Array.isArray(valB)) {
            valB = Object.values(valB)[0];
        }

        let comparison = 0;

        // Handle Date
        if (valA instanceof Date && valB instanceof Date) {
            comparison = valA - valB;
        }
        // Handle Number
        else if (typeof valA === "number" && typeof valB === "number") {
            comparison = valA - valB;
        }
        // Handle String
        else if (typeof valA === "string" && typeof valB === "string") {
            comparison = valA.localeCompare(valB);
        }
        else if (typeof valA === "boolean" && typeof valB === "boolean") {
            comparison = valA ? -1 : 1;
        }

        // Adjust for descending order
        return order === 'desc' ? -comparison : comparison;
    });
}

export function encodeToBase64(input) {
    return btoa(unescape(encodeURIComponent(input)));
}
export function decodeFromBase64(input) {
    return decodeURIComponent(escape(atob(input)));
}

export function decodeJWT(token) {
    const [header, payload, signature] = token.split('.');

    const decodedHeader = JSON.parse(atob(header));
    const decodedPayload = JSON.parse(atob(payload));

    return {
        header: decodedHeader,
        payload: decodedPayload,
        signature: signature
    };
}


export const identifyAlarmType = (alarmType) => {
    switch (alarmType) {
        case "Repair":
            return "blue";
        case "AlarmRepair":
            return "orange";
        case "Alarm":
            return "red";
        default:
            return "green";
    }
};