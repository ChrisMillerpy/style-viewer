/**
 * Utility Helper Functions
 * Pure functions with no side effects
 */

// ============= CRITERION COLORS =============

/**
 * Color palette for criteria - purple/blue tones to match app aesthetic
 * Each criterion gets a distinct color for highlights, bubbles, and chips
 */
const CRITERION_COLORS = [
    { name: 'blue', bg: '#dbeafe', border: '#3b82f6', text: '#1d4ed8', bubble: '#3b82f6' },
    { name: 'violet', bg: '#ede9fe', border: '#8b5cf6', text: '#6d28d9', bubble: '#8b5cf6' },
    { name: 'amber', bg: '#fef3c7', border: '#f59e0b', text: '#b45309', bubble: '#f59e0b' },
    { name: 'emerald', bg: '#d1fae5', border: '#10b981', text: '#047857', bubble: '#10b981' },
    { name: 'rose', bg: '#fce7f3', border: '#ec4899', text: '#be185d', bubble: '#ec4899' },
    { name: 'cyan', bg: '#cffafe', border: '#06b6d4', text: '#0e7490', bubble: '#06b6d4' },
];

/**
 * Get color name for a criterion index
 * @param {number} sectionIndex - The section/criterion index (0-based)
 * @returns {string} - Color name (e.g., 'blue', 'violet', 'amber')
 */
export function getCriterionColorName(sectionIndex) {
    return CRITERION_COLORS[sectionIndex % CRITERION_COLORS.length].name;
}

/**
 * Get full color object for a criterion index
 * @param {number} sectionIndex - The section/criterion index (0-based)
 * @returns {Object} - Color object with bg, border, text, bubble properties
 */
export function getCriterionColor(sectionIndex) {
    return CRITERION_COLORS[sectionIndex % CRITERION_COLORS.length];
}

/**
 * Get the number of available criterion colors
 * @returns {number}
 */
export function getCriterionColorCount() {
    return CRITERION_COLORS.length;
}

// ============= STRING UTILITIES =============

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

