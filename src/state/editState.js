/**
 * Edit State Management
 * Tracks user edits and reveal stage for persistence
 * 
 * Simplified structure:
 * - revealStages: Which stage each example is at
 * - teacherGrades: Teacher's entered grades per example
 * - teacherFeedback: Full copy of feedback that gets edited
 */

import { 
    STORAGE_KEY, EXAMPLES, getCurrentExample, setCurrentExample, 
    getCurrentData, DEV_MODE, IS_LOCALHOST, REVEAL_STAGE, setRevealStage
} from './appState.js';

function isDevMode() {
    return IS_LOCALHOST && DEV_MODE;
}

// ============= STATE STRUCTURE =============

export const editState = {
    // Reveal stage per example (1, 2, or 3)
    revealStages: {},
    
    // Teacher grades per example
    teacherGrades: {},  // { exampleId: { finalGrade, sacGrade, rubricBands } }
    
    // Teacher feedback per example (full array copy)
    teacherFeedback: {}  // { exampleId: [...feedback array...] }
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
            if (state.editState) {
                editState.revealStages = state.editState.revealStages || {};
                editState.teacherGrades = state.editState.teacherGrades || {};
                editState.teacherFeedback = state.editState.teacherFeedback || {};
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
            editState: {
                revealStages: editState.revealStages,
                teacherGrades: editState.teacherGrades,
                teacherFeedback: editState.teacherFeedback
            },
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
        console.warn('Failed to save state to localStorage:', e);
    }
}

// ============= REVEAL STAGE =============

/**
 * Get saved reveal stage for current example
 */
export function getSavedRevealStage() {
    const currentExample = getCurrentExample();
    return editState.revealStages[currentExample] || REVEAL_STAGE.READING;
}

/**
 * Save reveal stage for current example
 */
export function saveRevealStage(stage) {
    const currentExample = getCurrentExample();
    editState.revealStages[currentExample] = stage;
    saveStateToStorage();
}

/**
 * Check if example has progressed past reading stage
 */
export function hasRevealedFeedback() {
    return getSavedRevealStage() >= REVEAL_STAGE.FEEDBACK;
}

// ============= TEACHER GRADES =============

/**
 * Get teacher grades for current example
 */
export function getTeacherGrades() {
    const currentExample = getCurrentExample();
    return editState.teacherGrades[currentExample] || null;
}

/**
 * Save teacher grade
 */
export function saveTeacherGrade(type, value) {
    const currentExample = getCurrentExample();
    if (!editState.teacherGrades[currentExample]) {
        editState.teacherGrades[currentExample] = {
            finalGrade: null,
            sacGrade: null,
            rubricBands: {}
        };
    }
    
    if (type === 'final') {
        editState.teacherGrades[currentExample].finalGrade = value;
    } else if (type === 'sac') {
        editState.teacherGrades[currentExample].sacGrade = value;
    }
    saveStateToStorage();
}

/**
 * Save teacher rubric bands
 */
export function saveTeacherRubricBands(rubricBands) {
    const currentExample = getCurrentExample();
    if (!editState.teacherGrades[currentExample]) {
        editState.teacherGrades[currentExample] = {
            finalGrade: null,
            sacGrade: null,
            rubricBands: {}
        };
    }
    
    // Clean rubric bands (remove numeric keys)
    const cleaned = {};
    for (const key in rubricBands) {
        if (isNaN(parseInt(key))) {
            cleaned[key] = rubricBands[key];
        }
    }
    editState.teacherGrades[currentExample].rubricBands = cleaned;
    saveStateToStorage();
}

/**
 * Get teacher rubric bands
 */
export function getTeacherRubricBands() {
    const currentExample = getCurrentExample();
    return editState.teacherGrades[currentExample]?.rubricBands || {};
}

// ============= TEACHER FEEDBACK =============

/**
 * Initialize teacher feedback from AI feedback
 */
export function initTeacherFeedback(aiFeedback) {
    const currentExample = getCurrentExample();
    editState.teacherFeedback[currentExample] = JSON.parse(JSON.stringify(aiFeedback));
    saveStateToStorage();
}

/**
 * Get teacher feedback for current example
 */
export function getTeacherFeedback() {
    const currentExample = getCurrentExample();
    return editState.teacherFeedback[currentExample] || null;
}

/**
 * Check if teacher feedback exists
 */
export function hasTeacherFeedback() {
    const currentExample = getCurrentExample();
    return !!editState.teacherFeedback[currentExample];
}

/**
 * Get editable feedback (teacher copy in production, AI direct in dev)
 */
export function getEditableFeedback() {
    if (isDevMode()) {
        return getCurrentData()?.feedback || null;
    }
    
    const currentExample = getCurrentExample();
    if (!editState.teacherFeedback[currentExample]) {
        const currentData = getCurrentData();
        const aiFeedback = currentData?.feedback || currentData?.aiFeedback;
        if (aiFeedback) {
            editState.teacherFeedback[currentExample] = JSON.parse(JSON.stringify(aiFeedback));
        }
    }
    return editState.teacherFeedback[currentExample] || null;
}

// ============= FEEDBACK MUTATIONS =============

/**
 * Update feedback point text
 */
export function updateFeedbackText(sectionIndex, pointIndex, newText) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]?.points?.[pointIndex]) {
        feedback[sectionIndex].points[pointIndex].text = newText;
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Delete feedback point
 */
export function deleteFeedbackPoint(sectionIndex, pointIndex) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]?.points) {
        feedback[sectionIndex].points.splice(pointIndex, 1);
        if (!isDevMode()) saveStateToStorage();
    }
}

/**
 * Add feedback point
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
 * Add highlight to feedback point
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
 * Remove highlight from feedback point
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
 * Update section content
 */
export function updateSectionContent(sectionIndex, newContent) {
    const feedback = getEditableFeedback();
    if (feedback?.[sectionIndex]) {
        feedback[sectionIndex].content = newContent;
        if (!isDevMode()) saveStateToStorage();
    }
}

// ============= CONVENIENCE FUNCTIONS =============

/**
 * Save feedback edit (legacy-style API)
 */
export function saveFeedbackEdit(citeId, field, value) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    if (field === 'text') {
        updateFeedbackText(sectionIndex, pointIndex, value);
    }
}

/**
 * Get edited feedback text
 */
export function getEditedFeedbackText(citeId) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    const feedback = getTeacherFeedback();
    return feedback?.[sectionIndex]?.points?.[pointIndex]?.text;
}

/**
 * Get edited content for section
 */
export function getEditedContent(sectionIndex) {
    const feedback = getTeacherFeedback();
    return feedback?.[sectionIndex]?.content;
}

/**
 * Mark feedback as deleted (removes the point)
 */
export function markFeedbackDeleted(citeId) {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    deleteFeedbackPoint(sectionIndex, pointIndex);
}

/**
 * Delete custom feedback point
 */
export function deleteCustomFeedback(sectionIndex, customId) {
    const feedback = getEditableFeedback();
    const points = feedback?.[sectionIndex]?.points;
    if (!points) return;
    
    // Find and remove the point with matching citeId
    const pointIndex = points.findIndex(p => p.citeId === customId);
    if (pointIndex !== -1) {
        deleteFeedbackPoint(sectionIndex, pointIndex);
    }
}

/**
 * Save custom feedback (add a new point)
 */
export function saveCustomFeedback(sectionIndex, customId, text) {
    addFeedbackPoint(sectionIndex, { 
        text, 
        highlights: [], 
        citeId: customId 
    });
}

/**
 * Save citation add (add highlight to point)
 */
export function saveCitationAdd(citeId, text, comment = '') {
    const [sectionIndex, pointIndex] = citeId.split('-').map(Number);
    addHighlightToPoint(sectionIndex, pointIndex, { text, comment });
}

/**
 * Save content edit (for Next Steps sections)
 */
export function saveContentEdit(sectionIndex, newText) {
    updateSectionContent(sectionIndex, newText);
}

/**
 * Save custom feedback edit
 */
export function saveCustomFeedbackEdit(sectionIndex, citeId, newText) {
    const feedback = getEditableFeedback();
    const points = feedback?.[sectionIndex]?.points;
    if (!points) return;
    
    const pointIndex = points.findIndex(p => p.citeId === citeId);
    if (pointIndex !== -1) {
        updateFeedbackText(sectionIndex, pointIndex, newText);
    }
}

/**
 * Save citation delete (remove highlight from point)
 */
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
