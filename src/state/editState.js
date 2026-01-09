/**
 * Edit State Management
 * Tracks all user edits for persistence and export
 * 
 * This module handles:
 * - Tracking edits to grades, rubric bands, feedback text
 * - Tracking deleted feedback and citations
 * - Tracking custom feedback additions
 * - localStorage persistence
 */

import { STORAGE_KEY, EXAMPLES, getCurrentExample, setCurrentExample } from './appState.js';

// ============= EDIT STATE STRUCTURE =============

export const editState = {
    grades: {},           // { exampleId: { final: number, sac: number } }
    rubricBands: {},      // { exampleId: { criterionTitle: bandName } }
    feedbackEdits: {},    // { exampleId: { citeId: { text, comment } } }
    deletedFeedback: [],  // Array of deleted citeIds
    citationAdds: {},     // { exampleId: { citeId: [{ text, type, comment }] } }
    citationDeletes: {},  // { exampleId: { citeId: [deletedTexts] } }
    customFeedback: {},   // { exampleId: { sectionIndex: [{ id, text, type }] } }
    contentEdits: {}      // { exampleId: { sectionIndex: newContent } }
};

// ============= PERSISTENCE =============

/**
 * Load state from localStorage
 */
export function loadStateFromStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const state = JSON.parse(saved);
            // Merge saved state with defaults
            if (state.editState) {
                editState.grades = state.editState.grades || {};
                editState.rubricBands = state.editState.rubricBands || {};
                editState.feedbackEdits = state.editState.feedbackEdits || {};
                editState.deletedFeedback = state.editState.deletedFeedback || [];
                editState.citationAdds = state.editState.citationAdds || {};
                editState.citationDeletes = state.editState.citationDeletes || {};
                editState.customFeedback = state.editState.customFeedback || {};
                editState.contentEdits = state.editState.contentEdits || {};
            }
            // Restore current example if valid
            if (state.currentExample && EXAMPLES.includes(state.currentExample)) {
                setCurrentExample(state.currentExample);
            }
        }
    } catch (e) {
        console.warn('Failed to load state from localStorage:', e);
    }
}

/**
 * Save state to localStorage
 */
export function saveStateToStorage() {
    try {
        const state = {
            currentExample: getCurrentExample(),
            editState,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Failed to save state to localStorage:', e);
    }
}

// ============= GRADE EDITS =============

/**
 * Save a grade edit
 * @param {'final'|'sac'} type - Grade type
 * @param {number} value - New grade value
 */
export function saveGradeEdit(type, value) {
    const currentExample = getCurrentExample();
    if (!editState.grades[currentExample]) {
        editState.grades[currentExample] = {};
    }
    editState.grades[currentExample][type] = value;
    saveStateToStorage();
}

/**
 * Get saved grade for current example
 * @param {'final'|'sac'} type - Grade type
 * @returns {number|undefined}
 */
export function getSavedGrade(type) {
    const currentExample = getCurrentExample();
    return editState.grades[currentExample]?.[type];
}

// ============= RUBRIC BAND EDITS =============

/**
 * Save a rubric band edit
 * @param {number} criterionIndex - Index of the criterion
 * @param {string} criterionTitle - Title of the criterion
 * @param {string} band - Band name ('Very Low' to 'Very High')
 */
export function saveRubricBandEdit(criterionIndex, criterionTitle, band) {
    const currentExample = getCurrentExample();
    if (!editState.rubricBands[currentExample]) {
        editState.rubricBands[currentExample] = {};
    }
    // Store by title (preferred) and by index (backwards compatibility)
    editState.rubricBands[currentExample][criterionTitle] = band;
    editState.rubricBands[currentExample][criterionIndex] = band;
    saveStateToStorage();
}

// ============= FEEDBACK EDITS =============

/**
 * Save a feedback text/comment edit
 * @param {string} citeId - Citation ID
 * @param {'text'|'comment'} field - Field being edited
 * @param {string} value - New value
 */
export function saveFeedbackEdit(citeId, field, value) {
    const currentExample = getCurrentExample();
    if (!editState.feedbackEdits[currentExample]) {
        editState.feedbackEdits[currentExample] = {};
    }
    if (!editState.feedbackEdits[currentExample][citeId]) {
        editState.feedbackEdits[currentExample][citeId] = {};
    }
    editState.feedbackEdits[currentExample][citeId][field] = value;
    saveStateToStorage();
}

/**
 * Get edited feedback text for a cite
 * @param {string} citeId 
 * @returns {string|undefined}
 */
export function getEditedFeedbackText(citeId) {
    const currentExample = getCurrentExample();
    return editState.feedbackEdits[currentExample]?.[citeId]?.text;
}

/**
 * Mark a feedback point as deleted
 * @param {string} citeId - Citation ID to delete
 */
export function markFeedbackDeleted(citeId) {
    const citeIdStr = String(citeId);
    if (!editState.deletedFeedback.includes(citeIdStr)) {
        editState.deletedFeedback.push(citeIdStr);
        saveStateToStorage();
    }
}

/**
 * Check if a feedback point is deleted
 * @param {string} citeId 
 * @returns {boolean}
 */
export function isFeedbackDeleted(citeId) {
    return editState.deletedFeedback.includes(String(citeId));
}

// ============= CITATION MANAGEMENT =============

/**
 * Save a newly added citation
 * @param {string} citeId - Citation ID
 * @param {string} text - Selected text
 * @param {string} type - 'green' or 'amber'
 * @param {string} comment - Optional comment
 */
export function saveCitationAdd(citeId, text, type, comment = '') {
    const currentExample = getCurrentExample();
    if (!editState.citationAdds[currentExample]) {
        editState.citationAdds[currentExample] = {};
    }
    if (!editState.citationAdds[currentExample][citeId]) {
        editState.citationAdds[currentExample][citeId] = [];
    }
    editState.citationAdds[currentExample][citeId].push({
        text,
        type,
        comment,
        addedAt: Date.now()
    });
    saveStateToStorage();
}

/**
 * Save a citation deletion
 * @param {string} citeId - Citation ID
 * @param {string} text - Text of deleted citation
 */
export function saveCitationDelete(citeId, text) {
    const currentExample = getCurrentExample();
    if (!editState.citationDeletes[currentExample]) {
        editState.citationDeletes[currentExample] = {};
    }
    if (!editState.citationDeletes[currentExample][citeId]) {
        editState.citationDeletes[currentExample][citeId] = [];
    }
    if (!editState.citationDeletes[currentExample][citeId].includes(text)) {
        editState.citationDeletes[currentExample][citeId].push(text);
    }
    saveStateToStorage();
}

/**
 * Get deleted citations for current example
 * @returns {Object}
 */
export function getDeletedCitations() {
    return editState.citationDeletes[getCurrentExample()] || {};
}

/**
 * Get added citations for current example
 * @returns {Object}
 */
export function getAddedCitations() {
    return editState.citationAdds[getCurrentExample()] || {};
}

// ============= CUSTOM FEEDBACK =============

/**
 * Save a custom feedback chip
 * @param {number} sectionIndex - Section index
 * @param {string} customId - Custom ID
 * @param {string} text - Feedback text
 * @param {string} type - 'green' or 'amber'
 */
export function saveCustomFeedback(sectionIndex, customId, text, type = 'amber') {
    const currentExample = getCurrentExample();
    if (!editState.customFeedback[currentExample]) {
        editState.customFeedback[currentExample] = {};
    }
    if (!editState.customFeedback[currentExample][sectionIndex]) {
        editState.customFeedback[currentExample][sectionIndex] = [];
    }
    
    // Check if exists (editing)
    const existing = editState.customFeedback[currentExample][sectionIndex].find(f => f.id === customId);
    if (existing) {
        existing.text = text;
        existing.type = type;
    } else {
        editState.customFeedback[currentExample][sectionIndex].push({
            id: customId,
            text,
            type,
            addedAt: Date.now()
        });
    }
    saveStateToStorage();
}

/**
 * Delete a custom feedback chip
 * @param {number} sectionIndex - Section index
 * @param {string} customId - Custom ID
 */
export function deleteCustomFeedback(sectionIndex, customId) {
    const currentExample = getCurrentExample();
    if (editState.customFeedback[currentExample]?.[sectionIndex]) {
        editState.customFeedback[currentExample][sectionIndex] = 
            editState.customFeedback[currentExample][sectionIndex].filter(f => f.id !== customId);
        saveStateToStorage();
    }
}

/**
 * Get custom feedback for a section
 * @param {number} sectionIndex 
 * @returns {Array}
 */
export function getCustomFeedbackForSection(sectionIndex) {
    const currentExample = getCurrentExample();
    return editState.customFeedback[currentExample]?.[sectionIndex] || [];
}

// ============= CONTENT EDITS =============

/**
 * Save a content edit (for sections like "Next Steps")
 * @param {number} sectionIndex - Section index
 * @param {string} newText - New content text
 */
export function saveContentEdit(sectionIndex, newText) {
    const currentExample = getCurrentExample();
    if (!editState.contentEdits[currentExample]) {
        editState.contentEdits[currentExample] = {};
    }
    editState.contentEdits[currentExample][sectionIndex] = newText;
    saveStateToStorage();
}

/**
 * Get edited content for a section
 * @param {number} sectionIndex 
 * @returns {string|undefined}
 */
export function getEditedContent(sectionIndex) {
    const currentExample = getCurrentExample();
    return editState.contentEdits[currentExample]?.[sectionIndex];
}

