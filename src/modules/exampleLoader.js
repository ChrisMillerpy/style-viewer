/**
 * Example Loader Module
 * Handles loading examples and managing the 3-stage reveal workflow
 * 
 * Stage 1 (READING): Essay with highlights visible, sidebar placeholder
 * Stage 2 (FEEDBACK): Feedback chips visible, can enter grades
 * Stage 3 (COMPLETE): AI grades revealed
 */

import { 
    getCurrentExample, setCurrentExample, setCurrentData, getCurrentData,
    setActiveHighlight, IS_LOCALHOST, DEV_MODE, REVEAL_STAGE,
    initGradesFromData, setCurrentSectionType, resetForNewExample,
    getRevealStage, setRevealStage, getAiSuggestedFinalGrade, getAiSuggestedSacGrade
} from '../state/appState.js';
import { extractHighlightsFromFeedback, renderEssayText, applyPreviewHighlights } from './essayRenderer.js';
import { renderFeedback, renderFeedbackKey } from './feedbackRenderer.js';
import { setupGradeButtons, updateGradeComparison } from './gradeControls.js';
import { setupCitationHandlers, setupHighlightHandlersOnly } from './citationHandlers.js';
import { 
    saveRevealStage, getSavedRevealStage, hasRevealedFeedback,
    initTeacherFeedback, getTeacherFeedback, hasTeacherFeedback, getTeacherGrades
} from '../state/editState.js';

// ============= MODULE STATE =============

let _currentEssayText = '';

// ============= EXAMPLE SWITCHING =============

/**
 * Switch to a different example
 */
export function switchExample(exampleId) {
    if (getCurrentExample() === exampleId) return;
    
    setCurrentExample(exampleId);
    resetForNewExample();
    updateExampleButtons();
    loadExample(exampleId);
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
 */
export function loadExample(exampleId) {
    setCurrentData(null);
    
    Promise.all([
        fetch(`examples/${exampleId}/essay.json`)
            .then(r => {
                if (r.ok) return r.json();
                return fetch(`examples/${exampleId}/essay.md`).then(r => r.text());
            }),
        fetch(`examples/${exampleId}/annotations.json`).then(r => r.json())
    ])
    .then(([essayData, annotations]) => {
        setCurrentData(annotations);
        
        if (typeof essayData === 'object' && essayData !== null) {
            renderEssayFromJson(exampleId, annotations, essayData);
        } else {
            fetchEssayAndRender(exampleId, annotations, essayData);
        }
    })
    .catch(err => {
        console.error('Failed to load example:', err);
    });
}

/**
 * Render with legacy markdown format
 */
function fetchEssayAndRender(exampleId, annotations, markdown) {
    setCurrentSectionType('A');
    hideStimulusPanel();
    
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
 * Render essay from JSON format
 */
function renderEssayFromJson(exampleId, annotations, essayData) {
    const questionEl = document.getElementById('essay-question');
    const questionLabel = document.querySelector('#essay-scroll-area h3:first-child');
    
    setCurrentSectionType(essayData.section || 'A');
    
    if (essayData.section === 'B') {
        showStimulusPanel(essayData.stimulus);
        if (questionLabel) questionLabel.style.display = 'none';
        if (questionEl) questionEl.style.display = 'none';
    } else {
        hideStimulusPanel();
        if (questionLabel) questionLabel.style.display = '';
        if (questionEl) {
            questionEl.style.display = '';
            questionEl.textContent = essayData.question || '';
        }
    }
    
    renderContent(essayData.essay, annotations);
}

/**
 * Show stimulus panel
 */
function showStimulusPanel(stimulusPath) {
    const panel = document.getElementById('stimulus-panel');
    const img = document.getElementById('stimulus-image');
    
    if (panel && img) {
        img.src = stimulusPath;
        img.alt = 'Stimulus image';
        panel.classList.remove('hidden');
        panel.classList.add('visible');
        
        const mainContent = document.getElementById('main-content');
        if (mainContent) mainContent.classList.add('has-stimulus');
    }
}

/**
 * Hide stimulus panel
 */
function hideStimulusPanel() {
    const panel = document.getElementById('stimulus-panel');
    if (panel) {
        panel.classList.add('hidden');
        panel.classList.remove('visible');
    }
    
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.classList.remove('has-stimulus');
    
    const questionEl = document.getElementById('essay-question');
    const questionLabel = document.querySelector('#essay-scroll-area h3:first-child');
    if (questionLabel) questionLabel.style.display = '';
    if (questionEl) questionEl.style.display = '';
}

/**
 * Toggle stimulus panel
 */
export function toggleStimulusPanel() {
    const panel = document.getElementById('stimulus-panel');
    if (panel) panel.classList.toggle('collapsed');
}

/**
 * Parse essay markdown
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
 * Get the feedback source from data
 */
function getSourceFeedback(data) {
    if (data.teacherFeedback && Array.isArray(data.teacherFeedback) && data.teacherFeedback.length > 0) {
        return data.teacherFeedback;
    }
    return data.aiFeedback || data.feedback || [];
}

/**
 * Check if source has teacher feedback (reviewed export)
 */
function hasSourceTeacherFeedback(data) {
    return data.teacherFeedback && Array.isArray(data.teacherFeedback) && data.teacherFeedback.length > 0;
}

/**
 * Main content rendering
 */
function renderContent(essayText, data) {
    setActiveHighlight(null);
    _currentEssayText = essayText;
    
    // Initialize AI grades from data
    initGradesFromData(data);
    
    // Get feedback source
    const feedbackForHighlights = getSourceFeedback(data);
    const highlights = extractHighlightsFromFeedback(feedbackForHighlights) || data.highlights || {};
    
    // Render essay with highlights
    renderEssayText(essayText, highlights);
    
    // Check for saved reveal stage or if this is a reviewed export
    const savedStage = getSavedRevealStage();
    const isReviewedExport = hasSourceTeacherFeedback(data);
    
    // DEV_MODE: Skip to Stage 3 immediately
    if (IS_LOCALHOST && DEV_MODE) {
        setRevealStage(REVEAL_STAGE.COMPLETE);
        if (!hasTeacherFeedback()) {
            initTeacherFeedback(feedbackForHighlights);
        }
        showFeedbackStage(feedbackForHighlights, data.justification);
        showGradesStage();
        return;
    }
    
    // Reviewed export: Skip to Stage 3
    if (isReviewedExport) {
        setRevealStage(REVEAL_STAGE.COMPLETE);
        if (!hasTeacherFeedback()) {
            initTeacherFeedback(data.teacherFeedback);
        }
        showFeedbackStage(data.teacherFeedback, data.justification);
        showGradesStage();
        return;
    }
    
    // Restore saved stage
    if (savedStage >= REVEAL_STAGE.FEEDBACK) {
        setRevealStage(savedStage);
        if (!hasTeacherFeedback()) {
            initTeacherFeedback(feedbackForHighlights);
        }
        const feedbackToShow = getTeacherFeedback() || feedbackForHighlights;
        showFeedbackStage(feedbackToShow, data.justification);
        
        if (savedStage >= REVEAL_STAGE.COMPLETE) {
            showGradesStage();
        }
        return;
    }
    
    // Stage 1: Reading - show key with criterion colors
    setRevealStage(REVEAL_STAGE.READING);
    showReadingStage(feedbackForHighlights);
    applyPreviewHighlights();
}

// ============= STAGE UI FUNCTIONS =============

/**
 * Show Stage 1: Reading UI
 * Shows criterion key (colors + titles) but hides points
 */
function showReadingStage(feedbackSections) {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const feedbackPlaceholder = document.getElementById('feedback-placeholder');
    const feedbackShown = document.getElementById('feedback-shown-state');
    const sidebarHeader = document.getElementById('sidebar-header');
    const revealSection = document.getElementById('reveal-feedback-section');
    
    // Mark as reading stage (non-interactive highlights)
    if (essayScrollArea) {
        essayScrollArea.classList.add('stage-reading');
        essayScrollArea.classList.remove('stage-feedback');
    }
    
    // Show the feedback shown state (with key), hide placeholder
    if (feedbackPlaceholder) feedbackPlaceholder.classList.add('hidden');
    if (feedbackShown) feedbackShown.classList.remove('hidden');
    
    // Hide export button in Stage 1
    if (sidebarHeader) sidebarHeader.classList.add('hidden');
    
    // Render the criterion key with reveal button in sidebar
    if (feedbackSections) {
        renderFeedbackKey(feedbackSections);
    }
    
    // Hide old reveal button at bottom of essay (now in sidebar)
    if (revealSection) revealSection.classList.add('hidden');
    
    // Setup highlight click handlers for Stage 1
    setupHighlightHandlersOnly();
}

/**
 * Show Stage 2: Feedback UI
 */
function showFeedbackStage(feedbackSections, justification) {
    const essayScrollArea = document.getElementById('essay-scroll-area');
    const feedbackPlaceholder = document.getElementById('feedback-placeholder');
    const feedbackShown = document.getElementById('feedback-shown-state');
    const sidebarHeader = document.getElementById('sidebar-header');
    const revealSection = document.getElementById('reveal-feedback-section');
    
    // Mark as feedback stage (interactive highlights)
    if (essayScrollArea) {
        essayScrollArea.classList.remove('stage-reading');
        essayScrollArea.classList.add('stage-feedback');
    }
    
    // Hide placeholder, show feedback
    if (feedbackPlaceholder) feedbackPlaceholder.classList.add('hidden');
    if (feedbackShown) feedbackShown.classList.remove('hidden');
    
    // Show export button header in Stage 2+
    if (sidebarHeader) sidebarHeader.classList.remove('hidden');
    
    // Hide reveal button
    if (revealSection) revealSection.classList.add('hidden');
    
    // Check if we're at Stage 2 (not yet Stage 3) - hide AI grades
    const hideAiGrades = getRevealStage() < REVEAL_STAGE.COMPLETE;
    
    // Render feedback chips (now with section color indicators)
    renderFeedback(feedbackSections, justification, { hideAiGrades });
    
    // Setup handlers
    setupCitationHandlers();
    setupGradeButtons();
    
    // Apply preview highlights
    applyPreviewHighlights();
}

/**
 * Show Stage 3: AI Grades revealed
 */
function showGradesStage() {
    // Show AI grade suggestions by adding 'revealed' class
    const finalSuggestion = document.getElementById('edexia-final-suggestion');
    const sacSuggestion = document.getElementById('edexia-sac-suggestion');
    
    if (finalSuggestion) finalSuggestion.classList.add('revealed');
    if (sacSuggestion) sacSuggestion.classList.add('revealed');
    
    // Hide reveal AI buttons
    const revealFinalBtn = document.getElementById('reveal-final-grade-btn');
    const revealSacBtn = document.getElementById('reveal-sac-grade-btn');
    
    if (revealFinalBtn) revealFinalBtn.style.display = 'none';
    if (revealSacBtn) revealSacBtn.style.display = 'none';
    
    // Update grade comparison colors
    updateGradeComparison();
}

// ============= REVEAL ACTIONS =============

/**
 * Reveal feedback (Stage 1 → Stage 2)
 */
export function revealFeedback() {
    if (getRevealStage() >= REVEAL_STAGE.FEEDBACK) return;
    
    setRevealStage(REVEAL_STAGE.FEEDBACK);
    saveRevealStage(REVEAL_STAGE.FEEDBACK);
    
    const currentData = getCurrentData();
    const aiFeedback = currentData?.aiFeedback || currentData?.feedback;
    
    // Initialize teacher feedback copy
    if (!hasTeacherFeedback() && aiFeedback) {
        initTeacherFeedback(aiFeedback);
    }
    
    // Re-render essay with teacher's highlights
    const feedbackToDisplay = getTeacherFeedback() || aiFeedback;
    const highlights = extractHighlightsFromFeedback(feedbackToDisplay);
    if (_currentEssayText) {
        renderEssayText(_currentEssayText, highlights);
    }
    
    // Show feedback UI
    showFeedbackStage(feedbackToDisplay, currentData?.justification);
}

/**
 * Reveal AI grades (Stage 2 → Stage 3)
 */
export function revealAiGrades() {
    if (getRevealStage() >= REVEAL_STAGE.COMPLETE) return;
    
    setRevealStage(REVEAL_STAGE.COMPLETE);
    saveRevealStage(REVEAL_STAGE.COMPLETE);
    
    showGradesStage();
}

/**
 * Get current essay text (for re-rendering)
 */
export function getCurrentEssayText() {
    return _currentEssayText;
}
