/**
 * Edit State Management
 * Tracks all user edits for persistence and export
 * 
 * SIMPLIFIED APPROACH:
 * - teacherFeedback: Full copy of AI feedback that gets edited directly
 * - No complex diff tracking - just store the full edited state
 * - On export: include both original AI feedback and teacher's edited version
 */

import { STORAGE_KEY, EXAMPLES, getCurrentExample, setCurrentExample, getCurrentData, DEV_MODE, IS_LOCALHOST } from './appState.js';

/**
 * Check if we're in DEV_MODE on localhost
 * In DEV_MODE: edits modify AI feedback directly (for content curation)
 * In production: edits modify teacher feedback copy
 */
function isDevMode() {
    return IS_LOCALHOST && DEV_MODE;
}

// ============= EDIT STATE STRUCTURE =============

export const editState = {
    // Pre-reveal state (before clicking Reveal) - persisted so teacher can resume
    preRevealGrades: {},  // { exampleId: { finalGrade, sacGrade } }
    preRevealRubricBands: {},  // { exampleId: { criterion: band } }
    
    // Grade tracking (post-reveal)
    teacherInitial: {},   // { exampleId: { finalGrade, sacGrade, rubricBands, timestamp } }
    teacherFinal: {},     // { exampleId: { finalGrade, sacGrade, rubricBands, timestamp } }
    
    // Feedback tracking - SIMPLIFIED: full array, not diffs
    teacherFeedback: {},  // { exampleId: [...feedback array...] }
    
    // Legacy fields (for migration from old format)
    grades: {},
    rubricBands: {},
    feedbackEdits: {},
    deletedFeedback: [],
    citationAdds: {},
    citationDeletes: {},
    customFeedback: {},
    contentEdits: {}
};

// ============= PERSISTENCE =============

/**
 * Clean rubric bands object (remove numeric index keys, keep only title keys)
 */
function cleanRubricBands(rubricBands) {
    const cleaned = {};
    for (const key in rubricBands) {
        if (isNaN(parseInt(key))) {
            cleaned[key] = rubricBands[key];
        }
    }
    return cleaned;
}

/**
 * Load state from localStorage
 */
export function loadStateFromStorage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const state = JSON.parse(saved);
            if (state.editState) {
                // Load pre-reveal state
                editState.preRevealGrades = state.editState.preRevealGrades || {};
                editState.preRevealRubricBands = state.editState.preRevealRubricBands || {};
                
                // Load grade tracking
                editState.teacherInitial = state.editState.teacherInitial || {};
                editState.teacherFinal = state.editState.teacherFinal || {};
                
                // Load feedback (new simplified format)
                editState.teacherFeedback = state.editState.teacherFeedback || {};
                
                // Load legacy fields (kept for backwards compat during transition)
                editState.grades = state.editState.grades || {};
                editState.rubricBands = state.editState.rubricBands || {};
                editState.feedbackEdits = state.editState.feedbackEdits || {};
                editState.deletedFeedback = state.editState.deletedFeedback || [];
                editState.citationAdds = state.editState.citationAdds || {};
                editState.citationDeletes = state.editState.citationDeletes || {};
                editState.customFeedback = state.editState.customFeedback || {};
                editState.contentEdits = state.editState.contentEdits || {};
            }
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

// ============= TEACHER FEEDBACK (SIMPLIFIED) =============

/**
 * Initialize teacher feedback as copy of AI feedback (called on reveal)
 * @param {Array} aiFeedback - Original AI feedback array
 */
export function initTeacherFeedback(aiFeedback) {
    const currentExample = getCurrentExample();
    // Deep copy the AI feedback
    editState.teacherFeedback[currentExample] = JSON.parse(JSON.stringify(aiFeedback));
    saveStateToStorage();
}

/**
 * Get the feedback array to display/edit
 * In DEV_MODE: returns AI feedback directly (for curation)
 * In production: returns teacher's copy (lazily initialized from AI feedback if needed)
 * @returns {Array|null}
 */
export function getEditableFeedback() {
    if (isDevMode()) {
        return getCurrentData()?.feedback || null;
    }
    const currentExample = getCurrentExample();
    
    // Lazily initialize teacher feedback if it doesn't exist
    if (!editState.teacherFeedback[currentExample]) {
        const currentData = getCurrentData();
        const aiFeedback = currentData?.feedback || currentData?.aiFeedback;
        if (aiFeedback) {
            // Deep copy the AI feedback
            editState.teacherFeedback[currentExample] = JSON.parse(JSON.stringify(aiFeedback));
        }
    }
    
    return editState.teacherFeedback[currentExample] || null;
}

/**
 * Get teacher feedback for current example (production mode only)
 * @returns {Array|null}
 */
export function getTeacherFeedback() {
    const currentExample = getCurrentExample();
    return editState.teacherFeedback[currentExample] || null;
}

/**
 * Check if teacher feedback exists for current example
 * @returns {boolean}
 */
export function hasTeacherFeedback() {
    const currentExample = getCurrentExample();
    return !!editState.teacherFeedback[currentExample];
}

/**
 * Update a feedback point's text
 * DEV_MODE: modifies AI feedback directly
 * Production: modifies teacher feedback copy
 */
export function updateFeedbackText(sectionIndex, pointIndex, newText) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]?.points?.[pointIndex]) {
        feedback[sectionIndex].points[pointIndex].text = newText;
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Update a feedback point's type
 */
export function updateFeedbackType(sectionIndex, pointIndex, newType) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]?.points?.[pointIndex]) {
        feedback[sectionIndex].points[pointIndex].type = newType;
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Delete a feedback point
 */
export function deleteFeedbackPoint(sectionIndex, pointIndex) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]?.points) {
        feedback[sectionIndex].points.splice(pointIndex, 1);
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Add a new feedback point
 */
export function addFeedbackPoint(sectionIndex, point) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]) {
        if (!feedback[sectionIndex].points) {
            feedback[sectionIndex].points = [];
        }
        feedback[sectionIndex].points.push(point);
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Add a highlight to a feedback point
 */
export function addHighlightToPoint(sectionIndex, pointIndex, highlight) {
    const feedback = getEditableFeedback();
    const point = feedback?.[sectionIndex]?.points?.[pointIndex];
    if (point) {
        if (!point.highlights) point.highlights = [];
        point.highlights.push(highlight);
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Remove a highlight from a feedback point
 */
export function removeHighlightFromPoint(sectionIndex, pointIndex, highlightIndex) {
    const feedback = getEditableFeedback();
    const point = feedback?.[sectionIndex]?.points?.[pointIndex];
    if (point?.highlights) {
        point.highlights.splice(highlightIndex, 1);
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Update section content (for "Next Steps" etc)
 */
export function updateSectionContent(sectionIndex, newContent) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]) {
        feedback[sectionIndex].content = newContent;
        if (!isDevMode()) saveStateToStorage();
    }
}

// ============= TEACHER GRADES =============

/**
 * Save teacher's initial grades (called on reveal)
 */
export function saveTeacherInitial(finalGrade, sacGrade, rubricBands = {}) {
    const currentExample = getCurrentExample();
    editState.teacherInitial[currentExample] = {
        finalGrade,
        sacGrade,
        rubricBands: cleanRubricBands(rubricBands),
        timestamp: new Date().toISOString()
    };
    saveStateToStorage();
}

/**
 * Get teacher's initial grades for current example
 */
export function getTeacherInitial() {
    const currentExample = getCurrentExample();
    return editState.teacherInitial[currentExample] || null;
}

/**
 * Check if teacher initial has been recorded
 */
export function hasTeacherInitial() {
    const currentExample = getCurrentExample();
    return !!editState.teacherInitial[currentExample];
}

/**
 * Initialize teacher final grades
 */
export function initTeacherFinal(finalGrade, sacGrade, rubricBands = {}) {
    const currentExample = getCurrentExample();
    editState.teacherFinal[currentExample] = {
        finalGrade,
        sacGrade,
        rubricBands: cleanRubricBands(rubricBands),
        timestamp: new Date().toISOString()
    };
    saveStateToStorage();
}

/**
 * Update teacher's final grade
 */
export function saveTeacherFinalGrade(type, value) {
    const currentExample = getCurrentExample();
    if (!editState.teacherFinal[currentExample]) {
        editState.teacherFinal[currentExample] = {
            finalGrade: null,
            sacGrade: null,
            rubricBands: {},
            timestamp: new Date().toISOString()
        };
    }
    
    if (type === 'final') {
        editState.teacherFinal[currentExample].finalGrade = value;
    } else if (type === 'sac') {
        editState.teacherFinal[currentExample].sacGrade = value;
    }
    editState.teacherFinal[currentExample].timestamp = new Date().toISOString();
    saveStateToStorage();
}

/**
 * Update teacher's final rubric bands
 */
export function saveTeacherFinalRubric(rubricBands) {
    const currentExample = getCurrentExample();
    if (!editState.teacherFinal[currentExample]) {
        editState.teacherFinal[currentExample] = {
            finalGrade: null,
            sacGrade: null,
            rubricBands: {},
            timestamp: new Date().toISOString()
        };
    }
    editState.teacherFinal[currentExample].rubricBands = cleanRubricBands(rubricBands);
    editState.teacherFinal[currentExample].timestamp = new Date().toISOString();
    saveStateToStorage();
}

/**
 * Get teacher's final grades
 */
export function getTeacherFinal() {
    const currentExample = getCurrentExample();
    return editState.teacherFinal[currentExample] || null;
}

/**
 * Get teacher's final grade value
 */
export function getTeacherFinalGrade(type) {
    const currentExample = getCurrentExample();
    const final = editState.teacherFinal[currentExample];
    if (!final) return null;
    return type === 'final' ? final.finalGrade : final.sacGrade;
}

/**
 * Get teacher's final rubric bands
 */
export function getTeacherFinalRubric() {
    const currentExample = getCurrentExample();
    return editState.teacherFinal[currentExample]?.rubricBands || {};
}

// ============= PRE-REVEAL STATE (persisted to localStorage) =============

/**
 * Save pre-reveal grade (before clicking Reveal)
 */
export function savePreRevealGrade(type, value) {
    const currentExample = getCurrentExample();
    if (!editState.preRevealGrades[currentExample]) {
        editState.preRevealGrades[currentExample] = {};
    }
    if (type === 'final') {
        editState.preRevealGrades[currentExample].finalGrade = value;
    } else if (type === 'sac') {
        editState.preRevealGrades[currentExample].sacGrade = value;
    }
    saveStateToStorage();
}

/**
 * Get pre-reveal grade
 */
export function getPreRevealGrade(type) {
    const currentExample = getCurrentExample();
    const preReveal = editState.preRevealGrades[currentExample];
    if (!preReveal) return null;
    return type === 'final' ? preReveal.finalGrade : preReveal.sacGrade;
}

/**
 * Save pre-reveal rubric bands (before clicking Reveal)
 */
export function savePreRevealRubricBands(rubricBands) {
    const currentExample = getCurrentExample();
    editState.preRevealRubricBands[currentExample] = cleanRubricBands(rubricBands);
    saveStateToStorage();
}

/**
 * Get pre-reveal rubric bands
 */
export function getPreRevealRubricBands() {
    const currentExample = getCurrentExample();
    return editState.preRevealRubricBands[currentExample] || {};
}

/**
 * Get pre-reveal grades (from localStorage)
 */
export function getPreRevealGrades() {
    const currentExample = getCurrentExample();
    return editState.preRevealGrades[currentExample] || {};
}

/**
 * Check if any pre-reveal data exists (grades or rubric bands)
 * This indicates the teacher has started but not yet clicked "Reveal"
 */
export function hasPreRevealData() {
    const currentExample = getCurrentExample();
    const hasGrades = Object.keys(editState.preRevealGrades[currentExample] || {}).length > 0;
    const hasBands = Object.keys(editState.preRevealRubricBands[currentExample] || {}).length > 0;
    return hasGrades || hasBands;
}

// ============= LEGACY FUNCTIONS (for backwards compatibility) =============

// These redirect to new functions or use legacy data

export function saveGradeEdit(type, value) {
    saveTeacherFinalGrade(type, value);
}

export function getSavedGrade(type) {
    const finalGrade = getTeacherFinalGrade(type);
    if (finalGrade !== null) return finalGrade;
    const currentExample = getCurrentExample();
    return editState.grades[currentExample]?.[type];
}

export function saveRubricBandEdit(criterionIndex, criterionTitle, band) {
    const currentExample = getCurrentExample();
    if (!editState.teacherFinal[currentExample]) {
        editState.teacherFinal[currentExample] = {
            finalGrade: null,
            sacGrade: null,
            rubricBands: {},
            timestamp: new Date().toISOString()
        };
    }
    editState.teacherFinal[currentExample].rubricBands[criterionTitle] = band;
    editState.teacherFinal[currentExample].timestamp = new Date().toISOString();
    saveStateToStorage();
}

// Legacy feedback functions - redirect to new simplified versions
export function saveFeedbackEdit(citeId, field, value) {
    // Parse citeId to get section and point index
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    if (field === 'text') {
        updateFeedbackText(sectionIndex, pointIndex, value);
    }
}

export function getEditedFeedbackText(citeId) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    const feedback = getTeacherFeedback();
    return feedback?.[sectionIndex]?.points?.[pointIndex]?.text;
}

export function markFeedbackDeleted(citeId) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    deleteFeedbackPoint(sectionIndex, pointIndex);
}

/**
 * Check if feedback is deleted - DEPRECATED
 * With the new system, deleted items are actually removed from the array,
 * not flagged. This always returns false.
 * @deprecated Remove calls to this function - it's no longer meaningful
 */
export function isFeedbackDeleted(citeId) {
    // With new system, deleted items are removed via splice, not flagged
    // This function exists only for backwards compatibility
    return false;
}

export function saveCitationAdd(citeId, text, type, comment = '') {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    addHighlightToPoint(sectionIndex, pointIndex, { text, type, comment });
}

export function saveCitationDelete(citeId, text) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    const feedback = getTeacherFeedback();
    const highlights = feedback?.[sectionIndex]?.points?.[pointIndex]?.highlights;
    if (highlights) {
        const idx = highlights.findIndex(h => h.text === text);
        if (idx !== -1) {
            removeHighlightFromPoint(sectionIndex, pointIndex, idx);
        }
    }
}

/**
 * Get deleted citations - DEPRECATED
 * With the new system, deletions are handled by removing highlights from
 * the teacherFeedback array directly. This always returns an empty object.
 * @deprecated The caller in essayRenderer.js should be updated to not rely on this
 */
export function getDeletedCitations() {
    // Legacy function - deletions now happen via removeHighlightFromPoint()
    return {};
}

/**
 * Get added citations - DEPRECATED  
 * With the new system, additions are handled by adding highlights to
 * the teacherFeedback array directly. This always returns an empty object.
 * @deprecated The caller in essayRenderer.js should be updated to not rely on this
 */
export function getAddedCitations() {
    // Legacy function - additions now happen via addHighlightToPoint()
    return {};
}

export function saveCustomFeedback(sectionIndex, customId, text, type = 'amber') {
    addFeedbackPoint(sectionIndex, { text, type, highlights: [], citeId: customId });
}

/**
 * Update custom feedback text by citeId
 */
export function saveCustomFeedbackEdit(sectionIndex, citeId, newText) {
    const feedback = getEditableFeedback();
    const points = feedback?.[sectionIndex]?.points;
    if (!points) return;
    
    // Find point with matching citeId
    const pointIndex = points.findIndex(p => p.citeId === citeId);
    if (pointIndex !== -1) {
        updateFeedbackText(sectionIndex, pointIndex, newText);
    }
}

export function deleteCustomFeedback(sectionIndex, customId) {
    // Find and remove - legacy function, less precise
    const feedback = getTeacherFeedback();
    const points = feedback?.[sectionIndex]?.points;
    if (points) {
        // Remove last point (best guess for custom feedback)
        deleteFeedbackPoint(sectionIndex, points.length - 1);
    }
}

/**
 * Get custom feedback for section - DEPRECATED
 * With the new system, custom feedback is added directly to the teacherFeedback array.
 * This always returns an empty array.
 * @deprecated No longer used - custom chips are part of regular feedback points
 */
export function getCustomFeedbackForSection(sectionIndex) {
    return [];
}

export function saveContentEdit(sectionIndex, newText) {
    updateSectionContent(sectionIndex, newText);
}

export function getEditedContent(sectionIndex) {
    const feedback = getTeacherFeedback();
    return feedback?.[sectionIndex]?.content;
}
