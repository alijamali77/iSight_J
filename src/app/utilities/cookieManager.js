// export class CookieManager {
//     static writeObject(key, obj, expiryDays = 7) {
//         const jsonString = JSON.stringify(obj);
//         const expiryDate = new Date();
//         expiryDate.setTime(expiryDate.getTime() + (expiryDays * 24 * 60 * 60 * 1000));
//         const expires = `expires=${expiryDate.toUTCString()}`;
//
//         let cookieData = `${key}=${encodeURIComponent(jsonString)}; ${expires}; path=/; samesite=strict`;
//
//         if (document.location.protocol === 'https:') {
//             cookieData += '; secure';
//         }
//
//         document.cookie = cookieData;
//     }
//
//     static readObject(key) {
//         const nameEQ = `${key}=`;
//         const ca = document.cookie.split(';');
//         for (let i = 0; i < ca.length; i++) {
//             let c = ca[i];
//             while (c.charAt(0) === ' ') c = c.substring(1, c.length);
//             if (c.indexOf(nameEQ) === 0) {
//                 const jsonString = decodeURIComponent(c.substring(nameEQ.length, c.length));
//                 try {
//                     return JSON.parse(jsonString);  // Convert string back to object
//                 } catch (e) {
//                     console.error('Failed to parse cookie object:', e);
//                     return null;
//                 }
//             }
//         }
//         return null;
//     }
//
//     static exists(key) {
//         return document.cookie.split(';').some((item) => item.trim().startsWith(`${key}=`));
//     }
//
//     static delete(key) {
//         document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; secure; samesite=strict`;
//     }
// }