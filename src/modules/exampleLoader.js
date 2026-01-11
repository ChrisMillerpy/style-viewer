/**
 * Example Loader Module
 * Handles loading examples and parsing markdown
 */

import { 
    getCurrentExample, setCurrentExample, setCurrentData, getCurrentData,
    setActiveHighlight, setFeedbackRevealed, IS_LOCALHOST,
    resetGradeState, initGradesFromData, setCriteriaBands,
    DEV_MODE,
    getTeacherPreRevealFinalGrade, getTeacherPreRevealSacGrade,
    getPreRevealRubricBands
} from '../state/appState.js';
import { extractHighlightsFromFeedback, renderEssayText, applyPreviewHighlights } from './essayRenderer.js';
import { renderFeedback } from './feedbackRenderer.js';
import { renderGradeBar, setupGradeButtons, updateGradeComparisonOnReveal } from './gradeControls.js';
import { setupCitationHandlers } from './citationHandlers.js';
import { 
    saveTeacherInitial, initTeacherFinal, hasTeacherInitial,
    getTeacherFinal, initTeacherFeedback, hasTeacherFeedback, getTeacherFeedback,
    hasPreRevealData, getPreRevealGrades, getPreRevealRubricBands as getPreRevealRubricBandsFromStorage
} from '../state/editState.js';

// ============= MODULE STATE =============

// Store essay text for re-rendering when switching between AI/teacher feedback
let _currentEssayText = '';

// ============= EXAMPLE SWITCHING =============

/**
 * Switch to a different example
 * @param {string} exampleId - The example ID to switch to
 */
export function switchExample(exampleId) {
    if (getCurrentExample() === exampleId) return;
    
    setCurrentExample(exampleId);
    const autoReveal = IS_LOCALHOST && DEV_MODE;
    setFeedbackRevealed(autoReveal); // In DEV_MODE on localhost, auto-reveal
    updateExampleButtons();
    loadExample(exampleId);
    hideFeedback();
}

/**
 * Update active state of example buttons
 */
export function updateExampleButtons() {
    const currentExample = getCurrentExample();
    document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-example') === currentExample) {
            btn.classList.add('active');
        }
    });
}

// ============= EXAMPLE LOADING =============

/**
 * Load an example's data
 * @param {string} exampleId - The example ID to load
 */
export function loadExample(exampleId) {
    setCurrentData(null);
    
    Promise.all([
        fetch(`examples/${exampleId}/essay.md`).then(r => r.text()),
        fetch(`examples/${exampleId}/annotations.json`).then(r => r.json())
    ])
    .then(([markdown, annotations]) => {
        setCurrentData(annotations);
        fetchEssayAndRender(exampleId, annotations, markdown);
    })
    .catch(err => {
        console.error('Failed to load example:', err);
    });
}

/**
 * Render with essay and annotations data
 * @param {string} exampleId - Example ID
 * @param {Object} annotations - Annotation data
 * @param {string} markdown - Essay markdown
 */
function fetchEssayAndRender(exampleId, annotations, markdown) {
    if (!markdown) {
        fetch(`examples/${exampleId}/essay.md`)
            .then(r => r.text())
            .then(md => {
                const parsed = parseEssayMarkdown(md);
                document.getElementById('essay-question').textContent = parsed.question;
                renderContent(parsed.essay, annotations);
            });
    } else {
        const parsed = parseEssayMarkdown(markdown);
        document.getElementById('essay-question').textContent = parsed.question;
        renderContent(parsed.essay, annotations);
    }
}

/**
 * Parse essay markdown file
 * @param {string} markdown - Raw markdown content
 * @returns {Object} - { question, essay }
 */
export function parseEssayMarkdown(markdown) {
    const lines = markdown.split('\n');
    let question = '';
    let essay = '';
    let inEssay = false;
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.startsWith('Question:')) {
            for (let j = i + 1; j < lines.length; j++) {
                if (lines[j].startsWith('Essay:')) {
                    inEssay = true;
                    i = j;
                    break;
                }
                if (lines[j].trim()) {
                    question += (question ? ' ' : '') + lines[j].trim();
                }
            }
        } else if (line.startsWith('Essay:')) {
            inEssay = true;
        } else if (inEssay) {
            essay += line + '\n';
        }
    }
    
    return { question: question.trim(), essay: essay.trim() };
}

// ============= CONTENT RENDERING =============

/**
 * Check if source JSON has teacherFeedback (i.e., it's a reviewed export)
 */
function hasSourceTeacherFeedback(data) {
    return data.teacherFeedback && Array.isArray(data.teacherFeedback) && data.teacherFeedback.length > 0;
}

/**
 * Get the feedback to display from source data
 * Priority: teacherFeedback (if exists) > aiFeedback > feedback (legacy)
 */
function getSourceFeedback(data) {
    if (hasSourceTeacherFeedback(data)) {
        return data.teacherFeedback;
    }
    return data.aiFeedback || data.feedback || [];
}

/**
 * Render the current content
 * @param {string} essayText - Essay text
 * @param {Object} data - Annotation data
 */
function renderContent(essayText, data) {
    setActiveHighlight(null);
    
    // Store essay text for later re-rendering
    _currentEssayText = essayText;
    
    // Extract AI suggested grades from data
    initGradesFromData(data);
    
    // Render grade bar
    renderGradeBar();
    
    // Determine which feedback to use for highlights
    // If source has teacherFeedback (reviewed export), use that
    const feedbackForHighlights = getSourceFeedback(data);
    
    // Extract highlights from the appropriate feedback
    const highlights = extractHighlightsFromFeedback(feedbackForHighlights) || data.highlights || {};
    
    // Render essay
    renderEssayText(essayText, highlights);
    
    // Render feedback (use source teacherFeedback if available)
    renderFeedback(feedbackForHighlights, data.justification);
    
    // Setup handlers
    setupCitationHandlers();
    setupGradeButtons();
    
    // If source has teacherFeedback, this is a reviewed export - skip reveal flow
    if (hasSourceTeacherFeedback(data)) {
        setFeedbackRevealed(true);
        
        // Load teacher grades from source JSON if available
        // This populates editState so rubric/grades display correctly
        if (data.grades?.teacherFinal) {
            const tf = data.grades.teacherFinal;
            initTeacherFinal(tf.finalGrade, tf.sacGrade, tf.rubricBands || {});
        }
        if (data.grades?.teacherInitial) {
            saveTeacherInitial(
                data.grades.teacherInitial.finalGrade,
                data.grades.teacherInitial.sacGrade,
                data.grades.teacherInitial.rubricBands || {}
            );
        }
        // Load teacher feedback into editState
        initTeacherFeedback(data.teacherFeedback);
        
        document.getElementById('grade-bar').classList.add('hidden');
        document.getElementById('feedback-sidebar').classList.add('revealed');
        const essayScrollArea = document.getElementById('essay-scroll-area');
        if (essayScrollArea) essayScrollArea.classList.remove('pre-reveal');
        applyPreviewHighlights();
        return;
    }
    
    // Set initial pre-reveal state on essay (disables text selection interactions)
    const essayScrollArea = document.getElementById('essay-scroll-area');
    if (essayScrollArea) essayScrollArea.classList.add('pre-reveal');
    
    // Auto-reveal in DEV_MODE on localhost
    if (IS_LOCALHOST && DEV_MODE) {
        setFeedbackRevealed(true);
        revealFeedback();
        return;
    }
    
    // Auto-reveal if teacher has already:
    // 1. Submitted grades (teacherInitial/teacherFeedback exist) - they already clicked Reveal
    // 2. OR entered pre-reveal data (grades/rubric) - they started but haven't clicked Reveal yet
    if (hasTeacherInitial() || hasTeacherFeedback() || hasPreRevealData()) {
        console.log('Auto-revealing: Teacher has existing data in localStorage');
        
        // If only pre-reveal data exists (not yet clicked Reveal), convert it to teacherInitial
        if (!hasTeacherInitial() && hasPreRevealData()) {
            const preRevealGrades = getPreRevealGrades();
            const preRevealBands = getPreRevealRubricBandsFromStorage();
            saveTeacherInitial(
                preRevealGrades.finalGrade || null,
                preRevealGrades.sacGrade || null,
                preRevealBands
            );
            initTeacherFinal(
                preRevealGrades.finalGrade || null,
                preRevealGrades.sacGrade || null,
                preRevealBands
            );
        }
        
        setFeedbackRevealed(true);
        revealFeedback();
    }
}

// ============= FEEDBACK VISIBILITY =============

/**
 * Hide feedback and show reveal button
 */
export function hideFeedback() {
    if (IS_LOCALHOST && DEV_MODE) {
        revealFeedback();
        return;
    }
    
    document.getElementById('grade-bar').classList.remove('hidden');
    document.getElementById('feedback-sidebar').classList.remove('revealed');
    
    // Mark essay as pre-reveal (disables interactions via CSS)
    const essayScrollArea = document.getElementById('essay-scroll-area');
    if (essayScrollArea) essayScrollArea.classList.add('pre-reveal');
    
    resetGradeState();
    
    const finalInput = document.getElementById('grade-final-input');
    const sacInput = document.getElementById('grade-sac-input');
    if (finalInput) finalInput.value = '';
    if (sacInput) sacInput.value = '';
    
    document.querySelectorAll('.essay-highlight').forEach(h => {
        h.classList.remove('preview', 'active', 'highlight-green', 'highlight-yellow', 'highlight-amber');
    });
}

/**
 * Show feedback and hide reveal button
 * 
 * In DEV_MODE: Edits modify AI feedback directly (for content curation)
 * In production: Creates teacher copy of feedback (for teacher simulation)
 */
export function revealFeedback() {
    setFeedbackRevealed(true);
    
    const currentData = getCurrentData();
    const isDevMode = IS_LOCALHOST && DEV_MODE;
    
    // Get the AI feedback source (new format: aiFeedback, legacy: feedback)
    const aiFeedbackSource = currentData?.aiFeedback || currentData?.feedback;
    
    // In production mode, capture teacher's initial grades
    if (!isDevMode && !hasTeacherInitial()) {
        const initialFinal = getTeacherPreRevealFinalGrade();
        const initialSac = getTeacherPreRevealSacGrade();
        const initialRubric = getPreRevealRubricBands();
        
        // Save teacher initial snapshot
        saveTeacherInitial(initialFinal, initialSac, initialRubric);
        
        // Initialize teacher final as a copy of initial
        initTeacherFinal(initialFinal, initialSac, initialRubric);
    }
    
    // In production mode, create teacher feedback copy from AI feedback
    // In DEV_MODE, skip this - edits go directly to currentData.feedback/aiFeedback
    if (!isDevMode && !hasTeacherFeedback() && aiFeedbackSource) {
        initTeacherFeedback(aiFeedbackSource);
    }
    
    document.getElementById('grade-bar').classList.add('hidden');
    document.getElementById('feedback-sidebar').classList.add('revealed');
    
    // Mark essay as revealed (enables interactions via CSS)
    const essayScrollArea = document.getElementById('essay-scroll-area');
    if (essayScrollArea) essayScrollArea.classList.remove('pre-reveal');
    
    // Determine which feedback to display
    // DEV_MODE: Use AI feedback directly (edits modify it)
    // Production: Use teacher's localStorage copy
    const feedbackToDisplay = isDevMode 
        ? aiFeedbackSource 
        : (getTeacherFeedback() || aiFeedbackSource);
    
    if (feedbackToDisplay) {
        // In production mode, re-render essay with teacher's highlights
        if (!isDevMode) {
            const highlights = extractHighlightsFromFeedback(feedbackToDisplay);
            const essayContainer = document.getElementById('essay-content');
            if (essayContainer && _currentEssayText) {
                renderEssayText(_currentEssayText, highlights);
            }
        }
        
        renderFeedback(feedbackToDisplay, currentData?.justification);
        setupCitationHandlers();
        setupGradeButtons();  // Re-setup grade button handlers after re-render
    }
    
    updateGradeComparisonOnReveal();
    applyPreviewHighlights();
}

