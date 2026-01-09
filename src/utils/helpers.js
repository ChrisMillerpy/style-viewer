/**
 * Utility Helper Functions
 * Pure functions with no side effects
 */

/**
 * Escape special regex characters in a string
 * @param {string} string - The string to escape
 * @returns {string} - The escaped string safe for use in RegExp
 */
export function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Check if running on localhost
 * @returns {boolean}
 */
export function isLocalhost() {
    return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
}

/**
 * Encode a string to base64 (handles unicode)
 * @param {string} str - String to encode
 * @returns {string} - Base64 encoded string
 */
export function encodeBase64(str) {
    return btoa(unescape(encodeURIComponent(str)));
}

/**
 * Decode a base64 string (handles unicode)
 * @param {string} str - Base64 string to decode
 * @returns {string} - Decoded string
 */
export function decodeBase64(str) {
    return decodeURIComponent(escape(atob(str)));
}

