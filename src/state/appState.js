/**
 * Application State
 * Central state management for the Essay Feedback Viewer
 * 
 * 3-Stage Reveal System:
 * - Stage 1 (READING): Essay visible with highlights, sidebar shows placeholder
 * - Stage 2 (FEEDBACK): Feedback chips visible, can enter grades, AI grades hidden
 * - Stage 3 (COMPLETE): AI grades revealed, full comparison view
 */

import { isLocalhost } from '../utils/helpers.js';

// ============= CONSTANTS =============

export const REVEAL_STAGE = {
    READING: 1,
    FEEDBACK: 2,
    COMPLETE: 3
};

// Examples organized by section
export const SECTION_A_EXAMPLES = ['06', '22', '66', '67'];
export const SECTION_B_EXAMPLES = ['sectionB_1', 'sectionB_2', 'sectionB_3', 'sectionB_4'];
export const EXAMPLES = [...SECTION_A_EXAMPLES, ...SECTION_B_EXAMPLES];
export const STORAGE_KEY = 'essayFeedbackViewerState';

// DEV_MODE: Auto-reveals everything immediately on localhost
export const DEV_MODE = false;

// ============= APPLICATION STATE =============

// Current example being viewed
let _currentExample = '06';

// Currently active highlight ID
let _activeHighlight = null;

// Reveal stage (1=reading, 2=feedback, 3=complete)
let _revealStage = REVEAL_STAGE.READING;

// Track if global listeners have been added
let _globalListenersAdded = false;

// Current loaded data
let _currentData = null;

// Current section type ('A' or 'B')
let _currentSectionType = 'A';

// ============= ANNOTATION MODE STATE =============

let _annotationModeActive = false;
let _currentHighlightColor = 'yellow';
let _editingChipCiteId = null;

// ============= GRADE STATE =============

// AI suggested grades (from JSON)
let _aiSuggestedFinalGrade = 5;
let _aiSuggestedSacGrade = 20;

// Current teacher grades (entered in Stage 2+)
let _teacherFinalGrade = null;
let _teacherSacGrade = null;

// Teacher rubric bands
let _teacherRubricBands = {};

// ============= GETTERS =============

export function getCurrentExample() { return _currentExample; }
export function getActiveHighlight() { return _activeHighlight; }
export function getRevealStage() { return _revealStage; }
export function areGlobalListenersAdded() { return _globalListenersAdded; }
export function getCurrentData() { return _currentData; }
export function getCurrentSectionType() { return _currentSectionType; }

// Reveal stage helpers
export function isFeedbackRevealed() { return _revealStage >= REVEAL_STAGE.FEEDBACK; }
export function isGradesRevealed() { return _revealStage >= REVEAL_STAGE.COMPLETE; }
export function isReadingStage() { return _revealStage === REVEAL_STAGE.READING; }

// Annotation mode
export function isAnnotationModeActive() { return _annotationModeActive; }
export function getCurrentHighlightColor() { return _currentHighlightColor; }
export function getEditingChipCiteId() { return _editingChipCiteId; }

// Grades
export function getAiSuggestedFinalGrade() { return _aiSuggestedFinalGrade; }
export function getAiSuggestedSacGrade() { return _aiSuggestedSacGrade; }
export function getTeacherFinalGrade() { return _teacherFinalGrade; }
export function getTeacherSacGrade() { return _teacherSacGrade; }
export function getTeacherRubricBands() { return _teacherRubricBands; }

// Check localhost status
export const IS_LOCALHOST = isLocalhost();

// ============= SETTERS =============

export function setCurrentExample(value) { _currentExample = value; }
export function setActiveHighlight(value) { _activeHighlight = value; }
export function setRevealStage(value) { _revealStage = value; }
export function setGlobalListenersAdded(value) { _globalListenersAdded = value; }
export function setCurrentData(value) { _currentData = value; }
export function setCurrentSectionType(value) { _currentSectionType = value; }

// Annotation mode
export function setAnnotationModeActive(value) { _annotationModeActive = value; }
export function setCurrentHighlightColor(value) { _currentHighlightColor = value; }
export function setEditingChipCiteId(value) { _editingChipCiteId = value; }

// Grades
export function setAiSuggestedFinalGrade(value) { _aiSuggestedFinalGrade = value; }
export function setAiSuggestedSacGrade(value) { _aiSuggestedSacGrade = value; }
export function setTeacherFinalGrade(value) { _teacherFinalGrade = value; }
export function setTeacherSacGrade(value) { _teacherSacGrade = value; }
export function setTeacherRubricBands(value) { _teacherRubricBands = value; }

// ============= CONVENIENCE FUNCTIONS =============

/**
 * Reset state for a new example
 */
export function resetForNewExample() {
    _activeHighlight = null;
    _revealStage = REVEAL_STAGE.READING;
    _annotationModeActive = false;
    _editingChipCiteId = null;
    _teacherFinalGrade = null;
    _teacherSacGrade = null;
    _teacherRubricBands = {};
}

/**
 * Initialize AI grades from loaded data
 */
export function initGradesFromData(data) {
    // AI suggested grades - check formats in order of preference
    if (data.grades?.aiSuggested) {
        _aiSuggestedFinalGrade = data.grades.aiSuggested.finalGrade ?? 5;
        _aiSuggestedSacGrade = data.grades.aiSuggested.sacGrade ?? 20;
    } else if (data.aiSuggested) {
        _aiSuggestedFinalGrade = data.aiSuggested.finalGrade ?? 5;
        _aiSuggestedSacGrade = data.aiSuggested.sacGrade ?? 20;
    } else {
        _aiSuggestedFinalGrade = data.suggestedFinalGrade ?? data.finalGrade ?? 5;
        _aiSuggestedSacGrade = data.suggestedSacGrade ?? data.sacGrade ?? 20;
    }
}
