/* Escapes a value for safe interpolation into innerHTML text/attribute content. */
function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[char]));
}

/* Escapes a value for safe use inside a single-quoted JS string literal that is itself
   embedded inside an HTML attribute (e.g. onclick="fn('${value}')"). */
function escapeForJsAttr(value) {
    return String(value ?? '')
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'")
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/* Converts a timestamp into a relative "time ago" string (e.g. "1 minute ago", "3 days ago"). */
function timeAgo(dateString) {
    const seconds = Math.floor((Date.now() - new Date(dateString).getTime()) / 1000);

    if (seconds < 60) return 'Just now';

    const ranges = [
        { unit: 'year', seconds: 31536000 },
        { unit: 'month', seconds: 2592000 },
        { unit: 'day', seconds: 86400 },
        { unit: 'hour', seconds: 3600 },
        { unit: 'minute', seconds: 60 }
    ];

    for (const range of ranges) {
        const value = Math.floor(seconds / range.seconds);
        if (value >= 1) {
            return `${value} ${range.unit}${value > 1 ? 's' : ''} ago`;
        }
    }

    return 'Just now';
}
