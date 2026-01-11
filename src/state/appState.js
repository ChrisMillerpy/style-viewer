/**
 * Application State
 * Central state management for the Essay Feedback Viewer
 * 
 * This module holds all global application state.
 * State is modified through setter functions to maintain consistency.
 */

import { isLocalhost } from '../utils/helpers.js';

// ============= DEV SETTINGS =============

/**
 * DEV_MODE controls behavior on localhost:
 * 
 * DEV_MODE = true (Developer mode):
 *   - Auto-reveals feedback immediately (faster testing)
 *   - Edits update the AI feedback directly (for curating AI content)
 * 
 * DEV_MODE = false (Production simulation):
 *   - Shows full reveal flow (pre-reveal → grades → reveal button)
 *   - Edits update teacher feedback copy (simulates real teacher experience)
 */
export const DEV_MODE = false;

// ============= CONSTANTS =============

// Examples organized by section
export const SECTION_A_EXAMPLES = ['06', '22', '66', '67', '87', '95', '8529', '38795', '5775', '5792'];
export const SECTION_B_EXAMPLES = ['22b'];
export const EXAMPLES = [...SECTION_A_EXAMPLES, ...SECTION_B_EXAMPLES];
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

// Current section type ('A' or 'B')
let _currentSectionType = 'A';

// ============= ANNOTATION MODE STATE =============

// Whether currently in annotation mode (adding/editing highlights)
let _annotationModeActive = false;

// Current highlight color for new highlights ('green' or 'yellow')
let _currentHighlightColor = 'yellow';

// Active chip being edited (null if not editing)
let _editingChipCiteId = null;

// ============= GRADE STATE =============

// Teacher grades (entered before reveal - temporary state until snapshot)
let _teacherPreRevealFinalGrade = null;  // /10
let _teacherPreRevealSacGrade = null;    // /40

// AI suggested grades (read-only, from JSON)
let _aiSuggestedFinalGrade = 5;      // /10
let _aiSuggestedSacGrade = 20;       // /40

// Current displayed grades (can be adjusted post-reveal)
let _currentFinalGrade = 5;
let _currentSacGrade = 20;

// Pre-reveal rubric bands (temporary state until snapshot)
let _preRevealRubricBands = {};

// ============= GETTERS =============

export function getCurrentExample() { return _currentExample; }
export function getActiveHighlight() { return _activeHighlight; }
export function isFeedbackRevealed() { return _feedbackRevealed; }
export function areGlobalListenersAdded() { return _globalListenersAdded; }
export function getCurrentData() { return _currentData; }
export function getCurrentSectionType() { return _currentSectionType; }

// Annotation mode
export function isAnnotationModeActive() { return _annotationModeActive; }
export function getCurrentHighlightColor() { return _currentHighlightColor; }
export function getEditingChipCiteId() { return _editingChipCiteId; }

// Pre-reveal teacher grades (temporary)
export function getTeacherPreRevealFinalGrade() { return _teacherPreRevealFinalGrade; }
export function getTeacherPreRevealSacGrade() { return _teacherPreRevealSacGrade; }
export function getPreRevealRubricBands() { return _preRevealRubricBands; }

// Legacy aliases for backwards compatibility
export function getTeacherFinalGrade() { return _teacherPreRevealFinalGrade; }
export function getTeacherSacGrade() { return _teacherPreRevealSacGrade; }

// AI suggested grades
export function getAiSuggestedFinalGrade() { return _aiSuggestedFinalGrade; }
export function getAiSuggestedSacGrade() { return _aiSuggestedSacGrade; }

// Legacy aliases for backwards compatibility
export function getEdexiaFinalGrade() { return _aiSuggestedFinalGrade; }
export function getEdexiaSacGrade() { return _aiSuggestedSacGrade; }

// Current displayed grades
export function getCurrentFinalGrade() { return _currentFinalGrade; }
export function getCurrentSacGrade() { return _currentSacGrade; }

// Legacy alias - getCriteriaBands now returns pre-reveal bands
export function getCriteriaBands() { return _preRevealRubricBands; }

// Check localhost status
export const IS_LOCALHOST = isLocalhost();

// ============= SETTERS =============

export function setCurrentExample(value) { _currentExample = value; }
export function setActiveHighlight(value) { _activeHighlight = value; }
export function setFeedbackRevealed(value) { _feedbackRevealed = value; }
export function setGlobalListenersAdded(value) { _globalListenersAdded = value; }
export function setCurrentData(value) { _currentData = value; }
export function setCurrentSectionType(value) { _currentSectionType = value; }

// Annotation mode
export function setAnnotationModeActive(value) { _annotationModeActive = value; }
export function setCurrentHighlightColor(value) { _currentHighlightColor = value; }
export function setEditingChipCiteId(value) { _editingChipCiteId = value; }

// Pre-reveal teacher grades (temporary)
export function setTeacherPreRevealFinalGrade(value) { _teacherPreRevealFinalGrade = value; }
export function setTeacherPreRevealSacGrade(value) { _teacherPreRevealSacGrade = value; }
export function setPreRevealRubricBands(value) { _preRevealRubricBands = value; }

// Legacy aliases for backwards compatibility
export function setTeacherFinalGrade(value) { _teacherPreRevealFinalGrade = value; }
export function setTeacherSacGrade(value) { _teacherPreRevealSacGrade = value; }

// AI suggested grades
export function setAiSuggestedFinalGrade(value) { _aiSuggestedFinalGrade = value; }
export function setAiSuggestedSacGrade(value) { _aiSuggestedSacGrade = value; }

// Legacy aliases for backwards compatibility
export function setEdexiaFinalGrade(value) { _aiSuggestedFinalGrade = value; }
export function setEdexiaSacGrade(value) { _aiSuggestedSacGrade = value; }

// Current displayed grades
export function setCurrentFinalGrade(value) { _currentFinalGrade = value; }
export function setCurrentSacGrade(value) { _currentSacGrade = value; }

// Legacy alias
export function setCriteriaBands(value) { _preRevealRubricBands = value; }

// ============= CONVENIENCE FUNCTIONS =============

/**
 * Reset grade state for a new example
 */
export function resetGradeState() {
    _teacherPreRevealFinalGrade = null;
    _teacherPreRevealSacGrade = null;
    _preRevealRubricBands = {};
}

/**
 * Initialize grades from loaded data
 * @param {Object} data - The loaded annotation data
 * 
 * JSON schema supports:
 * - Export format: grades.aiSuggested.finalGrade, grades.aiSuggested.sacGrade
 * - New format: aiSuggested.finalGrade, aiSuggested.sacGrade
 * - Legacy format: suggestedFinalGrade / suggestedSacGrade
 * - Oldest format: finalGrade / sacGrade at root level
 */
export function initGradesFromData(data) {
    // AI suggested grades - check formats in order of preference
    if (data.grades?.aiSuggested) {
        // Export format: { grades: { aiSuggested: { finalGrade, sacGrade } } }
        _aiSuggestedFinalGrade = data.grades.aiSuggested.finalGrade ?? 5;
        _aiSuggestedSacGrade = data.grades.aiSuggested.sacGrade ?? 20;
    } else if (data.aiSuggested) {
        // New format: { aiSuggested: { finalGrade, sacGrade } }
        _aiSuggestedFinalGrade = data.aiSuggested.finalGrade ?? 5;
        _aiSuggestedSacGrade = data.aiSuggested.sacGrade ?? 20;
    } else {
        // Legacy format fallbacks
        _aiSuggestedFinalGrade = data.suggestedFinalGrade ?? data.finalGrade ?? 
            (data.justification && data.justification.finalGrade) ?? 
            (data.justification && data.justification.grade) ?? 5;
        _aiSuggestedSacGrade = data.suggestedSacGrade ?? data.sacGrade ?? 
            (data.justification && data.justification.sacGrade) ?? 20;
    }
    
    // Pre-reveal rubric bands - not loaded from JSON (teacher's choice)
    // Start empty - teacher selects during pre-reveal
    _preRevealRubricBands = {};
}
