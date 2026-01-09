/**
 * Example Loader Module
 * Handles loading examples and parsing markdown
 */

import { 
    getCurrentExample, setCurrentExample, setCurrentData,
    setActiveHighlight, setFeedbackRevealed, IS_LOCALHOST,
    resetGradeState, initGradesFromData, setCriteriaBands
} from '../state/appState.js';
import { extractHighlightsFromFeedback, renderEssayText, applyPreviewHighlights } from './essayRenderer.js';
import { renderFeedback } from './feedbackRenderer.js';
import { renderGradeBar, setupGradeButtons, updateGradeComparisonOnReveal } from './gradeControls.js';
import { setupCitationHandlers } from './citationHandlers.js';

// ============= EXAMPLE SWITCHING =============

/**
 * Switch to a different example
 * @param {string} exampleId - The example ID to switch to
 */
export function switchExample(exampleId) {
    if (getCurrentExample() === exampleId) return;
    
    setCurrentExample(exampleId);
    setFeedbackRevealed(IS_LOCALHOST); // On localhost, always stay revealed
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
 * Render the current content
 * @param {string} essayText - Essay text
 * @param {Object} data - Annotation data
 */
function renderContent(essayText, data) {
    setActiveHighlight(null);
    
    // Extract grades from data
    initGradesFromData(data);
    setCriteriaBands(data.criteriaBands || {});
    
    // Render grade bar
    renderGradeBar();
    
    // Extract highlights
    const highlights = extractHighlightsFromFeedback(data.feedback) || data.highlights || {};
    
    // Render essay
    renderEssayText(essayText, highlights);
    
    // Render feedback
    renderFeedback(data.feedback, data.justification);
    
    // Setup handlers
    setupCitationHandlers();
    setupGradeButtons();
    
    // Auto-reveal on localhost
    if (IS_LOCALHOST) {
        setFeedbackRevealed(true);
        revealFeedback();
    }
}

// ============= FEEDBACK VISIBILITY =============

/**
 * Hide feedback and show reveal button
 */
export function hideFeedback() {
    if (IS_LOCALHOST) {
        revealFeedback();
        return;
    }
    
    document.getElementById('grade-bar').classList.remove('hidden');
    document.getElementById('feedback-sidebar').classList.remove('revealed');
    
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
 */
export function revealFeedback() {
    setFeedbackRevealed(true);
    
    document.getElementById('grade-bar').classList.add('hidden');
    document.getElementById('feedback-sidebar').classList.add('revealed');
    
    updateGradeComparisonOnReveal();
    applyPreviewHighlights();
}

