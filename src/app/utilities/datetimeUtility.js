import { format, formatDistanceToNow } from 'date-fns';


export function getDate(date) {
    if (!date)
        return '';
    const dateObj = new Date(date);
    const formattedDate = format(dateObj, 'yyyy-MM-dd');
    return formattedDate;
}

export function getTime(date) {
    if (!date)
        return '';
    const dateObj = new Date(date);
    const formattedTime = format(dateObj, 'HH:mm:ss');
    return formattedTime;
}

export function getRelativeTime(date) {
    if (!date)
        return '';
    const dateObj = new Date(date);
    const relativeTime = formatDistanceToNow(dateObj, { addSuffix: true });
    return relativeTime;
}