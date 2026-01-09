/**
 * Application State
 * Central state management for the Essay Feedback Viewer
 * 
 * This module holds all global application state.
 * State is modified through setter functions to maintain consistency.
 */

import { isLocalhost } from '../utils/helpers.js';

// ============= CONSTANTS =============

export const EXAMPLES = ['06', '22', '66', '67', '87', '95', '8529', '38795', '5775', '5792'];
export const STORAGE_KEY = 'essayFeedbackViewerState';

// ============= APPLICATION STATE =============

// Current example being viewed
let _currentExample = '8529';

// Currently active highlight ID
let _activeHighlight = null;

// Whether feedback has been revealed
let _feedbackRevealed = false;

// Track if global listeners have been added (prevents duplicates)
let _globalListenersAdded = false;

// Current loaded data (mutable for edits)
let _currentData = null;

// ============= GRADE STATE =============

// Teacher grades (entered before reveal)
let _teacherFinalGrade = null;  // /10
let _teacherSacGrade = null;    // /40

// AI suggested grades
let _edexiaFinalGrade = 5;      // /10
let _edexiaSacGrade = 20;       // /40

// Current displayed grades (can be adjusted)
let _currentFinalGrade = 5;
let _currentSacGrade = 20;

// SAC rubric criteria bands for modal
let _criteriaBands = {};

// ============= GETTERS =============

export function getCurrentExample() { return _currentExample; }
export function getActiveHighlight() { return _activeHighlight; }
export function isFeedbackRevealed() { return _feedbackRevealed; }
export function areGlobalListenersAdded() { return _globalListenersAdded; }
export function getCurrentData() { return _currentData; }

export function getTeacherFinalGrade() { return _teacherFinalGrade; }
export function getTeacherSacGrade() { return _teacherSacGrade; }
export function getEdexiaFinalGrade() { return _edexiaFinalGrade; }
export function getEdexiaSacGrade() { return _edexiaSacGrade; }
export function getCurrentFinalGrade() { return _currentFinalGrade; }
export function getCurrentSacGrade() { return _currentSacGrade; }
export function getCriteriaBands() { return _criteriaBands; }

// Check localhost status
export const IS_LOCALHOST = isLocalhost();

// ============= SETTERS =============

export function setCurrentExample(value) { _currentExample = value; }
export function setActiveHighlight(value) { _activeHighlight = value; }
export function setFeedbackRevealed(value) { _feedbackRevealed = value; }
export function setGlobalListenersAdded(value) { _globalListenersAdded = value; }
export function setCurrentData(value) { _currentData = value; }

export function setTeacherFinalGrade(value) { _teacherFinalGrade = value; }
export function setTeacherSacGrade(value) { _teacherSacGrade = value; }
export function setEdexiaFinalGrade(value) { _edexiaFinalGrade = value; }
export function setEdexiaSacGrade(value) { _edexiaSacGrade = value; }
export function setCurrentFinalGrade(value) { _currentFinalGrade = value; }
export function setCurrentSacGrade(value) { _currentSacGrade = value; }
export function setCriteriaBands(value) { _criteriaBands = value; }

// ============= CONVENIENCE FUNCTIONS =============

/**
 * Reset grade state for a new example
 */
export function resetGradeState() {
    _teacherFinalGrade = null;
    _teacherSacGrade = null;
}

/**
 * Initialize grades from loaded data
 * @param {Object} data - The loaded annotation data
 * 
 * JSON schema supports:
 * - suggestedFinalGrade / suggestedSacGrade (preferred - AI suggestions)
 * - finalGrade / sacGrade (legacy - treated as AI suggestions for backwards compat)
 * - teacherFinalGrade / teacherSacGrade (teacher's grades)
 */
export function initGradesFromData(data) {
    // AI suggested grades (check new field names first, fall back to legacy)
    _edexiaFinalGrade = data.suggestedFinalGrade ?? data.finalGrade ?? 
        (data.justification && data.justification.finalGrade) ?? 
        (data.justification && data.justification.grade) ?? 5;
    _edexiaSacGrade = data.suggestedSacGrade ?? data.sacGrade ?? 
        (data.justification && data.justification.sacGrade) ?? 20;
    
    // Teacher grades (if stored in JSON)
    // These are loaded but can be overridden by pre-reveal input
    if (data.teacherFinalGrade !== undefined && data.teacherFinalGrade !== null) {
        _teacherFinalGrade = data.teacherFinalGrade;
    }
    if (data.teacherSacGrade !== undefined && data.teacherSacGrade !== null) {
        _teacherSacGrade = data.teacherSacGrade;
    }
    
    _criteriaBands = data.criteriaBands || {};
}

