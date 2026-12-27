export const priceFormatter = (/** @type {number} */ price) => {
    return price / 100;
};

export const dateFormatter = (datestring) => {
    // A date input supplies YYYY-MM-DD. Parse it locally so it stays on the same day.
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(datestring) ? `${datestring}T00:00:00` : datestring);

    return date.toLocaleString('en-AU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

export const dateInputFormatter = (datestring) => {
    const date = new Date(datestring);
    // getMonth is zero-indexed
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};
