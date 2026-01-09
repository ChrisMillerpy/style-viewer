// Essay Feedback Viewer - Main Application
(function() {
    'use strict';
    
    // Available examples - order matters for sidebar display
    const EXAMPLES = ['06', '22', '66', '67', '87', '95', '8529', '38795', '5775', '5792'];
    const STORAGE_KEY = 'essayFeedbackViewerState';
    
    let currentExample = '8529';
    let activeHighlight = null;
    let feedbackRevealed = false;
    let globalListenersAdded = false;
    
    // Check if running on localhost - always reveal feedback on localhost
    const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    // Dual grade system
    let teacherFinalGrade = null; // /10
    let teacherSacGrade = null;   // /40
    let edexiaFinalGrade = 5;     // AI suggestion /10
    let edexiaSacGrade = 20;      // AI suggestion /40
    let currentFinalGrade = 5;
    let currentSacGrade = 20;
    
    // SAC rubric criteria bands for modal (maps criterion title to band)
    let criteriaBands = {};
    
    // Current loaded data (mutable for edits)
    let currentData = null;
    
    // Track all edits for export
    let editState = {
        grades: {},
        rubricBands: {},
        feedbackEdits: {},
        deletedFeedback: [],
        citationAdds: {},
        citationDeletes: {},  // Track deleted citations per example: { "87": { "0-0": ["rationality"] } }
        customFeedback: {},
        contentEdits: {}  // Track edited section content strings: { "87": { "3": "new content text" } }
    };
    
    // Initialize the page
    function init() {
        setupExampleButtons();
        setupExportImportButtons();
        loadExample(currentExample);
        setupRubricModal();
        setupResetButton();
    }
    
    // Setup reset button
    function setupResetButton() {
        const resetBtn = document.getElementById('reset-btn');
        const resetModal = document.getElementById('reset-modal');
        const resetConfirm = document.getElementById('reset-confirm');
        const resetCancel = document.getElementById('reset-cancel');
        const resetClose = document.getElementById('reset-modal-close');
        const resetBackdrop = resetModal?.querySelector('.reset-modal-backdrop');
        
        if (resetBtn && resetModal) {
            resetBtn.addEventListener('click', () => {
                resetModal.classList.remove('hidden');
            });
            
            const closeModal = () => {
                resetModal.classList.add('hidden');
            };
            
            resetCancel?.addEventListener('click', closeModal);
            resetClose?.addEventListener('click', closeModal);
            resetBackdrop?.addEventListener('click', closeModal);
            
            resetConfirm?.addEventListener('click', () => {
                localStorage.removeItem(STORAGE_KEY);
                location.reload();
            });
        }
    }
    
    // Load state from localStorage
    function loadStateFromStorage() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const state = JSON.parse(saved);
                // Merge saved state with defaults to ensure all properties exist
                if (state.editState) {
                    editState = {
                        grades: state.editState.grades || {},
                        rubricBands: state.editState.rubricBands || {},
                        feedbackEdits: state.editState.feedbackEdits || {},
                        deletedFeedback: state.editState.deletedFeedback || [],
                        citationAdds: state.editState.citationAdds || {},
                        citationDeletes: state.editState.citationDeletes || {},
                        customFeedback: state.editState.customFeedback || {},
                        contentEdits: state.editState.contentEdits || {}
                    };
                }
                // Only use saved example if it's a valid example ID
                if (state.currentExample && EXAMPLES.includes(state.currentExample)) {
                    currentExample = state.currentExample;
                }
            }
        } catch (e) {
            console.warn('Failed to load state from localStorage:', e);
        }
    }
    
    // Save state to localStorage
    function saveStateToStorage() {
        try {
            const state = {
                currentExample,
                editState,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Failed to save state to localStorage:', e);
        }
    }
    
    // Setup export button handler
    function setupExportImportButtons() {
        const exportBtn = document.getElementById('export-btn');
        
        if (exportBtn) {
            exportBtn.addEventListener('click', exportAnnotations);
        }
    }
    
    // Export annotations as JSON file
    function exportAnnotations() {
        if (!currentData) {
            alert('No data loaded to export');
            return;
        }
        
        // Build export data by merging original with edits
        const exportData = JSON.parse(JSON.stringify(currentData));
        
        // Apply grade edits (support both old and new format)
        if (editState.grades[currentExample]) {
            if (editState.grades[currentExample].final !== undefined) {
                // New format: root-level finalGrade
                exportData.finalGrade = editState.grades[currentExample].final;
                // Also update old format if present
                if (exportData.justification) {
                    exportData.justification.finalGrade = editState.grades[currentExample].final;
                }
            }
            if (editState.grades[currentExample].sac !== undefined) {
                // New format: root-level sacGrade
                exportData.sacGrade = editState.grades[currentExample].sac;
                // Also update old format if present
                if (exportData.justification) {
                    exportData.justification.sacGrade = editState.grades[currentExample].sac;
                }
            }
            if (editState.grades[currentExample].grade !== undefined && exportData.justification) {
                exportData.justification.grade = editState.grades[currentExample].grade;
            }
        }
        
        // Apply rubric band edits (support both old sacCriteria and new criteriaBands)
        if (editState.rubricBands[currentExample]) {
            if (exportData.criteriaBands) {
                Object.entries(editState.rubricBands[currentExample]).forEach(([criterion, band]) => {
                    exportData.criteriaBands[criterion] = band;
                });
            }
            if (exportData.sacCriteria) {
                Object.entries(editState.rubricBands[currentExample]).forEach(([index, band]) => {
                    if (exportData.sacCriteria[index]) {
                        exportData.sacCriteria[index].band = band;
                    }
                });
            }
        }
        
        // Apply feedback text edits
        if (editState.feedbackEdits[currentExample]) {
            Object.entries(editState.feedbackEdits[currentExample]).forEach(([citeId, edit]) => {
                // Update in highlights
                if (exportData.highlights && exportData.highlights[citeId]) {
                    exportData.highlights[citeId].forEach(h => {
                        if (edit.comment !== undefined) h.comment = edit.comment;
                    });
                }
                // Update in feedback points
                if (edit.text !== undefined && exportData.feedback) {
                    exportData.feedback.forEach(section => {
                        if (section.points) {
                            section.points.forEach(point => {
                                if (String(point.citeId) === String(citeId)) {
                                    point.text = edit.text;
                                }
                            });
                        }
                    });
                }
            });
        }
        
        // Remove deleted feedback from export
        if (editState.deletedFeedback && editState.deletedFeedback.length > 0) {
            // Remove from feedback points
            if (exportData.feedback) {
                exportData.feedback.forEach(section => {
                    if (section.points) {
                        section.points = section.points.filter(point => 
                            !editState.deletedFeedback.includes(String(point.citeId))
                        );
                    }
                });
            }
            // Remove from highlights
            if (exportData.highlights) {
                editState.deletedFeedback.forEach(citeId => {
                    delete exportData.highlights[citeId];
                });
            }
        }
        
        // Add custom feedback chips (as regular points, no tracking flags)
        if (editState.customFeedback && editState.customFeedback[currentExample]) {
            Object.entries(editState.customFeedback[currentExample]).forEach(([sectionIndex, customItems]) => {
                const section = exportData.feedback && exportData.feedback[parseInt(sectionIndex)];
                if (section) {
                    if (!section.points) section.points = [];
                    customItems.forEach(item => {
                        section.points.push({
                            text: item.text,
                            type: item.type || 'amber',
                            highlights: [] // New points start with no highlights
                        });
                    });
                }
            });
        }
        
        // Merge citation additions into highlights (so they appear as real highlights)
        if (editState.citationAdds && editState.citationAdds[currentExample]) {
            Object.entries(editState.citationAdds[currentExample]).forEach(([citeId, citations]) => {
                // Find the point and add to its highlights
                if (exportData.feedback) {
                    const [sectionIdx, pointIdx] = citeId.split('-').map(Number);
                    const section = exportData.feedback[sectionIdx];
                    if (section && section.points && section.points[pointIdx]) {
                        if (!section.points[pointIdx].highlights) {
                            section.points[pointIdx].highlights = [];
                        }
                        citations.forEach(c => {
                            section.points[pointIdx].highlights.push({
                                text: c.text,
                                type: c.type || 'amber',
                                comment: ''
                            });
                        });
                    }
                }
            });
        }
        
        // Remove deleted citations from highlights in the export
        if (editState.citationDeletes && editState.citationDeletes[currentExample]) {
            const deletedCitations = editState.citationDeletes[currentExample];
            if (exportData.feedback) {
                exportData.feedback.forEach((section, sectionIdx) => {
                    if (section.points) {
                        section.points.forEach((point, pointIdx) => {
                            const pointId = `${sectionIdx}-${pointIdx}`;
                            const deletedTexts = deletedCitations[pointId] || [];
                            if (point.highlights && deletedTexts.length > 0) {
                                point.highlights = point.highlights.filter(h => !deletedTexts.includes(h.text));
                            }
                        });
                    }
                });
            }
        }
        
        // Apply content edits (for sections like Next Steps that use content string)
        if (editState.contentEdits && editState.contentEdits[currentExample]) {
            Object.entries(editState.contentEdits[currentExample]).forEach(([sectionIndex, newContent]) => {
                const section = exportData.feedback && exportData.feedback[parseInt(sectionIndex)];
                if (section && section.content !== undefined) {
                    section.content = newContent;
                }
            });
        }
        
        // Add minimal metadata
        exportData._exportedAt = new Date().toISOString();
        
        // Download as JSON
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentExample}-annotations-reviewed.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // Setup example button handlers
    function setupExampleButtons() {
        document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const exampleId = btn.getAttribute('data-example');
                switchExample(exampleId);
            });
        });
        
        // Reveal feedback button
        document.getElementById('reveal-feedback-btn').addEventListener('click', () => {
            revealFeedback();
        });
        
        // Enter key to reveal feedback
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !feedbackRevealed) {
                // Don't trigger if typing in an input or modal is open
                const isInputActive = document.activeElement.tagName === 'INPUT' || 
                                     document.activeElement.tagName === 'TEXTAREA' ||
                                     document.activeElement.isContentEditable;
                const isModalOpen = !document.getElementById('rubric-modal').classList.contains('hidden');
                
                if (!isInputActive && !isModalOpen) {
                    revealFeedback();
                }
            }
        });
    }
    
    // Setup rubric modal handlers
    function setupRubricModal() {
        const modal = document.getElementById('rubric-modal');
        const closeBtn = document.getElementById('rubric-modal-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                // Restore original selections on close (acts like cancel)
                rowBandSelections = [...originalRowBandSelections];
                rubricBandsModified = false;
                closeRubricModal();
            });
        }
        
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    // Clicking outside acts like cancel
                    rowBandSelections = [...originalRowBandSelections];
                    rubricBandsModified = false;
                    closeRubricModal();
                }
            });
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
                // Escape acts like cancel
                rowBandSelections = [...originalRowBandSelections];
                rubricBandsModified = false;
                closeRubricModal();
            }
        });
    }
    
    // Switch to a different example
    function switchExample(exampleId) {
        if (currentExample === exampleId) return;
        
        currentExample = exampleId;
        feedbackRevealed = isLocalhost; // On localhost, always stay revealed
        updateExampleButtons();
        loadExample(exampleId);
        hideFeedback();
    }
    
    // Update active state of example buttons
    function updateExampleButtons() {
        document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-example') === currentExample) {
                btn.classList.add('active');
            }
        });
    }
    
    // Load an example's data
    function loadExample(exampleId) {
        // Clear current data
        currentData = null;
        
        // Load both essay markdown and annotations JSON in parallel
        Promise.all([
            fetch(`examples/${exampleId}/essay.md`).then(r => r.text()),
            fetch(`examples/${exampleId}/annotations.json`).then(r => r.json())
        ])
        .then(([markdown, annotations]) => {
            currentData = annotations;
            fetchEssayAndRender(exampleId, annotations, markdown);
        })
        .catch(err => {
            console.error('Failed to load example:', err);
        });
    }
    
    // Render with essay and annotations data
    function fetchEssayAndRender(exampleId, annotations, markdown) {
        // If markdown not provided, fetch it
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
    
    // Parse essay markdown file
    function parseEssayMarkdown(markdown) {
        const lines = markdown.split('\n');
        let question = '';
        let essay = '';
        let inEssay = false;
        
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.startsWith('Question:')) {
                // Next non-empty line(s) until Essay: is the question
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
    
    // Hide feedback and show reveal button
    function hideFeedback() {
        // On localhost, always reveal feedback immediately
        if (isLocalhost) {
            revealFeedback();
            return;
        }
        
        // Show grade bar, hide sidebar
        document.getElementById('grade-bar').classList.remove('hidden');
        document.getElementById('feedback-sidebar').classList.remove('revealed');
        
        // Reset teacher grades
        teacherFinalGrade = null;
        teacherSacGrade = null;
        
        // Clear inputs
        const finalInput = document.getElementById('grade-final-input');
        const sacInput = document.getElementById('grade-sac-input');
        if (finalInput) finalInput.value = '';
        if (sacInput) sacInput.value = '';
        
        // Remove all preview highlights
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('preview', 'active', 'highlight-green', 'highlight-yellow', 'highlight-amber');
        });
    }
    
    // Show feedback and hide reveal button
    function revealFeedback() {
        feedbackRevealed = true;
        
        // Hide grade bar, show sidebar
        document.getElementById('grade-bar').classList.add('hidden');
        document.getElementById('feedback-sidebar').classList.add('revealed');
        
        // Update the grade comparison with the teacher's predicted grade
        updateGradeComparisonOnReveal();
        
        // Apply preview highlights to all highlights
        applyPreviewHighlights();
    }
    
    // Update grade comparison UI when reveal happens
    function updateGradeComparisonOnReveal() {
        // Default if no grade selected
        if (teacherFinalGrade === null) teacherFinalGrade = 5;
        if (teacherSacGrade === null) teacherSacGrade = 20;
        
        currentFinalGrade = teacherFinalGrade;
        currentSacGrade = teacherSacGrade;
        
        // Apply any saved edits from localStorage
        if (editState.grades[currentExample]) {
            if (editState.grades[currentExample].final !== undefined) {
                currentFinalGrade = editState.grades[currentExample].final;
            }
            if (editState.grades[currentExample].sac !== undefined) {
                currentSacGrade = editState.grades[currentExample].sac;
            }
        }
        
        const finalDisplay = document.getElementById('grade-final-display');
        const sacDisplay = document.getElementById('grade-sac-display');
        
        if (finalDisplay) finalDisplay.textContent = currentFinalGrade;
        if (sacDisplay) sacDisplay.textContent = currentSacGrade;
        
        // Update the comparison state
        updateGradeComparison();
    }
    
    // Apply light preview highlights to all highlights
    function applyPreviewHighlights() {
        const allHighlights = document.querySelectorAll('.essay-highlight');
        
        // Group highlights by their text content to detect conflicts
        const highlightsByText = new Map();
        allHighlights.forEach(highlight => {
            const text = highlight.textContent;
            if (!highlightsByText.has(text)) {
                highlightsByText.set(text, []);
            }
            highlightsByText.get(text).push(highlight);
        });
        
        // Apply preview class, handling green priority
        highlightsByText.forEach((highlights, text) => {
            const hasGreen = highlights.some(h => h.getAttribute('data-type') === 'green');
            const hasOther = highlights.some(h => ['amber', 'yellow'].includes(h.getAttribute('data-type')));
            
            highlights.forEach(highlight => {
                if (hasGreen && hasOther) {
                    if (highlight.getAttribute('data-type') === 'green') {
                        highlight.classList.add('preview');
                    }
                } else {
                    highlight.classList.add('preview');
                }
            });
        });
    }
    
    // Render the current content
    function renderContent(essayText, data) {
        activeHighlight = null;
        
        // Extract grades from data (support both old and new format)
        edexiaFinalGrade = data.finalGrade || (data.justification && data.justification.finalGrade) || (data.justification && data.justification.grade) || 5;
        edexiaSacGrade = data.sacGrade || (data.justification && data.justification.sacGrade) || 20;
        
        // Store SAC criteria bands for rubric modal
        criteriaBands = data.criteriaBands || {};
        
        // Render the grade bar (dual input)
        renderGradeBar();
        
        // Extract highlights from nested feedback structure (new format) or use top-level highlights (old format)
        const highlights = extractHighlightsFromFeedback(data.feedback) || data.highlights || {};
        
        // Render essay text with highlight markers
        renderEssayText(essayText, highlights);
        
        // Render feedback with citations
        renderFeedback(data.feedback, data.justification);
        
        // Setup click handlers
        setupCitationHandlers();
        
        // Setup grade adjustment buttons
        setupGradeButtons();
        
        // On localhost, auto-reveal feedback after render
        if (isLocalhost) {
            feedbackRevealed = true;
            revealFeedback();
        }
    }
    
    // Extract highlights from nested feedback structure into flat map
    function extractHighlightsFromFeedback(feedbackSections) {
        if (!feedbackSections) return null;
        
        const highlightsMap = {};
        let hasNestedHighlights = false;
        
        // Get deleted citations for current example
        const deletedCitations = editState.citationDeletes[currentExample] || {};
        
        feedbackSections.forEach((section, sectionIndex) => {
            if (section.points) {
                section.points.forEach((point, pointIndex) => {
                    if (point.highlights && point.highlights.length > 0) {
                        hasNestedHighlights = true;
                        const pointId = `${sectionIndex}-${pointIndex}`;
                        
                        // Filter out deleted citations
                        const deletedTexts = deletedCitations[pointId] || [];
                        const filteredHighlights = point.highlights
                            .filter(h => !deletedTexts.includes(h.text))
                            .map(h => ({
                                text: h.text,
                                // Use highlight's own type if specified, otherwise fall back to point type
                                type: h.type || point.type || 'amber',
                                comment: h.comment
                            }));
                        
                        if (filteredHighlights.length > 0) {
                            highlightsMap[pointId] = filteredHighlights;
                        }
                    }
                });
            }
        });
        
        // Also include user-added highlights from editState.citationAdds
        if (editState.citationAdds && editState.citationAdds[currentExample]) {
            hasNestedHighlights = true;
            Object.entries(editState.citationAdds[currentExample]).forEach(([citeId, citations]) => {
                if (!highlightsMap[citeId]) {
                    highlightsMap[citeId] = [];
                }
                citations.forEach(c => {
                    // Check if this text isn't already in the highlights (avoid duplicates)
                    const alreadyExists = highlightsMap[citeId].some(h => h.text === c.text);
                    if (!alreadyExists) {
                        highlightsMap[citeId].push({
                            text: c.text,
                            type: c.type || 'amber',
                            comment: c.comment || '',
                            isUserAdded: true  // Mark as user-added for special CSS handling
                        });
                    }
                });
            });
        }
        
        // Return null if no nested highlights found (old format)
        return hasNestedHighlights ? highlightsMap : null;
    }
    
    // Render the grade bar with dual inputs
    function renderGradeBar() {
        const gradeBarContent = document.getElementById('grade-bar-content');
        if (!gradeBarContent) return;
        
        let html = '';
        
        // Grade input (/10)
        html += '<div class="grade-input-group">';
        html += '<div class="grade-input-wrapper">';
        html += '<input type="text" class="grade-input" id="grade-final-input" placeholder="—" maxlength="2">';
        html += '<span class="grade-input-max">/10</span>';
        html += '</div>';
        html += '</div>';
        
        // Grade input (/40)
        html += '<div class="grade-input-group">';
        html += '<div class="grade-input-wrapper">';
        html += '<input type="text" class="grade-input" id="grade-sac-input" placeholder="—" maxlength="2">';
        html += '<span class="grade-input-max">/40</span>';
        html += '</div>';
        html += '</div>';
        
        gradeBarContent.innerHTML = html;
        
        // Setup handlers
        setupGradeInputHandlers();
    }
    
    // Setup grade input handlers
    function setupGradeInputHandlers() {
        const finalInput = document.getElementById('grade-final-input');
        const sacInput = document.getElementById('grade-sac-input');
        
        if (finalInput) {
            finalInput.addEventListener('input', () => {
                finalInput.value = finalInput.value.replace(/[^0-9]/g, '');
                let value = parseInt(finalInput.value);
                if (!isNaN(value)) {
                    if (value > 10) { finalInput.value = 10; value = 10; }
                    if (value < 1 && finalInput.value !== '') { finalInput.value = 1; value = 1; }
                    teacherFinalGrade = value;
                } else {
                    teacherFinalGrade = null;
                }
            });
            
            finalInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') finalInput.blur();
            });
        }
        
        if (sacInput) {
            sacInput.addEventListener('input', () => {
                sacInput.value = sacInput.value.replace(/[^0-9]/g, '');
                let value = parseInt(sacInput.value);
                if (!isNaN(value)) {
                    if (value > 40) { sacInput.value = 40; value = 40; }
                    if (value < 1 && sacInput.value !== '') { sacInput.value = 1; value = 1; }
                    teacherSacGrade = value;
                } else {
                    teacherSacGrade = null;
                }
            });
            
            sacInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') sacInput.blur();
            });
        }
    }
    
    // Render essay text and prepare highlights
    function renderEssayText(text, highlights) {
        const essayContent = document.getElementById('essay-content');
        
        let processedText = text;
        const flatHighlights = [];
        
        // Add feedback highlights (handle both formats: top-level object or null)
        if (highlights && typeof highlights === 'object') {
            Object.entries(highlights).forEach(([id, highlightArray]) => {
                highlightArray.forEach(highlight => {
                    flatHighlights.push({ id, ...highlight });
                });
            });
        }
        
        // Sort by length (longest first) to avoid nested replacements
        flatHighlights.sort((a, b) => b.text.length - a.text.length);
        
        // Mark each highlight location
        flatHighlights.forEach(highlight => {
            const escapedText = escapeRegex(highlight.text);
            const regex = new RegExp(`(${escapedText})`, 'i');
            
            if (regex.test(processedText)) {
                let commentAttr = '';
                if (highlight.comment) {
                    const encodedComment = btoa(unescape(encodeURIComponent(highlight.comment)));
                    commentAttr = `data-comment-encoded="${encodedComment}"`;
                }
                // Add user-added class for highlights from editState.citationAdds
                const userAddedClass = highlight.isUserAdded ? ' user-added' : '';
                processedText = processedText.replace(regex, 
                    `<span class="essay-highlight${userAddedClass}" data-highlight="${highlight.id}" data-type="${highlight.type}" ${commentAttr}>$1</span>`
                );
            }
        });
        
        // Split into paragraphs and wrap
        const processedParagraphs = processedText.split('\n\n').filter(p => p.trim());
        const html = processedParagraphs.map(p => `<p>${p}</p>`).join('\n');
        
        essayContent.innerHTML = html;
    }
    
    // Render feedback with citation circles
    function renderFeedback(feedbackSections, justification) {
        const feedbackContent = document.getElementById('feedback-content');
        
        let html = '';
        
        // Render dual grade comparison UI at the top
        html += '<div class="grade-row dual">';
        
        // Grade /10
        html += '<div class="grade-block">';
        html += '<div class="grade-controls">';
        html += '<button id="grade-final-down" class="grade-btn">−</button>';
        html += '<div class="grade-value-wrapper">';
        html += '<span id="grade-final-display" class="grade-value">' + (teacherFinalGrade || 5) + '</span>';
        html += '<span class="grade-max">/10</span>';
            html += '</div>';
        html += '<button id="grade-final-up" class="grade-btn">+</button>';
            html += '</div>';
        html += '<span class="edexia-suggestion diff-match has-tooltip" id="edexia-final-suggestion" data-tooltip="Predicted AI Grade">✨' + edexiaFinalGrade + '</span>';
            html += '</div>';
        
        // Grade /40 with rubric link below
        html += '<div class="grade-block">';
        html += '<div class="grade-controls-wrapper">';
        html += '<div class="grade-controls">';
        html += '<button id="grade-sac-down" class="grade-btn">−</button>';
        html += '<div class="grade-value-wrapper">';
        html += '<span id="grade-sac-display" class="grade-value">' + (teacherSacGrade || 20) + '</span>';
        html += '<span class="grade-max">/40</span>';
        html += '</div>';
        html += '<button id="grade-sac-up" class="grade-btn">+</button>';
        html += '</div>';
        html += '<button id="rubric-btn" class="rubric-link">View rubric →</button>';
        html += '</div>';
        html += '<span class="edexia-suggestion diff-match has-tooltip" id="edexia-sac-suggestion" data-tooltip="Predicted AI Grade">✨' + edexiaSacGrade + '</span>';
        html += '</div>';
        
        html += '</div>'; // End grade-row
        
        // Render feedback sections (simple chip style like example 87)
        feedbackSections.forEach((section, index) => {
            html += '<div class="feedback-subsection mb-4">';
            
            if (section.subtitle) {
                html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
            }
            
            if (section.title) {
                html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
            }
            
            // Handle points array format
            if (section.points && section.points.length > 0) {
                html += '<div class="feedback-chips-container">';
                section.points.forEach((point, pointIndex) => {
                    // Generate citeId from indices (supports both old citeId format and new nested format)
                    const citeId = point.citeId !== undefined ? point.citeId : `${index}-${pointIndex}`;
                    
                    // Skip if deleted (compare as strings since deletedFeedback stores string IDs)
                    if (editState.deletedFeedback.includes(String(citeId))) {
                        return;
                    }
                    
                    let chipClass = 'feedback-chip-amber'; // default
                    if (point.type === 'green') chipClass = 'feedback-chip-green';
                    else if (point.type === 'yellow') chipClass = 'feedback-chip-yellow';
                    else if (point.type === 'amber' || point.type === 'red') chipClass = 'feedback-chip-amber';
                    
                    // Check for edited text
                    let displayText = point.text;
                    if (editState.feedbackEdits[currentExample] && 
                        editState.feedbackEdits[currentExample][citeId] &&
                        editState.feedbackEdits[currentExample][citeId].text) {
                        displayText = editState.feedbackEdits[currentExample][citeId].text;
                    }
                    
                    html += `<div class="feedback-chip ${chipClass}" data-cite="${citeId}" data-type="${point.type}" data-section="${index}" data-point="${pointIndex}">`;
                    html += `<span class="feedback-chip-text">${displayText}</span>`;
                    html += `<button class="feedback-chip-edit" title="Edit">✎</button>`;
                    html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                    html += '</div>';
                });
                
                // Add custom feedback chips from editState
                if (editState.customFeedback && editState.customFeedback[currentExample] && editState.customFeedback[currentExample][index]) {
                    editState.customFeedback[currentExample][index].forEach((customItem) => {
                        let chipClass = 'feedback-chip-amber';
                        if (customItem.type === 'green') chipClass = 'feedback-chip-green';
                        else if (customItem.type === 'yellow') chipClass = 'feedback-chip-yellow';
                        
                        html += `<div class="feedback-chip ${chipClass}" data-cite="${customItem.id}" data-type="${customItem.type || 'amber'}" data-section="${index}" data-custom="true">`;
                        html += `<span class="feedback-chip-text">${customItem.text}</span>`;
                        html += `<button class="feedback-chip-edit" title="Edit">✎</button>`;
                        html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                        html += '</div>';
                    });
                }
                
                // Add "+" button to add custom feedback
                html += `<button class="feedback-add-btn" data-section="${index}" title="Add custom feedback">+</button>`;
                html += '</div>';
            } else if (section.content) {
                // Fallback for sections with content string (like Next Steps)
                // Check for edited content
                let displayContent = section.content;
                if (editState.contentEdits && editState.contentEdits[currentExample] && editState.contentEdits[currentExample][index] !== undefined) {
                    displayContent = editState.contentEdits[currentExample][index];
                }
                const processedContent = processCiteTags(displayContent);
                html += `<div class="feedback-content-wrapper" data-section="${index}">`;
                html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text" data-section="${index}">${processedContent}</div>`;
                html += `</div>`;
            }
            
            html += '</div>';
        });
        
        feedbackContent.innerHTML = html;
        
        // Setup rubric button handler
        const rubricBtn = document.getElementById('rubric-btn');
        if (rubricBtn) {
            rubricBtn.addEventListener('click', () => {
                openRubricModal();
            });
        }
    }
    
    // VCAA Rubric data
    const vcaaRubric = [
        {
            keySkills: `<p>Explore and analyse</p>
                <ul>
                    <li>the dynamics of a text including characters' motivations, the tensions in relationships, the function of settings, the complexities of plot and the role of point of view</li>
                    <li>the ideas, concerns and conflicts in a text</li>
                    <li>the historical context, and the social and cultural values in a text.</li>
                </ul>`,
            bands: {
                'Very Low': 'Refers to characters and concerns in the text.',
                'Low': 'Describes characters and concerns in the text.',
                'Medium': 'Engages with ideas and/or values presented in the text, including discussion of character, setting and other aspects of the text.',
                'High': 'Explains interconnected ideas and values presented in the text, including discussion of character, setting and other aspects of the text.',
                'Very High': 'Examines critically the ideas, concerns and values, and including discussion of character, setting and other aspects of the text.'
            }
        },
        {
            keySkills: 'Explore and analyse the impact of the vocabulary, text structures and language features on a text and how these elements shape meaning.',
            bands: {
                'Very Low': 'Refers to the text type or form and/or refers to vocabulary/features used in the text.',
                'Low': 'Describes aspects of the text type or form and vocabulary or features in relation to ideas, characters or concerns.',
                'Medium': 'Engages with relevant text structures, language features and vocabulary, in relation to the topic, to discuss ideas and/or concerns.',
                'High': 'Explains the relevant text structures, language features and vocabulary choices to convey ideas and concerns in the text.',
                'Very High': 'Examines critically relevant text structures, language features and vocabulary choices that convey complex and nuanced ideas.'
            }
        },
        {
            keySkills: 'Plan, construct and edit analytical writing that responds explicitly to set topics.',
            bands: {
                'Very Low': 'Recounts key moments in the narrative that have a connection with the topic.',
                'Low': 'Provides a general discussion of the text with some reference to the topic.',
                'Medium': 'Engages with the text in consideration of a topic.',
                'High': 'Explains the connections between the ideas and/or values of the text presented in response to the topic.',
                'Very High': 'Examines critically and clarifies the connections between the ideas and values of the text in response to a topic.'
            }
        },
        {
            keySkills: 'Plan, construct and edit analytical writing that uses key evidence from a text to support ideas and analysis.',
            bands: {
                'Very Low': 'Refers to key moments from the text.',
                'Low': 'Provides textual evidence in each paragraph.',
                'Medium': 'Embeds selected textual evidence that relates to an appropriate exploration of the topic.',
                'High': 'Incorporates relevant textual evidence to explain how the author has conveyed ideas in the text presented in response to the topic.',
                'Very High': 'Integrates relevant textual evidence with precision and control to examine critically the ways in which ideas are presented in the text in consideration of the topic.'
            }
        },
        {
            keySkills: 'Plan, construct and edit analytical writing that explores and refines the organisational structures of analytical writing.',
            bands: {
                'Very Low': 'Uses paraphrase to structure the response. Uses language that refers to the text.',
                'Low': 'Uses a generic paragraph structure to support a summary of the text. Uses generic language to describe the text.',
                'Medium': 'Develops cohesive paragraphs to discuss the text. Uses appropriate language to explore the text.',
                'High': 'Creates an exposition, with coherent and cohesive paragraphing. Uses precise and appropriate language and metalanguage to engage with the text.',
                'Very High': 'Composes a complex exposition with sequenced, coherent and cohesive paragraphs. Uses nuanced and appropriate language and accurate metalanguage to examine the text fluently and critically.'
            }
        }
    ];
    
    // Track individual row band selections (0-8 scale: 0=VL, 2=L, 4=M, 6=H, 8=VH, odd numbers are "on the line")
    let rowBandSelections = [4, 4, 4, 4, 4]; // Default to Medium for all rows
    
    // Criterion titles in order matching vcaaRubric rows
    const criterionTitles = [
        'Ideas & Context',
        'Language Analysis', 
        'Response to Topic',
        'Use of Evidence',
        'Structure & Expression'
    ];
    
    // Convert band name to numeric value (0-8 scale)
    function bandToValue(bandName) {
        const bandMap = {
            'Very Low': 0,
            'Low': 2,
            'Medium': 4,
            'High': 6,
            'Very High': 8
        };
        return bandMap[bandName] !== undefined ? bandMap[bandName] : 4; // Default to Medium
    }
    
    // Initialize rowBandSelections from criteriaBands
    function initializeRowBandSelectionsFromCriteria() {
        if (criteriaBands && Object.keys(criteriaBands).length > 0) {
            criterionTitles.forEach((title, index) => {
                if (criteriaBands[title]) {
                    rowBandSelections[index] = bandToValue(criteriaBands[title]);
                }
            });
        }
    }
    
    // Track if bands have been modified in current modal session
    let rubricBandsModified = false;
    let originalRowBandSelections = [];
    
    // Open rubric modal
    function openRubricModal() {
        const modal = document.getElementById('rubric-modal');
        const content = document.getElementById('rubric-modal-content');
        
        if (!modal || !content) return;
        
        const bands = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];
        const bandRanges = ['1–8', '9–16', '17–24', '25–32', '33–40'];
        
        // Initialize row selections from criteriaBands if available
        initializeRowBandSelectionsFromCriteria();
        
        // Fallback: if no criteriaBands, initialize based on current SAC grade
        if (!criteriaBands || Object.keys(criteriaBands).length === 0) {
            const avgValue = Math.round((currentSacGrade - 4) / 4.5);
            const clampedValue = Math.max(0, Math.min(8, avgValue));
            rowBandSelections = [clampedValue, clampedValue, clampedValue, clampedValue, clampedValue];
        }
        
        // Store original selections for cancel
        originalRowBandSelections = [...rowBandSelections];
        rubricBandsModified = false;
        
        let html = '<table class="vcaa-rubric-table">';
        
        // Header row with band names and dividers
        html += '<thead><tr>';
        html += '<th class="vcaa-th-skills">Key skills</th>';
        bands.forEach((band, i) => {
            html += `<th class="vcaa-th-band" data-band-index="${i}">`;
            html += `<div class="vcaa-band-name">${band}</div>`;
            html += `<div class="vcaa-band-range">${bandRanges[i]}</div>`;
            html += '</th>';
        });
        html += '</tr></thead>';
        
        // Body rows with clickable cells and borders
        html += '<tbody>';
        vcaaRubric.forEach((row, rowIndex) => {
            html += `<tr data-row="${rowIndex}">`;
            html += `<td class="vcaa-td-skills">${row.keySkills}</td>`;
            bands.forEach((band, bandIndex) => {
                const cellValue = bandIndex * 2; // 0, 2, 4, 6, 8
                const isSelected = rowBandSelections[rowIndex] === cellValue;
                const isLineSelected = rowBandSelections[rowIndex] === cellValue + 1 && bandIndex < 4;
                
                html += `<td class="vcaa-td-band ${isSelected ? 'vcaa-selected' : ''}" data-row="${rowIndex}" data-band-index="${bandIndex}" data-value="${cellValue}">`;
                html += `<div class="vcaa-cell-content">${row.bands[band]}</div>`;
                // Add border click zone (except for last column)
                if (bandIndex < 4) {
                    html += `<div class="vcaa-border-zone ${isLineSelected ? 'vcaa-line-selected' : ''}" data-row="${rowIndex}" data-value="${cellValue + 1}" title="Between ${band} and ${bands[bandIndex + 1]}"></div>`;
                }
                html += '</td>';
            });
            html += '</tr>';
        });
        html += '</tbody>';
        
        html += '</table>';
        
        // Bottom section: SAC grade input + Save/Cancel
        html += '<div class="rubric-footer">';
        html += '<div class="rubric-footer-left">';
        html += '<label class="rubric-grade-label">SAC Grade</label>';
        html += '<div class="rubric-grade-input-wrapper">';
        html += `<input type="number" id="rubric-sac-input" class="rubric-sac-input" value="${currentSacGrade}" min="1" max="40" placeholder="—">`;
        html += '<span class="rubric-grade-max">/40</span>';
        html += '</div>';
        html += `<span class="edexia-suggestion" id="rubric-edexia-suggestion">✨${edexiaSacGrade}</span>`;
        html += '</div>';
        html += '<div class="rubric-footer-right">';
        html += '<button id="rubric-cancel-btn" class="rubric-cancel-btn">Cancel</button>';
        html += '<div class="rubric-save-wrapper">';
        html += '<button id="rubric-save-btn" class="rubric-save-btn" disabled>Save <kbd>↵</kbd></button>';
        html += '<div class="rubric-save-tooltip">Enter SAC grade first</div>';
        html += '</div>';
        html += '</div>';
        html += '</div>';
        
        content.innerHTML = html;
        modal.classList.remove('hidden');
        
        // Setup click handlers for cells
        content.querySelectorAll('.vcaa-td-band').forEach(td => {
            td.addEventListener('click', (e) => {
                // Don't trigger if clicking on the border zone
                if (e.target.classList.contains('vcaa-border-zone')) return;
                
                const rowIndex = parseInt(td.getAttribute('data-row'));
                const value = parseInt(td.getAttribute('data-value'));
                selectRowBand(rowIndex, value);
            });
        });
        
        // Setup click handlers for border zones
        content.querySelectorAll('.vcaa-border-zone').forEach(zone => {
            zone.addEventListener('click', (e) => {
                e.stopPropagation();
                const rowIndex = parseInt(zone.getAttribute('data-row'));
                const value = parseInt(zone.getAttribute('data-value'));
                selectRowBand(rowIndex, value);
            });
        });
        
        // Setup SAC grade input
        const sacInput = document.getElementById('rubric-sac-input');
        if (sacInput) {
            sacInput.addEventListener('input', () => {
                updateRubricSaveButton();
            });
            
            // Allow Enter key to save
            sacInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    const saveBtn = document.getElementById('rubric-save-btn');
                    if (saveBtn && !saveBtn.disabled) {
                        saveRubricChanges();
                    }
                }
            });
        }
        
        // Setup Cancel button
        const cancelBtn = document.getElementById('rubric-cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => {
                // Restore original selections
                rowBandSelections = [...originalRowBandSelections];
                rubricBandsModified = false;
                closeRubricModal();
            });
        }
        
        // Setup Save button
        const saveBtn = document.getElementById('rubric-save-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                saveRubricChanges();
            });
        }
        
        // Update save button state
        updateRubricSaveButton();
    }
    
    // Update save button enabled state
    function updateRubricSaveButton() {
        const saveBtn = document.getElementById('rubric-save-btn');
        const sacInput = document.getElementById('rubric-sac-input');
        
        if (saveBtn && sacInput) {
            const hasValidGrade = sacInput.value !== '' && !isNaN(parseInt(sacInput.value));
            // Enable save if bands were modified AND user has entered a grade, OR if just changing grade without modifying bands
            saveBtn.disabled = rubricBandsModified && !hasValidGrade;
        }
    }
    
    // Save rubric changes
    function saveRubricChanges() {
        const sacInput = document.getElementById('rubric-sac-input');
        
        if (sacInput && sacInput.value !== '') {
            const newGrade = parseInt(sacInput.value);
            if (!isNaN(newGrade) && newGrade >= 1 && newGrade <= 40) {
                currentSacGrade = newGrade;
        
        // Update main page display
        const sacDisplay = document.getElementById('grade-sac-display');
        if (sacDisplay) {
            sacDisplay.textContent = currentSacGrade;
        }
        
        updateGradeComparison();
        saveGradeEdit('sac', currentSacGrade);
            }
        }
        
        // Save band selections
        const bandNames = ['Very Low', 'Very Low', 'Low', 'Low', 'Medium', 'Medium', 'High', 'High', 'Very High'];
        rowBandSelections.forEach((value, index) => {
            const bandName = bandNames[value] || 'Medium';
            saveRubricBandEdit(index, bandName);
        });
        
        rubricBandsModified = false;
        closeRubricModal();
    }
    
    // Close rubric modal
    function closeRubricModal() {
        const modal = document.getElementById('rubric-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    // Select a band for a specific row
    function selectRowBand(rowIndex, value) {
        rowBandSelections[rowIndex] = value;
        rubricBandsModified = true;
        
        const content = document.getElementById('rubric-modal-content');
        const row = content.querySelector(`tr[data-row="${rowIndex}"]`);
        
        if (row) {
            // Clear all selections in this row
            row.querySelectorAll('.vcaa-td-band').forEach(td => {
                td.classList.remove('vcaa-selected');
            });
            row.querySelectorAll('.vcaa-border-zone').forEach(zone => {
                zone.classList.remove('vcaa-line-selected');
            });
            
            // Add new selection
            if (value % 2 === 0) {
                // Cell selection (even values: 0, 2, 4, 6, 8)
                const bandIndex = value / 2;
                const cell = row.querySelector(`.vcaa-td-band[data-band-index="${bandIndex}"]`);
                if (cell) cell.classList.add('vcaa-selected');
            } else {
                // Border selection (odd values: 1, 3, 5, 7)
                const zone = row.querySelector(`.vcaa-border-zone[data-value="${value}"]`);
                if (zone) zone.classList.add('vcaa-line-selected');
            }
        }
        
        // Clear SAC grade input when bands change
        const sacInput = document.getElementById('rubric-sac-input');
        if (sacInput) {
            sacInput.value = '';
            sacInput.placeholder = '—';
        }
        
        // Update save button state
        updateRubricSaveButton();
    }
    
    // Get CSS class for band level
    function getBandClass(band) {
        switch(band) {
            case 'Very Low': return 'band-very-low';
            case 'Low': return 'band-low';
            case 'Medium': return 'band-medium';
            case 'High': return 'band-high';
            case 'Very High': return 'band-very-high';
            default: return '';
        }
    }
    
    // Setup grade adjustment button handlers
    function setupGradeButtons() {
        // Final grade buttons
        const finalUp = document.getElementById('grade-final-up');
        const finalDown = document.getElementById('grade-final-down');
        const finalDisplay = document.getElementById('grade-final-display');
        
        if (finalUp && finalDown && finalDisplay) {
            finalUp.onclick = () => {
                if (currentFinalGrade < 10) {
                    currentFinalGrade++;
                    finalDisplay.textContent = currentFinalGrade;
                    updateGradeComparison();
                    saveGradeEdit('final', currentFinalGrade);
                }
            };
            
            finalDown.onclick = () => {
                if (currentFinalGrade > 1) {
                    currentFinalGrade--;
                    finalDisplay.textContent = currentFinalGrade;
                    updateGradeComparison();
                    saveGradeEdit('final', currentFinalGrade);
                }
            };
            
            makeGradeEditable(finalDisplay, 10, (newGrade) => {
                currentFinalGrade = newGrade;
                finalDisplay.textContent = currentFinalGrade;
                updateGradeComparison();
                saveGradeEdit('final', currentFinalGrade);
            });
        }
        
        // SAC grade buttons
        const sacUp = document.getElementById('grade-sac-up');
        const sacDown = document.getElementById('grade-sac-down');
        const sacDisplay = document.getElementById('grade-sac-display');
        
        if (sacUp && sacDown && sacDisplay) {
            sacUp.onclick = () => {
                if (currentSacGrade < 40) {
                    currentSacGrade++;
                    sacDisplay.textContent = currentSacGrade;
                    updateGradeComparison();
                    saveGradeEdit('sac', currentSacGrade);
                }
            };
            
            sacDown.onclick = () => {
                if (currentSacGrade > 1) {
                    currentSacGrade--;
                    sacDisplay.textContent = currentSacGrade;
                    updateGradeComparison();
                    saveGradeEdit('sac', currentSacGrade);
                }
            };
            
            makeGradeEditable(sacDisplay, 40, (newGrade) => {
                currentSacGrade = newGrade;
                sacDisplay.textContent = currentSacGrade;
                updateGradeComparison();
                saveGradeEdit('sac', currentSacGrade);
            });
        }
    }
    
    // Save grade edit to state
    function saveGradeEdit(type, value) {
        if (!editState.grades[currentExample]) {
            editState.grades[currentExample] = {};
        }
        editState.grades[currentExample][type] = value;
        saveStateToStorage();
    }
    
    // Save rubric band edit to state (stores by criterion title for new format)
    function saveRubricBandEdit(criterionIndex, band) {
        if (!editState.rubricBands[currentExample]) {
            editState.rubricBands[currentExample] = {};
        }
        // Store by criterion title for new format
        const title = criterionTitles[criterionIndex];
        if (title) {
            editState.rubricBands[currentExample][title] = band;
        }
        // Also store by index for backwards compatibility
        editState.rubricBands[currentExample][criterionIndex] = band;
        saveStateToStorage();
    }
    
    // Save feedback text edit to state
    function saveFeedbackEdit(citeId, field, value) {
        if (!editState.feedbackEdits[currentExample]) {
            editState.feedbackEdits[currentExample] = {};
        }
        if (!editState.feedbackEdits[currentExample][citeId]) {
            editState.feedbackEdits[currentExample][citeId] = {};
        }
        editState.feedbackEdits[currentExample][citeId][field] = value;
        saveStateToStorage();
    }
    
    // Mark feedback as deleted
    function markFeedbackDeleted(citeId) {
        const citeIdStr = String(citeId);
        if (!editState.deletedFeedback.includes(citeIdStr)) {
            editState.deletedFeedback.push(citeIdStr);
            saveStateToStorage();
        }
    }
    
    // Add a new custom feedback chip - create inline draft in sidebar
    function addNewFeedbackChip(addButton, sectionIndex) {
        const chipsContainer = addButton.closest('.feedback-chips-container');
        if (!chipsContainer) return;
        
        // Remove any existing draft chips first
        const existingDraft = document.querySelector('.draft-chip');
        if (existingDraft) existingDraft.remove();
        
        // Create the draft chip element (same format as existing chips)
        const draftChip = document.createElement('div');
        draftChip.className = 'feedback-chip feedback-chip-amber draft-chip editing';
        draftChip.setAttribute('data-section', sectionIndex);
        
        // Create the chip content with 3 rows + close button top right
        draftChip.innerHTML = `
            <button class="draft-close-btn" title="Cancel (Esc)">×</button>
            <div class="draft-row-1">
                <input type="text" class="draft-chip-input" placeholder="Type feedback...">
            </div>
            <div class="draft-row-2">
                <button class="draft-type-btn selected" data-type="amber">✎ Improve</button>
                <button class="draft-type-btn" data-type="green">✓ Positive</button>
            </div>
            <div class="draft-row-3">
                <span class="draft-hint">Select text in essay to highlight</span>
                <button class="draft-save-btn" title="Save (Enter)">Save</button>
            </div>
        `;
        
        // Insert before the add button
        chipsContainer.insertBefore(draftChip, addButton);
        
        // Focus the input
        const input = draftChip.querySelector('.draft-chip-input');
        setTimeout(() => input.focus(), 50);
        
        // Set up event handlers - use global toolbarAnnotationType for highlight sync
        toolbarAnnotationType = 'amber';
        toolbarSectionIndex = parseInt(sectionIndex);
        pendingHighlights = []; // Reset pending highlights
        toolbarActive = true; // Enable toolbar mode so text selections get captured
        updateAnnotationCursor(toolbarAnnotationType); // Show highlighting cursor on essay
        
        // Type toggle buttons
        const typeButtons = draftChip.querySelectorAll('.draft-type-btn');
        typeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                typeButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                toolbarAnnotationType = btn.getAttribute('data-type');
                
                // Update chip color
                draftChip.classList.remove('feedback-chip-amber', 'feedback-chip-green');
                draftChip.classList.add(`feedback-chip-${toolbarAnnotationType}`);
                
                // Update cursor
                updateAnnotationCursor(toolbarAnnotationType);
            });
        });
        
        // Save function
        const saveDraft = () => {
            const text = input.value.trim();
            if (!text) {
                // Remove pending highlights from DOM
                pendingHighlights.forEach(h => {
                    if (h.element && h.element.parentNode) {
                        const parent = h.element.parentNode;
                        while (h.element.firstChild) {
                            parent.insertBefore(h.element.firstChild, h.element);
                        }
                        h.element.remove();
                    }
                });
                pendingHighlights = [];
                draftChip.remove();
                toolbarActive = false;
                removeAnnotationCursor();
                return;
            }
            
            const section = currentData.feedback[sectionIndex];
            if (!section || !section.points) {
                draftChip.remove();
                toolbarActive = false;
                removeAnnotationCursor();
                return;
            }
            
            // Generate new point ID
            const newPointIndex = section.points.length;
            const citeId = `${sectionIndex}-${newPointIndex}`;
            
            // Create the permanent chip (same format as existing ones)
            const chip = document.createElement('div');
            chip.className = `feedback-chip feedback-chip-${toolbarAnnotationType} user-added`;
            chip.setAttribute('data-cite', citeId);
            chip.setAttribute('data-type', toolbarAnnotationType);
            chip.setAttribute('data-section', sectionIndex);
            chip.setAttribute('data-custom', 'true');
            
                chip.innerHTML = `
                    <span class="feedback-chip-text">${text}</span>
                    <button class="feedback-chip-edit" title="Edit">✎</button>
                <button class="feedback-chip-delete" title="Delete">×</button>
            `;
            
            // Replace draft chip with permanent chip
            draftChip.replaceWith(chip);
            
            // Convert any pending highlights to permanent highlights for this chip
            pendingHighlights.forEach(h => {
                if (h.element) {
                    h.element.setAttribute('data-highlight', citeId);
                    h.element.classList.remove('toolbar-pending');
                }
            });
            
            // Add the point to the data
            section.points.push({
                text: text,
                cite: pendingHighlights.map(h => h.text),
                type: toolbarAnnotationType
            });
            
            // Reset pending highlights
            pendingHighlights = [];
            
            // Save to localStorage
            saveCustomFeedback(sectionIndex, citeId, text);
            
            // Set up click handler for the new chip
                chip.addEventListener('click', (e) => {
                    if (e.target.classList.contains('feedback-chip-delete') ||
                    e.target.classList.contains('feedback-chip-edit')) {
                        return;
                    }
                    e.stopPropagation();
                toggleHighlight(citeId, chip);
            });
            
            // Set up delete handler
            const deleteBtn = chip.querySelector('.feedback-chip-delete');
            if (deleteBtn) {
                deleteBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (confirm('Delete this feedback point?')) {
                chip.remove();
                        deleteCustomFeedback(sectionIndex, citeId);
                    }
                });
            }
            
            // Clean up
            toolbarActive = false;
            removeAnnotationCursor();
        };
        
        // Save button
        const saveBtn = draftChip.querySelector('.draft-save-btn');
        saveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            saveDraft();
        });
        
        // Close button (top right)
        const closeBtn = draftChip.querySelector('.draft-close-btn');
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Remove pending highlights from DOM
            pendingHighlights.forEach(h => {
                if (h.element && h.element.parentNode) {
                    const parent = h.element.parentNode;
                    while (h.element.firstChild) {
                        parent.insertBefore(h.element.firstChild, h.element);
                    }
                    h.element.remove();
                }
            });
            pendingHighlights = [];
            draftChip.remove();
            toolbarActive = false;
            removeAnnotationCursor();
        });
        
        // Input key handlers
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                saveDraft();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                // Remove pending highlights from DOM
                pendingHighlights.forEach(h => {
                    if (h.element && h.element.parentNode) {
                        const parent = h.element.parentNode;
                        while (h.element.firstChild) {
                            parent.insertBefore(h.element.firstChild, h.element);
                        }
                        h.element.remove();
                    }
                });
                pendingHighlights = [];
                draftChip.remove();
                toolbarActive = false;
                removeAnnotationCursor();
            }
        });
        
        // Prevent clicks from bubbling
        draftChip.addEventListener('click', (e) => {
            e.stopPropagation();
        });
        
        // Apply highlighter cursor to essay
        toolbarActive = true;
        updateAnnotationCursor(toolbarAnnotationType);
    }
    
    // Remove the annotation cursor from essay
    function removeAnnotationCursor() {
        const essayContent = document.getElementById('essay-content');
        if (essayContent) {
            essayContent.classList.remove('annotation-mode-amber', 'annotation-mode-green');
        }
    }
    
    
    // Save custom feedback to state
    function saveCustomFeedback(sectionIndex, customId, text) {
        if (!editState.customFeedback[currentExample]) {
            editState.customFeedback[currentExample] = {};
        }
        if (!editState.customFeedback[currentExample][sectionIndex]) {
            editState.customFeedback[currentExample][sectionIndex] = [];
        }
        
        // Check if this customId already exists (editing existing)
        const existing = editState.customFeedback[currentExample][sectionIndex].find(f => f.id === customId);
        if (existing) {
            existing.text = text;
        } else {
            editState.customFeedback[currentExample][sectionIndex].push({
                id: customId,
                text: text,
                type: 'amber',
                addedAt: Date.now()
            });
        }
        saveStateToStorage();
    }
    
    // Delete custom feedback from state
    function deleteCustomFeedback(sectionIndex, customId) {
        if (editState.customFeedback[currentExample] && editState.customFeedback[currentExample][sectionIndex]) {
            editState.customFeedback[currentExample][sectionIndex] = 
                editState.customFeedback[currentExample][sectionIndex].filter(f => f.id !== customId);
            saveStateToStorage();
        }
    }
    
    // Make a grade display element editable on click
    function makeGradeEditable(element, maxGrade, onUpdate) {
        element.style.cursor = 'pointer';
        element.title = 'Click to edit';
        
        element.addEventListener('click', () => {
            const currentValue = parseInt(element.textContent);
            const input = document.createElement('input');
            input.type = 'number';
            input.min = '1';
            input.max = maxGrade.toString();
            input.value = currentValue;
            input.className = 'grade-edit-input';
            
            // Replace the span with input
            const originalDisplay = element.style.display;
            element.style.display = 'none';
            element.parentNode.insertBefore(input, element.nextSibling);
            input.focus();
            input.select();
            
            const finishEditing = () => {
                let newValue = parseInt(input.value);
                if (isNaN(newValue) || newValue < 1) newValue = 1;
                if (newValue > maxGrade) newValue = maxGrade;
                
                input.remove();
                element.style.display = originalDisplay || '';
                onUpdate(newValue);
            };
            
            input.addEventListener('blur', finishEditing);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    finishEditing();
                }
                if (e.key === 'Escape') {
                    input.value = currentValue;
                    finishEditing();
                }
            });
        });
    }
    
    // Update grade comparison UI when grade changes
    function updateGradeComparison() {
        // Update Final grade comparison
        const finalDiff = Math.abs(currentFinalGrade - edexiaFinalGrade);
        const finalSuggestion = document.getElementById('edexia-final-suggestion');
        
        if (finalSuggestion) {
            finalSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
            if (finalDiff === 0) finalSuggestion.classList.add('diff-match');
            else if (finalDiff <= 2) finalSuggestion.classList.add('diff-close');
            else finalSuggestion.classList.add('diff-far');
        }
        
        // Update SAC grade comparison
        const sacDiff = Math.abs(currentSacGrade - edexiaSacGrade);
        const sacSuggestion = document.getElementById('edexia-sac-suggestion');
        
        if (sacSuggestion) {
            sacSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
            if (sacDiff === 0) sacSuggestion.classList.add('diff-match');
            else if (sacDiff <= 5) sacSuggestion.classList.add('diff-close');
            else sacSuggestion.classList.add('diff-far');
        }
    }
    
    // Process <cite> tags into citation circles
    function processCiteTags(content) {
        if (!/<cite/.test(content) && !/<span class="text-/.test(content)) {
            return content;
        }
        
        // Replace cite tags with citation circles
        let processedContent = content.replace(/<cite data-cite="(\d+)" data-type="(green|amber)">(.*?)<\/cite>/g, 
                (match, citeId, type, text) => {
                    const color = type === 'green' ? 'bg-emerald-500' : 'bg-amber-500';
                    if (text === '') {
                    return `<span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span>`;
                    } else {
                        const textColor = type === 'green' ? 'citation-text-green' : 'citation-text-amber';
                    return `<span class="citation-wrapper ${textColor}">${text} <span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span></span>`;
                }
            }
        );
        
        return processedContent;
    }
    
    // Setup citation click handlers
    function setupCitationHandlers() {
        const citations = document.querySelectorAll('.citation-circle');
        const highlights = document.querySelectorAll('.essay-highlight');
        const feedbackChips = document.querySelectorAll('.feedback-chip');
        
        citations.forEach(citation => {
            citation.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const citeId = citation.getAttribute('data-cite');
                toggleHighlight(citeId);
            });
        });
        
        highlights.forEach(highlight => {
            highlight.addEventListener('click', (e) => {
                // If we're in toolbar mode or selection mode, don't trigger - allow text selection
                if (toolbarActive || selectionModeChip) {
                    return;
                }
                e.stopPropagation();
                e.preventDefault();
                const highlightId = highlight.getAttribute('data-highlight');
                toggleHighlight(highlightId);
            });
        });
        
        // Handle feedback chip clicks
        feedbackChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                // Don't trigger if toolbar is active, or clicking delete/edit button, or if in edit mode
                if (toolbarActive ||
                    e.target.classList.contains('feedback-chip-delete') ||
                    e.target.classList.contains('feedback-chip-edit') ||
                    e.target.classList.contains('feedback-chip-input') ||
                    chip.classList.contains('editing')) {
                    return;
                }
                e.stopPropagation();
                e.preventDefault();
                const citeId = chip.getAttribute('data-cite');
                toggleHighlight(citeId, chip);
            });
        });
        
        // Handle edit button clicks
        const editButtons = document.querySelectorAll('.feedback-chip-edit');
        editButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const chip = btn.closest('.feedback-chip');
                if (chip && !chip.classList.contains('editing')) {
                    enterEditMode(chip);
                }
            });
        });
        
        // Handle delete button clicks
        const deleteButtons = document.querySelectorAll('.feedback-chip-delete');
        deleteButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const chip = btn.closest('.feedback-chip');
                if (chip) {
                    const citeId = chip.getAttribute('data-cite');
                    const sectionIndex = chip.getAttribute('data-section');
                    const isCustom = chip.getAttribute('data-custom') === 'true';
                    
                    // Remove associated highlights and bubbles from the essay
                    if (citeId) {
                        const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${citeId}"]`);
                        highlights.forEach(highlight => {
                            // Remove any bubble first
                            const bubble = highlight.querySelector('.highlight-bubble');
                            if (bubble) bubble.remove();
                            
                            // Unwrap the highlight (keep the text, remove the span)
                            const parent = highlight.parentNode;
                            while (highlight.firstChild) {
                                parent.insertBefore(highlight.firstChild, highlight);
                            }
                            parent.removeChild(highlight);
                            parent.normalize();
                        });
                        
                        // Also remove any floating bubbles with this citeId
                        document.querySelectorAll(`.highlight-bubble[data-cite-id="${citeId}"]`).forEach(b => b.remove());
                    }
                    
                    chip.style.opacity = '0';
                    chip.style.transform = 'translateX(-10px)';
                    setTimeout(() => {
                        chip.remove();
                    }, 200);
                    
                    // Handle deletion based on type
                    if (isCustom && citeId && sectionIndex) {
                        deleteCustomFeedback(sectionIndex, citeId);
                    } else if (citeId) {
                        markFeedbackDeleted(citeId);
                    }
                }
            });
        });
        
        // Handle add feedback button clicks
        const addButtons = document.querySelectorAll('.feedback-add-btn');
        addButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                e.preventDefault();
                const sectionIndex = btn.getAttribute('data-section');
                addNewFeedbackChip(btn, sectionIndex);
            });
        });
        
        // Handle click on content wrapper to enter edit mode (for Next Steps and similar sections)
        const contentWrappers = document.querySelectorAll('.feedback-content-wrapper');
        contentWrappers.forEach(wrapper => {
            wrapper.addEventListener('click', (e) => {
                e.stopPropagation();
                if (!wrapper.classList.contains('editing')) {
                    enterContentEditMode(wrapper, e);
                }
            });
        });
        
        // Only add document-level listeners once
        if (!globalListenersAdded) {
            globalListenersAdded = true;
        
            document.addEventListener('click', (e) => {
                // When toolbar is active, only close if clicking completely outside of allowed areas
                if (toolbarActive) {
                    const clickedDraftChip = e.target.closest('.draft-chip');
                    const clickedToolbar = e.target.closest('#annotation-toolbar');
                    const clickedEssay = e.target.closest('#essay-content') || e.target.closest('#essay-column') || e.target.closest('#essay-scroll-area');
                    const clickedAddBtn = e.target.closest('.feedback-add-btn');
                    
                    // Only close toolbar if clicking completely outside
                    if (!clickedDraftChip && !clickedToolbar && !clickedEssay && !clickedAddBtn) {
                        hideAnnotationToolbar(true);
                    }
                    return; // Don't do anything else when toolbar is active
                }
                const activeChip = document.querySelector('.feedback-chip.active');
                if (activeChip && e.target.closest('#essay-content')) {
                    return; // Don't deactivate - user might be selecting text to add annotation
                }
                // Close selection popover when clicking outside
                if (!e.target.closest('#selection-popover') && !e.target.closest('#essay-content')) {
                    hideSelectionPopover();
                }
                if (!e.target.closest('.citation-circle') && 
                    !e.target.closest('.essay-highlight') &&
                    !e.target.closest('.feedback-chip') &&
                    !e.target.closest('.highlight-bubble')) {
                    deactivateHighlight();
                }
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    // Close toolbar first if open
                    if (toolbarActive) {
                        hideAnnotationToolbar();
                        return;
                    }
                    hideSelectionPopover();
                    deactivateHighlight();
                }
                // Handle Enter for annotation toolbar (no modifier needed)
                if (e.key === 'Enter' && !e.target.closest('input, textarea, [contenteditable]')) {
                    if (toolbarActive && pendingHighlights.length > 0) {
                        e.preventDefault();
                        saveAnnotationToolbar();
                        return;
                    }
                }
                // Handle Cmd+Enter (Mac) or Ctrl+Enter (Windows) for selection popover
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                    const popover = document.getElementById('selection-popover');
                    if (popover && !popover.classList.contains('hidden')) {
                        e.preventDefault();
                        confirmSelectionPopover();
                    }
                }
            });
            
            // Setup selection popover handlers
            setupSelectionPopover();
            
            // Citation mode: detect text selection in essay when a chip is active
            // Using document-level listener for robustness
            document.addEventListener('mouseup', (e) => {
                // Don't process if clicking inside popover or toolbar
                if (e.target.closest('#selection-popover') || e.target.closest('#annotation-toolbar')) {
                    return;
                }
                
                const selection = window.getSelection();
                if (!selection || selection.rangeCount === 0) {
                    return;
                }
                
                const selectedText = selection.toString().trim();
                
                // Need at least 2 characters of selection
                if (!selectedText || selectedText.length < 2) {
                    return;
                }
                
                // Make sure the selection is within the essay
                const essayContentEl = document.getElementById('essay-content');
                if (!essayContentEl) {
                    return;
                }
                
                const range = selection.getRangeAt(0);
                const container = range.commonAncestorContainer;
                // Handle both text nodes and element nodes
                const containerElement = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
                if (!essayContentEl.contains(containerElement)) {
                    return;
                }
                
                // Don't allow any highlighting before feedback is revealed
                if (!feedbackRevealed) {
                    return;
                }
                
                // Check if toolbar mode is active (sidebar-first workflow)
                if (toolbarActive) {
                    addToolbarHighlight(range.cloneRange(), selectedText);
                    return;
                }
                
                // Check if we have an active chip (existing citation mode)
                const activeChip = document.querySelector('.feedback-chip.active');
                if (activeChip) {
                    // Directly add highlight with editable bubble
                    const citeId = activeChip.getAttribute('data-cite');
                    const citeType = activeChip.getAttribute('data-type') || 'amber';
                    addCitationHighlightWithBubble(range, citeId, citeType, selectedText);
                    selection.removeAllRanges();
                } else {
                    // New behavior: show selection popover
                    showSelectionPopover(range, selectedText);
                }
            });
            
            // Setup annotation toolbar
            setupAnnotationToolbar();
        }
    }
    
    // Selection popover state
    let pendingSelectionRange = null;
    let pendingSelectionText = null;
    let selectedCriterionIndex = null;
    let selectedAnnotationType = 'amber';
    let selectionPopoverOpen = false; // Prevent duplicate shows
    let pendingSelectionHighlight = null; // Temporary highlight element to show selection
    let selectionPopoverSetup = false; // Prevent duplicate setup
    let addingToExistingChip = null; // Track if we're adding to an existing chip { citeId, type }
    
    // Setup selection popover event handlers
    function setupSelectionPopover() {
        // Only setup once
        if (selectionPopoverSetup) return;
        selectionPopoverSetup = true;
        
        const popover = document.getElementById('selection-popover');
        if (!popover) return;
        
        // Close button
        const closeBtn = document.getElementById('selection-popover-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', hideSelectionPopover);
        }
        
        // Add button
        const addBtn = document.getElementById('selection-popover-add');
        if (addBtn) {
            addBtn.addEventListener('click', confirmSelectionPopover);
        }
        
        // Type buttons
        const typeButtons = popover.querySelectorAll('.type-btn');
        typeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                typeButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedAnnotationType = btn.getAttribute('data-type');
            });
        });
    }
    
    // Show the selection popover near the selected text
    function showSelectionPopover(range, selectedText) {
        // Only show if feedback is revealed
        if (!feedbackRevealed) return;
        
        // Prevent duplicate shows
        if (selectionPopoverOpen) return;
        
        const popover = document.getElementById('selection-popover');
        if (!popover) return;
        
        // Store the selection for later
        pendingSelectionRange = range.cloneRange();
        pendingSelectionText = selectedText;
        
        // Create a temporary preview highlight so user can see what's selected
        try {
            // Remove any existing preview highlight first
            removePendingSelectionHighlight();
            
            const previewSpan = document.createElement('span');
            previewSpan.className = 'essay-highlight selection-preview';
            
            try {
                range.surroundContents(previewSpan);
            } catch (e) {
                // If surroundContents fails (selection spans elements), use extractContents
                const contents = range.extractContents();
                previewSpan.appendChild(contents);
                range.insertNode(previewSpan);
            }
            
            pendingSelectionHighlight = previewSpan;
            
            // Clear the browser selection since we now have a visual highlight
            window.getSelection().removeAllRanges();
        } catch (err) {
            console.error('Error creating preview highlight:', err);
        }
        
        // Populate criterion buttons based on current feedback sections
        populateCriterionButtons();
        
        // Reset type selection to "Needs work" (amber)
        selectedAnnotationType = 'amber';
        const typeButtons = popover.querySelectorAll('.type-btn');
        typeButtons.forEach(btn => {
            btn.classList.toggle('selected', btn.getAttribute('data-type') === 'amber');
        });
        
        // Position the popover near the selection/preview highlight
        let lastRect;
        if (pendingSelectionHighlight) {
            lastRect = pendingSelectionHighlight.getBoundingClientRect();
        } else {
            const rects = range.getClientRects();
            if (rects.length === 0) return;
            lastRect = rects[rects.length - 1];
        }
        
        // Show popover to measure it
        popover.classList.remove('hidden');
        selectionPopoverOpen = true;
        const popoverRect = popover.getBoundingClientRect();
        
        // Position below the selection, centered horizontally
        let left = lastRect.left + (lastRect.width / 2) - (popoverRect.width / 2);
        let top = lastRect.bottom + 10;
        
        // Keep within viewport
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        if (left < 10) left = 10;
        if (left + popoverRect.width > viewportWidth - 10) {
            left = viewportWidth - popoverRect.width - 10;
        }
        
        if (top + popoverRect.height > viewportHeight - 10) {
            // Position above the selection instead
            top = lastRect.top - popoverRect.height - 10;
        }
        
        popover.style.left = `${left}px`;
        popover.style.top = `${top}px`;
        
        // Update add button state
        updateAddButtonState();
        
        // Focus the comment textarea
        const commentInput = document.getElementById('annotation-comment');
        if (commentInput) {
            setTimeout(() => commentInput.focus(), 50);
        }
    }
    
    // Show selection popover for adding to an existing chip
    function showSelectionPopoverForExisting(range, selectedText, citeId, citeType) {
        // Only show if feedback is revealed
        if (!feedbackRevealed) return;
        
        // Prevent duplicate shows
        if (selectionPopoverOpen) return;
        
        const popover = document.getElementById('selection-popover');
        if (!popover) return;
        
        // Store the selection and chip info
        pendingSelectionRange = range.cloneRange();
        pendingSelectionText = selectedText;
        addingToExistingChip = { citeId, type: citeType };
        
        // Create a temporary preview highlight so user can see what's selected
        try {
            removePendingSelectionHighlight();
            
            const previewSpan = document.createElement('span');
            previewSpan.className = 'essay-highlight selection-preview';
            
            try {
                range.surroundContents(previewSpan);
            } catch (e) {
                const contents = range.extractContents();
                previewSpan.appendChild(contents);
                range.insertNode(previewSpan);
            }
            
            pendingSelectionHighlight = previewSpan;
            window.getSelection().removeAllRanges();
        } catch (err) {
            console.error('Error creating preview highlight:', err);
        }
        
        // Update title
        const title = popover.querySelector('.selection-popover-title');
        if (title) {
            title.textContent = 'Link highlight';
        }
        
        // Hide criterion section (not needed when adding to existing)
        const criterionSection = document.getElementById('criterion-section');
        if (criterionSection) {
            criterionSection.style.display = 'none';
        }
        
        // Hide type section (always use the existing chip's type)
        const typeSection = document.getElementById('type-section');
        if (typeSection) {
            typeSection.style.display = 'none';
        }
        
        // Lock type to match the chip's type
        selectedAnnotationType = citeType;
        
        // Position the popover near the selection/preview highlight
        let lastRect;
        if (pendingSelectionHighlight) {
            lastRect = pendingSelectionHighlight.getBoundingClientRect();
        } else {
            const rects = range.getClientRects();
            if (rects.length === 0) return;
            lastRect = rects[rects.length - 1];
        }
        
        popover.classList.remove('hidden');
        selectionPopoverOpen = true;
        const popoverRect = popover.getBoundingClientRect();
        
        let left = lastRect.left + (lastRect.width / 2) - (popoverRect.width / 2);
        let top = lastRect.bottom + 10;
        
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        if (left < 10) left = 10;
        if (left + popoverRect.width > viewportWidth - 10) {
            left = viewportWidth - popoverRect.width - 10;
        }
        
        if (top + popoverRect.height > viewportHeight - 10) {
            top = lastRect.top - popoverRect.height - 10;
        }
        
        popover.style.left = `${left}px`;
        popover.style.top = `${top}px`;
        
        // Enable add button (no criterion needed)
        const addBtn = document.getElementById('selection-popover-add');
        if (addBtn) {
            addBtn.disabled = false;
            addBtn.title = '';
        }
        
        // Focus the comment textarea
        const commentInput = document.getElementById('annotation-comment');
        if (commentInput) {
            setTimeout(() => commentInput.focus(), 50);
        }
    }
    
    // Remove the pending selection highlight and restore original text
    function removePendingSelectionHighlight() {
        if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
            const parent = pendingSelectionHighlight.parentNode;
            
            // Move all children out of the highlight span
            while (pendingSelectionHighlight.firstChild) {
                parent.insertBefore(pendingSelectionHighlight.firstChild, pendingSelectionHighlight);
            }
            
            // Remove the empty span
            parent.removeChild(pendingSelectionHighlight);
            
            // Normalize to merge adjacent text nodes
            parent.normalize();
        }
        pendingSelectionHighlight = null;
    }
    
    // Hide the selection popover
    function hideSelectionPopover() {
        const popover = document.getElementById('selection-popover');
        if (popover) {
            popover.classList.add('hidden');
            // Clear the comment textarea
            const commentInput = document.getElementById('annotation-comment');
            if (commentInput) {
                commentInput.value = '';
            }
            // Reset title
            const title = popover.querySelector('.selection-popover-title');
            if (title) {
                title.textContent = 'Add annotation';
            }
            // Show criterion section
            const criterionSection = document.getElementById('criterion-section');
            if (criterionSection) {
                criterionSection.style.display = '';
            }
            // Show type section
            const typeSection = document.getElementById('type-section');
            if (typeSection) {
                typeSection.style.display = '';
            }
        }
        
        // Remove the preview highlight
        removePendingSelectionHighlight();
        
        selectionPopoverOpen = false;
        pendingSelectionRange = null;
        pendingSelectionText = null;
        selectedCriterionIndex = null;
        addingToExistingChip = null;
    }
    
    // Populate criterion buttons from current feedback data
    function populateCriterionButtons() {
        const container = document.getElementById('criterion-buttons');
        if (!container || !currentData || !currentData.feedback) return;
        
        container.innerHTML = '';
        selectedCriterionIndex = null;
        
        currentData.feedback.forEach((section, index) => {
            // Only show sections that have points (not content-only sections like "Next Steps")
            if (!section.points) return;
            
            const btn = document.createElement('button');
            btn.className = 'criterion-btn';
            btn.textContent = section.title || `Section ${index + 1}`;
            btn.setAttribute('data-section', index);
            
            btn.addEventListener('click', () => {
                // Deselect all
                container.querySelectorAll('.criterion-btn').forEach(b => b.classList.remove('selected'));
                // Select this one
                btn.classList.add('selected');
                selectedCriterionIndex = index;
                updateAddButtonState();
            });
            
            container.appendChild(btn);
        });
    }
    
    // Update the Add button enabled state
    function updateAddButtonState() {
        const addBtn = document.getElementById('selection-popover-add');
        if (addBtn) {
            // If adding to existing chip, always enable; otherwise need criterion selected
            const needsCriteria = !addingToExistingChip && selectedCriterionIndex === null;
            addBtn.disabled = needsCriteria;
            addBtn.title = needsCriteria ? 'Select a criteria first' : '';
        }
    }
    
    // Confirm and add the annotation from selection popover
    function confirmSelectionPopover() {
        // Prevent duplicate calls
        if (!selectionPopoverOpen) {
            return;
        }
        
        // Get the comment from textarea
        const commentInput = document.getElementById('annotation-comment');
        const comment = commentInput ? commentInput.value.trim() : '';
        
        // Mode 1: Adding to an existing chip
        if (addingToExistingChip) {
            const { citeId, type } = addingToExistingChip;
            
            // Remove the preview highlight first
            if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
                const parent = pendingSelectionHighlight.parentNode;
                while (pendingSelectionHighlight.firstChild) {
                    parent.insertBefore(pendingSelectionHighlight.firstChild, pendingSelectionHighlight);
                }
                parent.removeChild(pendingSelectionHighlight);
                parent.normalize();
                pendingSelectionHighlight = null;
            }
            
            // Recreate the range and add the highlight using addCitationHighlight
            if (pendingSelectionRange) {
                // Re-find the text in the essay since we removed the preview span
                const essayContent = document.getElementById('essay-content');
                if (essayContent && pendingSelectionText) {
                    // Find the text and create a new range
                    const walker = document.createTreeWalker(essayContent, NodeFilter.SHOW_TEXT, null, false);
                    let node;
                    let found = false;
                    while ((node = walker.nextNode()) && !found) {
                        const idx = node.textContent.indexOf(pendingSelectionText);
                        if (idx !== -1) {
                            const newRange = document.createRange();
                            newRange.setStart(node, idx);
                            newRange.setEnd(node, idx + pendingSelectionText.length);
                            addCitationHighlight(newRange, citeId, selectedAnnotationType, comment);
                            found = true;
                        }
                    }
                }
            }
            
            // Track the citation
            if (pendingSelectionText) {
                saveCitationAdd(citeId, pendingSelectionText, selectedAnnotationType, comment);
            }
            
            hideSelectionPopover();
            
            // Re-activate the highlight
            setTimeout(() => {
                toggleHighlight(citeId);
            }, 100);
            return;
        }
        
        // Mode 2: Creating new annotation (original behavior)
        if (selectedCriterionIndex === null) {
            return;
        }
        
        // Find the section and create a new point
        const section = currentData.feedback[selectedCriterionIndex];
        if (!section || !section.points) {
            hideSelectionPopover();
            return;
        }
        
        // Generate a new point ID
        const newPointIndex = section.points.length;
        const citeId = `${selectedCriterionIndex}-${newPointIndex}`;
        
        // Create display text: use comment if provided, otherwise generate from selected text
        const displayText = comment || (pendingSelectionText ? `"${pendingSelectionText.substring(0, 40)}${pendingSelectionText.length > 40 ? '...' : ''}"` : 'New feedback');
        
        // Create the new point with the highlight
        const newPoint = {
            text: displayText,
            type: selectedAnnotationType,
            highlights: pendingSelectionText ? [{
                text: pendingSelectionText,
                type: selectedAnnotationType,
                comment: comment
            }] : []
        };
        
        // NOTE: Don't add to section.points - we track in editState.customFeedback instead
        // renderFeedback renders from both sources, so adding to both causes duplicates
        
        // Convert the preview highlight to a permanent one (just color, no annotation bubble)
        if (pendingSelectionHighlight && pendingSelectionHighlight.parentNode) {
            pendingSelectionHighlight.className = 'essay-highlight user-added';
            pendingSelectionHighlight.classList.remove('selection-preview');
            pendingSelectionHighlight.setAttribute('data-highlight', citeId);
            pendingSelectionHighlight.setAttribute('data-type', selectedAnnotationType);
            
            // NOTE: Don't add data-comment-encoded - we don't want annotation bubbles
            // The comment is stored in the chip text in the sidebar
            
            // Add click handler
            const highlightSpan = pendingSelectionHighlight;
            highlightSpan.addEventListener('click', (e) => {
                if (selectionModeChip) return;
                e.stopPropagation();
                e.preventDefault();
                toggleHighlight(citeId);
            });
            
            // Flash animation
            highlightSpan.classList.add('citation-added');
            setTimeout(() => {
                highlightSpan.classList.remove('citation-added');
                applyPreviewHighlights();
            }, 600);
            
            // Clear the reference so hideSelectionPopover doesn't remove it
            pendingSelectionHighlight = null;
        }
        
        // Track in edit state for export
        if (!editState.customFeedback[currentExample]) {
            editState.customFeedback[currentExample] = {};
        }
        if (!editState.customFeedback[currentExample][selectedCriterionIndex]) {
            editState.customFeedback[currentExample][selectedCriterionIndex] = [];
        }
        editState.customFeedback[currentExample][selectedCriterionIndex].push({
            id: citeId,
            text: newPoint.text,
            type: selectedAnnotationType
        });
        
        // Track the citation
        if (pendingSelectionText) {
            saveCitationAdd(citeId, pendingSelectionText, selectedAnnotationType, comment);
        }
        
        // Re-render feedback to show the new chip
        renderFeedback(currentData.feedback, currentData.justification);
        setupCitationHandlers();
        setupGradeButtons();
        
        // Hide popover (won't remove highlight since we cleared pendingSelectionHighlight)
        hideSelectionPopover();
        
        // Activate the new highlight
        setTimeout(() => {
            toggleHighlight(citeId);
        }, 100);
    }
    
    // ===== ANNOTATION TOOLBAR (Sidebar-first mode) =====
    let toolbarActive = false;
    let toolbarSectionIndex = null;
    let toolbarAnnotationType = 'amber';
    let pendingHighlights = []; // Array of { text, type, comment, element }
    let toolbarButtonRef = null; // Reference to the button that opened toolbar
    
    let draftChipElement = null;
    
    // Show the annotation toolbar for a section
    function showAnnotationToolbar(sectionIndex, buttonElement) {
        const toolbar = document.getElementById('annotation-toolbar');
        if (!toolbar) return;
        
        toolbarActive = true;
        toolbarSectionIndex = sectionIndex;
        toolbarAnnotationType = 'amber';
        pendingHighlights = [];
        toolbarButtonRef = buttonElement;
        
        // Reset type buttons
        const typeButtons = toolbar.querySelectorAll('.annotation-type-btn');
        typeButtons.forEach(btn => {
            btn.classList.toggle('selected', btn.getAttribute('data-type') === 'amber');
        });
        
        // Clear and focus text input
        const textInput = document.getElementById('annotation-text-input');
        if (textInput) {
            textInput.value = '';
        }
        
        // Create draft chip preview
        createDraftChip(sectionIndex, buttonElement);
        
        // Show toolbar first to measure it
        toolbar.classList.remove('hidden');
        
        // Position near the button
        if (buttonElement) {
            const btnRect = buttonElement.getBoundingClientRect();
            const toolbarRect = toolbar.getBoundingClientRect();
            
            // Position above the button, aligned to its right edge
            let left = btnRect.right - toolbarRect.width;
            let top = btnRect.top - toolbarRect.height - 8;
            
            // Keep within viewport
            if (left < 10) left = 10;
            if (top < 10) {
                // Position below button instead
                top = btnRect.bottom + 8;
            }
            
            toolbar.style.left = `${left}px`;
            toolbar.style.top = `${top}px`;
        }
        
        // Update done button state
        updateToolbarDoneButton();
        
        // Hide selection popover if open
        hideSelectionPopover();
        
        // Apply highlighter cursor to essay
        updateAnnotationCursor();
        
        // Focus text input after a short delay
        if (textInput) {
            setTimeout(() => textInput.focus(), 50);
        }
    }
    
    // Update the highlighter cursor based on selected type
    function updateAnnotationCursor() {
        const essayContent = document.getElementById('essay-content');
        if (!essayContent) return;
        
        // Remove both cursor classes
        essayContent.classList.remove('annotation-mode-amber', 'annotation-mode-green');
        
        // Add the appropriate cursor class if toolbar is active
        if (toolbarActive) {
            essayContent.classList.add(`annotation-mode-${toolbarAnnotationType}`);
        }
    }
    
    // Create a draft chip that shows in the sidebar while editing
    function createDraftChip(sectionIndex, addButton) {
        // Remove any existing draft chip
        removeDraftChip();
        
        // Find the section's chip container
        const section = currentData.feedback[sectionIndex];
        if (!section) return;
        
        // Find the add button's parent container (chips container)
        const chipsContainer = addButton?.closest('.feedback-chips-container');
        if (!chipsContainer) return;
        
        // Create draft chip
        draftChipElement = document.createElement('div');
        draftChipElement.className = 'feedback-chip feedback-chip-amber draft-chip';
        draftChipElement.innerHTML = '<span class="draft-chip-text">New feedback...</span>';
        
        // Insert before the add button
        chipsContainer.insertBefore(draftChipElement, addButton);
    }
    
    // Update the draft chip text as user types
    function updateDraftChip(text, type) {
        if (!draftChipElement) return;
        
        const textSpan = draftChipElement.querySelector('.draft-chip-text');
        if (textSpan) {
            textSpan.textContent = text || 'New feedback...';
        }
        
        // Update type styling
        draftChipElement.classList.remove('feedback-chip-amber', 'feedback-chip-green');
        draftChipElement.classList.add(type === 'green' ? 'feedback-chip-green' : 'feedback-chip-amber');
    }
    
    // Remove draft chip
    function removeDraftChip() {
        if (draftChipElement && draftChipElement.parentNode) {
            draftChipElement.remove();
        }
        draftChipElement = null;
    }
    
    // Hide the annotation toolbar
    function hideAnnotationToolbar(removeHighlights = true) {
        const toolbar = document.getElementById('annotation-toolbar');
        if (toolbar) {
            toolbar.classList.add('hidden');
        }
        
        // Remove draft chip
        removeDraftChip();
        
        // Remove highlighter cursor
        const essayContent = document.getElementById('essay-content');
        if (essayContent) {
            essayContent.classList.remove('annotation-mode-amber', 'annotation-mode-green');
        }
        
        // Remove any temporary highlights if cancelling
        if (removeHighlights) {
            pendingHighlights.forEach(h => {
                if (h.element && h.element.parentNode) {
                    // Unwrap the highlight
                    const parent = h.element.parentNode;
                    while (h.element.firstChild) {
                        parent.insertBefore(h.element.firstChild, h.element);
                    }
                    h.element.remove();
                }
            });
        }
        
        toolbarActive = false;
        toolbarSectionIndex = null;
        toolbarButtonRef = null;
        pendingHighlights = [];
    }
    
    // Setup annotation toolbar event handlers
    function setupAnnotationToolbar() {
        const toolbar = document.getElementById('annotation-toolbar');
        if (!toolbar) return;
        
        // Text input - Enter to save, Escape to cancel, update draft on input
        const textInput = document.getElementById('annotation-text-input');
        if (textInput) {
            textInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    saveAnnotationToolbar();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    hideAnnotationToolbar(true);
                }
            });
            
            // Update draft chip as user types
            textInput.addEventListener('input', () => {
                updateDraftChip(textInput.value, toolbarAnnotationType);
            });
        }
        
        // Type toggle buttons
        const typeButtons = toolbar.querySelectorAll('.annotation-type-btn');
        typeButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                typeButtons.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                toolbarAnnotationType = btn.getAttribute('data-type');
                // Update draft chip type
                const textInput = document.getElementById('annotation-text-input');
                updateDraftChip(textInput?.value || '', toolbarAnnotationType);
                // Update cursor to match selected type
                updateAnnotationCursor();
            });
        });
        
        // Cancel button
        const cancelBtn = document.getElementById('annotation-cancel-btn');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                hideAnnotationToolbar(true);
            });
        }
        
        // Done button
        const doneBtn = document.getElementById('annotation-done-btn');
        if (doneBtn) {
            doneBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                saveAnnotationToolbar();
            });
        }
        
        // Prevent clicks on toolbar from closing it
        toolbar.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    // Update the Done button enabled state
    function updateToolbarDoneButton() {
        const doneBtn = document.getElementById('annotation-done-btn');
        if (doneBtn) {
            doneBtn.disabled = pendingHighlights.length === 0;
        }
    }
    
    // Add a highlight in toolbar mode
    function addToolbarHighlight(range, text) {
        try {
            // Create temporary highlight span
            const highlightSpan = document.createElement('span');
            highlightSpan.className = `essay-highlight user-added preview toolbar-pending`;
            highlightSpan.setAttribute('data-type', toolbarAnnotationType);
            
            try {
                range.surroundContents(highlightSpan);
            } catch (e) {
                const contents = range.extractContents();
                highlightSpan.appendChild(contents);
                range.insertNode(highlightSpan);
            }
            
            // Flash animation
            highlightSpan.classList.add('citation-added');
            setTimeout(() => highlightSpan.classList.remove('citation-added'), 600);
            
            // Add to pending list
            pendingHighlights.push({
                text: text,
                type: toolbarAnnotationType,
                comment: '',
                element: highlightSpan
            });
            
            updateToolbarDoneButton();
            
            // Clear selection
            window.getSelection().removeAllRanges();
        } catch (error) {
            console.error('Error adding toolbar highlight:', error);
        }
    }
    
    // Save all pending highlights as one feedback point
    function saveAnnotationToolbar() {
        // Get text from input
        const textInput = document.getElementById('annotation-text-input');
        const feedbackText = textInput ? textInput.value.trim() : '';
        
        // Need either text or highlights
        if (!feedbackText && pendingHighlights.length === 0) return;
        
        const section = currentData.feedback[toolbarSectionIndex];
        if (!section || !section.points) {
            hideAnnotationToolbar(true);
            return;
        }
        
        // Use input text, or generate from first highlight if no text
        let displayTitle = feedbackText;
        if (!displayTitle && pendingHighlights.length > 0) {
            const firstHighlight = pendingHighlights[0];
            displayTitle = `"${firstHighlight.text.substring(0, 40)}${firstHighlight.text.length > 40 ? '...' : ''}"`;
        }
        
        // Generate new point ID
        const newPointIndex = section.points.length;
        const citeId = `${toolbarSectionIndex}-${newPointIndex}`;
        
        // Create the new point with all highlights
        const newPoint = {
            text: displayTitle,
            type: toolbarAnnotationType,
            highlights: pendingHighlights.map(h => ({
                text: h.text,
                type: h.type,
                comment: ''
            }))
        };
        
        // Add to data
        section.points.push(newPoint);
        
        // Update highlight elements with final citeId and add click handlers
        pendingHighlights.forEach(h => {
            if (h.element) {
                h.element.classList.remove('toolbar-pending');
                h.element.setAttribute('data-highlight', citeId);
                
                // Add click handler
                h.element.addEventListener('click', (e) => {
                    if (selectionModeChip || toolbarActive) return;
                    e.stopPropagation();
                    e.preventDefault();
                    toggleHighlight(citeId);
                });
            }
        });
        
        // Track in edit state
        if (!editState.customFeedback[currentExample]) {
            editState.customFeedback[currentExample] = {};
        }
        if (!editState.customFeedback[currentExample][toolbarSectionIndex]) {
            editState.customFeedback[currentExample][toolbarSectionIndex] = [];
        }
        editState.customFeedback[currentExample][toolbarSectionIndex].push({
            id: citeId,
            text: displayTitle,
            type: toolbarAnnotationType
        });
        
        // Track citations
        pendingHighlights.forEach(h => {
            saveCitationAdd(citeId, h.text, h.type, '');
        });
        
        // Re-render feedback
        renderFeedback(currentData.feedback, currentData.justification);
        setupCitationHandlers();
        setupGradeButtons();
        
        // Save the citeId before clearing
        const savedCiteId = citeId;
        
        // Clear toolbar state (don't remove highlights since we're keeping them)
        hideAnnotationToolbar(false);
        
        // Activate the new highlight
        setTimeout(() => toggleHighlight(savedCiteId), 100);
    }
    
    // Add a new citation highlight by wrapping selected text
    function addCitationHighlight(range, citeId, citeType) {
        try {
            // Create the highlight span
            const highlightSpan = document.createElement('span');
            highlightSpan.className = 'essay-highlight user-added preview';
            highlightSpan.setAttribute('data-highlight', citeId);
            highlightSpan.setAttribute('data-type', citeType);
            
            // Try surroundContents first (works for simple selections)
            try {
                range.surroundContents(highlightSpan);
                console.log('[Highlight] Created with surroundContents');
            } catch (e) {
                console.log('[Highlight] surroundContents failed, using extractContents');
                // If surroundContents fails (selection spans elements), use extractContents
                const contents = range.extractContents();
                highlightSpan.appendChild(contents);
                range.insertNode(highlightSpan);
            }
            
            // Add click handler to the new highlight
            highlightSpan.addEventListener('click', (e) => {
                // If we're in selection mode, don't trigger - allow text selection
                if (selectionModeChip) {
                    return;
                }
                e.stopPropagation();
                e.preventDefault();
                toggleHighlight(citeId);
            });
            
            // Flash animation to show success
            highlightSpan.classList.add('citation-added');
            setTimeout(() => {
                highlightSpan.classList.remove('citation-added');
                applyPreviewHighlights();
            }, 600);
            
            // Save to edit state
            saveCitationAdd(citeId, highlightSpan.textContent, citeType);
            console.log('[Highlight] Successfully created highlight for:', highlightSpan.textContent);
            
        } catch (err) {
            console.error('[Highlight] ERROR creating highlight:', err);
        }
    }
    
    // Add a citation highlight with an immediately editable bubble
    function addCitationHighlightWithBubble(range, citeId, citeType, selectedText) {
        try {
            // Create the highlight span
            const highlightSpan = document.createElement('span');
            highlightSpan.className = 'essay-highlight user-added active';
            highlightSpan.setAttribute('data-highlight', citeId);
            highlightSpan.setAttribute('data-type', citeType);
            
            // Add correct highlight class based on type
            if (citeType === 'green') highlightSpan.classList.add('highlight-green');
            else if (citeType === 'yellow') highlightSpan.classList.add('highlight-yellow');
            else highlightSpan.classList.add('highlight-amber');
            
            // Try surroundContents first (works for simple selections)
            try {
                range.surroundContents(highlightSpan);
            } catch (e) {
                const contents = range.extractContents();
                highlightSpan.appendChild(contents);
                range.insertNode(highlightSpan);
            }
            
            // Add click handler to the new highlight
            highlightSpan.addEventListener('click', (e) => {
                if (selectionModeChip) return;
                e.stopPropagation();
                e.preventDefault();
                toggleHighlight(citeId);
            });
            
            // Flash animation to show success
            highlightSpan.classList.add('citation-added');
            setTimeout(() => {
                highlightSpan.classList.remove('citation-added');
            }, 600);
            
            // Create editable bubble immediately
            const bubble = document.createElement('div');
            let bubbleClass = citeType === 'green' ? 'bubble-green' : (citeType === 'yellow' ? 'bubble-yellow' : 'bubble-amber');
            bubble.className = `highlight-bubble ${bubbleClass} new-bubble`;
            bubble.dataset.citeId = citeId;
            
            // Create editable text area
            const bubbleText = document.createElement('span');
            bubbleText.className = 'bubble-text';
            bubbleText.contentEditable = 'true';
            bubbleText.spellcheck = false;
            bubbleText.setAttribute('placeholder', 'Add comment...');
            bubbleText.textContent = '';
            
            // Handle saving on blur
            bubbleText.addEventListener('blur', () => {
                bubble.classList.remove('editing');
                const comment = bubbleText.textContent.trim();
                
                if (comment) {
                    // Save comment to highlight
                    highlightSpan.setAttribute('data-comment-encoded', btoa(unescape(encodeURIComponent(comment))));
                    saveCitationAdd(citeId, selectedText, citeType, comment);
                } else {
                    // No comment - just save the highlight
                    saveCitationAdd(citeId, selectedText, citeType, '');
                    // Remove empty bubble
                    bubble.remove();
                }
            });
            
            bubbleText.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    bubbleText.blur();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    bubbleText.blur();
                }
            });
            
            // Delete button
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'bubble-delete-btn';
            deleteBtn.innerHTML = '×';
            deleteBtn.title = 'Delete';
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                deleteCitation(highlightSpan);
            });
            
            // Prevent clicks on bubble from closing it
            bubble.addEventListener('click', (e) => {
                e.stopPropagation();
            });
            
            bubble.appendChild(bubbleText);
            bubble.appendChild(deleteBtn);
            highlightSpan.appendChild(bubble);
            
            // Position and show the bubble
            requestAnimationFrame(() => {
                positionBubble(bubble, highlightSpan);
                bubble.classList.add('editing');
                bubbleText.focus();
            });
            
        } catch (err) {
            console.error('[Highlight] ERROR creating highlight with bubble:', err);
        }
    }
    
    // Save a newly added citation to edit state
    function saveCitationAdd(citeId, text, type, comment = '') {
        // Ensure citationAdds exists
        if (!editState.citationAdds) {
            editState.citationAdds = {};
        }
        if (!editState.citationAdds[currentExample]) {
            editState.citationAdds[currentExample] = {};
        }
        if (!editState.citationAdds[currentExample][citeId]) {
            editState.citationAdds[currentExample][citeId] = [];
        }
        editState.citationAdds[currentExample][citeId].push({
            text: text,
            type: type,
            comment: comment,
            addedAt: Date.now()
        });
        saveStateToStorage();
    }
    
    // Track selection mode for adding annotations
    let selectionModeChip = null;
    
    // Toggle highlight visibility
    function toggleHighlight(highlightId, clickedChip = null) {
        if (activeHighlight === highlightId) {
            deactivateHighlight();
            return;
        }
        
        deactivateHighlight();
        
        // Activate the clicked chip (or find it by citeId)
        const chip = clickedChip || document.querySelector(`.feedback-chip[data-cite="${highlightId}"]`);
        if (chip) {
            chip.classList.add('active');
        }
        
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('preview');
        });
        
        const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${highlightId}"]`);
        
        // If no highlights exist, enter selection mode to add annotations
        if (highlights.length === 0 && chip) {
            enterSelectionMode(chip, highlightId);
            return;
        }
        
        // Always enter selection mode when a chip is active (to allow adding more highlights)
        if (chip) {
            enterSelectionMode(chip, highlightId);
        }
        
        if (highlights.length > 0) {
            const bubblesToPosition = [];
            
            highlights.forEach(highlight => {
                const type = highlight.getAttribute('data-type');
                const encodedComment = highlight.getAttribute('data-comment-encoded');
                
                highlight.classList.add('active');
                // Add correct highlight class based on type
                if (type === 'green') highlight.classList.add('highlight-green');
                else if (type === 'yellow') highlight.classList.add('highlight-yellow');
                else if (type === 'amber') highlight.classList.add('highlight-amber');
                else highlight.classList.add('highlight-amber'); // Default to amber
                
                if (encodedComment) {
                    const bubble = document.createElement('div');
                    // Add correct bubble class based on type
                    let bubbleClass = 'bubble-amber'; // Default to amber
                    if (type === 'green') bubbleClass = 'bubble-green';
                    else if (type === 'yellow') bubbleClass = 'bubble-yellow';
                    else if (type === 'amber') bubbleClass = 'bubble-amber';
                    bubble.className = `highlight-bubble ${bubbleClass}`;
                    bubble.dataset.citeId = highlightId;
                    
                    const decodedString = decodeURIComponent(escape(atob(encodedComment)));
                    
                    // Create bubble content - directly editable
                    const bubbleText = document.createElement('span');
                    bubbleText.className = 'bubble-text';
                    bubbleText.contentEditable = 'true';
                    bubbleText.spellcheck = false;
                    bubbleText.textContent = decodedString;
                    
                    // Handle editing
                    bubbleText.addEventListener('focus', (e) => {
                        bubble.classList.add('editing');
                    });
                    
                    bubbleText.addEventListener('blur', (e) => {
                        bubble.classList.remove('editing');
                        const newComment = bubbleText.textContent.trim();
                        // Save comment edit to state (separate from chip text)
                        saveFeedbackEdit(highlightId, 'comment', newComment);
                        // Update the data-comment-encoded attribute so it persists if reopened
                        highlight.setAttribute('data-comment-encoded', btoa(unescape(encodeURIComponent(newComment))));
                    });
                    
                    bubbleText.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            bubbleText.blur();
                        } else if (e.key === 'Escape') {
                            e.preventDefault();
                            bubbleText.blur();
                        }
                    });
                    
                    // Delete button only
                    const deleteBtn = document.createElement('button');
                    deleteBtn.className = 'bubble-delete-btn';
                    deleteBtn.innerHTML = '×';
                    deleteBtn.title = 'Delete';
                    deleteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        deleteCitation(highlight);
                    });
                    
                    // Prevent clicks on bubble from closing it
                    bubble.addEventListener('click', (e) => {
                        e.stopPropagation();
                    });
                    
                    bubble.appendChild(bubbleText);
                    bubble.appendChild(deleteBtn);
                    
                    if (decodedString.length > 60) {
                        bubble.classList.add('bubble-long-text');
                    }
                    
                    highlight.appendChild(bubble);
                    bubblesToPosition.push({ bubble, highlight });
                }
            });
            
            if (bubblesToPosition.length > 0) {
                let index = 0;
                const positionNext = () => {
                    if (index < bubblesToPosition.length) {
                        positionBubble(bubblesToPosition[index].bubble, bubblesToPosition[index].highlight);
                        index++;
                        requestAnimationFrame(() => {
                            requestAnimationFrame(positionNext);
                        });
                    }
                };
                positionNext();
            }
            
            highlights[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // Activate ALL citations with this ID (there may be multiple)
        const allMatchingCitations = document.querySelectorAll(`.citation-circle[data-cite="${highlightId}"]`);
        allMatchingCitations.forEach(c => {
            c.classList.add('active');
        });
        
        activeHighlight = highlightId;
    }
    
    // Position bubble to avoid collisions
    function positionBubble(bubble, highlight) {
        const clientRects = Array.from(highlight.getClientRects());
        
        // Get first rect (topmost) and last rect (bottommost) for multi-line highlights
        let firstRect = highlight.getBoundingClientRect();
        let lastRect = firstRect;
        
        if (clientRects.length > 0) {
            // Sort by top position to get first and last lines
            const sortedRects = [...clientRects].sort((a, b) => a.top - b.top);
            firstRect = sortedRects[0];
            lastRect = sortedRects[sortedRects.length - 1];
        }
        
        bubble.style.visibility = 'hidden';
        bubble.style.display = 'block';
        bubble.classList.add('positioned');
        
        void bubble.offsetHeight;
        const bubbleWidth = bubble.offsetWidth;
        const bubbleHeight = bubble.offsetHeight;
        
        const essayColumn = document.querySelector('.essay-column');
        const essayRect = essayColumn ? essayColumn.getBoundingClientRect() : null;
        
        const arrowHeight = 14;
        const stackOffset = 8; // Extra spacing when stacking
        
        // Get already positioned bubbles to calculate stacking offsets
        const existingBubbles = Array.from(document.querySelectorAll('.highlight-bubble.positioned'))
            .filter(b => b !== bubble)
            .map(b => b.getBoundingClientRect());
        
        // Calculate how much vertical offset we need to clear existing bubbles
        function getStackedTop(baseTop, isAbove) {
            let adjustedTop = baseTop;
            let iterations = 0;
            const maxIterations = 10;
            
            while (iterations < maxIterations) {
                let hasCollision = false;
                const testRect = {
                    left: 0, // We'll check full width
                    top: adjustedTop,
                    right: essayRect ? essayRect.right : 9999,
                    bottom: adjustedTop + bubbleHeight
                };
                
                for (const existing of existingBubbles) {
                    // Check if vertically overlapping
                    if (testRect.bottom > existing.top && testRect.top < existing.bottom) {
                        hasCollision = true;
                        // Move up or down to clear this bubble
                        if (isAbove) {
                            adjustedTop = existing.top - bubbleHeight - stackOffset;
                        } else {
                            adjustedTop = existing.bottom + stackOffset;
                        }
                        break;
                    }
                }
                
                if (!hasCollision) break;
                iterations++;
            }
            
            return adjustedTop;
        }
        
        // Generate positions from BOTH first rect (start) and last rect (end) of highlight
        const basePositions = [
            // Positions anchored to START of highlight (first rect) - ABOVE
            { 
                name: 'top-center',
                left: firstRect.left + (firstRect.width / 2) - (bubbleWidth / 2),
                baseTop: firstRect.top - bubbleHeight - arrowHeight,
                isAbove: true,
                priority: 1
            },
            { 
                name: 'top-left',
                left: firstRect.left,
                baseTop: firstRect.top - bubbleHeight - arrowHeight,
                isAbove: true,
                priority: 2
            },
            { 
                name: 'top-right',
                left: firstRect.right - bubbleWidth,
                baseTop: firstRect.top - bubbleHeight - arrowHeight,
                isAbove: true,
                priority: 3
            },
            // Positions anchored to END of highlight (last rect) - BELOW
            { 
                name: 'bottom-center',
                left: lastRect.left + (lastRect.width / 2) - (bubbleWidth / 2),
                baseTop: lastRect.bottom + arrowHeight,
                isAbove: false,
                priority: 4
            },
            { 
                name: 'bottom-left',
                left: lastRect.left,
                baseTop: lastRect.bottom + arrowHeight,
                isAbove: false,
                priority: 5
            },
            { 
                name: 'bottom-right',
                left: lastRect.right - bubbleWidth,
                baseTop: lastRect.bottom + arrowHeight,
                isAbove: false,
                priority: 6
            }
        ];
        
        // Calculate actual positions with stacking
        const positions = basePositions.map(pos => ({
            ...pos,
            top: getStackedTop(pos.baseTop, pos.isAbove)
        }));
        
        let bestPosition = positions[0];
        let minCollisionScore = Infinity;
        
        positions.forEach(pos => {
            const virtualRect = {
                left: pos.left,
                top: pos.top,
                right: pos.left + bubbleWidth,
                bottom: pos.top + bubbleHeight,
                width: bubbleWidth,
                height: bubbleHeight
            };
            
            let collisionScore = 0;
            
            // Heavy penalty for collision with other bubbles
            existingBubbles.forEach(otherRect => {
                const overlap = getCollisionArea(virtualRect, otherRect);
                if (overlap > 0) {
                    collisionScore += overlap * 200; // Very heavy penalty
                }
                // Also penalize being too close (within 10px)
                const tooClose = getCollisionArea(
                    { ...virtualRect, left: virtualRect.left - 10, top: virtualRect.top - 10, 
                      right: virtualRect.right + 10, bottom: virtualRect.bottom + 10 },
                    otherRect
                );
                if (tooClose > 0 && overlap === 0) {
                    collisionScore += 500; // Moderate penalty for being close
                }
            });
            
            // Penalty for collision with other active highlights
            const highlightMargin = 8;
            document.querySelectorAll('.essay-highlight.active').forEach(otherHighlight => {
                if (otherHighlight !== highlight) {
                    const rects = otherHighlight.getClientRects();
                    for (const rect of rects) {
                        const expandedRect = {
                            left: rect.left - highlightMargin,
                            top: rect.top - highlightMargin,
                            right: rect.right + highlightMargin,
                            bottom: rect.bottom + highlightMargin
                        };
                        collisionScore += getCollisionArea(virtualRect, expandedRect) * 10;
                    }
                }
            });
            
            // Collision with container edges
            if (essayRect) {
                const buffer = 8;
                if (virtualRect.left < essayRect.left + buffer) collisionScore += 10000;
                if (virtualRect.right > essayRect.right - buffer) collisionScore += 10000;
                if (virtualRect.top < essayRect.top + buffer) collisionScore += 10000;
                if (virtualRect.bottom > essayRect.bottom - buffer) collisionScore += 5000;
            }
            
            // Penalize distance from highlight (prefer closer positions)
            const distanceFromHighlight = Math.abs(pos.top - pos.baseTop);
            collisionScore += distanceFromHighlight * 2;
            
            // Slight penalty for bottom positions (prefer top when possible)
            const isBottomPos = pos.name.startsWith('bottom');
            const bottomPenalty = isBottomPos ? 50 : 0;
            
            const score = collisionScore + (pos.priority * 10) + bottomPenalty;
            
            if (score < minCollisionScore) {
                minCollisionScore = score;
                bestPosition = pos;
            }
        });
        
        bubble.style.position = 'fixed';
        bubble.style.left = bestPosition.left + 'px';
        bubble.style.top = bestPosition.top + 'px';
        bubble.style.transform = 'none';
        
        const fullRectForOffset = highlight.getBoundingClientRect();
        bubble.dataset.offsetX = bestPosition.left - fullRectForOffset.left;
        bubble.dataset.offsetY = bestPosition.top - fullRectForOffset.top;
        
        // Determine arrow position class
        const posName = bestPosition.name;
        const isBottom = posName.startsWith('bottom');
        let arrowClass = isBottom ? 'bubble-pos-bottom' : 'bubble-pos-top';
        
        // Determine horizontal arrow alignment
        if (posName.includes('left')) {
            arrowClass += '-left';
        } else if (posName.includes('right')) {
            arrowClass += '-right';
        } else {
            arrowClass += '-center';
        }
        
        bubble.classList.remove(
            'bubble-pos-top-center', 'bubble-pos-top-left', 'bubble-pos-top-right',
            'bubble-pos-bottom-center', 'bubble-pos-bottom-left', 'bubble-pos-bottom-right'
        );
        bubble.classList.add(arrowClass);
        
        bubble.style.visibility = 'visible';
    }
    
    // Update bubble positions on scroll
    function updateBubblePositionsOnScroll() {
        document.querySelectorAll('.highlight-bubble.positioned').forEach(bubble => {
            const highlight = bubble.parentElement;
            if (highlight) {
                const highlightRect = highlight.getBoundingClientRect();
                const offsetX = parseFloat(bubble.dataset.offsetX || 0);
                const offsetY = parseFloat(bubble.dataset.offsetY || 0);
                
                bubble.style.left = (highlightRect.left + offsetX) + 'px';
                bubble.style.top = (highlightRect.top + offsetY) + 'px';
            }
        });
    }
    
    // Attach scroll listener
    function attachScrollListener() {
        // The actual scrolling element is #essay-scroll-area, not .essay-column
        const essayScrollArea = document.getElementById('essay-scroll-area');
        if (essayScrollArea) {
            essayScrollArea.addEventListener('scroll', () => {
                requestAnimationFrame(updateBubblePositionsOnScroll);
            }, { passive: true });
        }
        window.addEventListener('scroll', () => {
            requestAnimationFrame(updateBubblePositionsOnScroll);
        }, { passive: true });
    }
    
    // Calculate collision area
    function getCollisionArea(rect1, rect2) {
        const xOverlap = Math.max(0, Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left));
        const yOverlap = Math.max(0, Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top));
        return xOverlap * yOverlap;
    }
    
    // Enter selection mode to add annotations to a chip
    function enterSelectionMode(chip, citeId) {
        selectionModeChip = { chip, citeId };
        chip.classList.add('selection-mode', 'active');
        activeHighlight = citeId;
    }
    
    // Exit selection mode
    function exitSelectionMode() {
        if (selectionModeChip) {
            selectionModeChip.chip.classList.remove('selection-mode');
            selectionModeChip = null;
        }
    }
    
    // Deactivate all highlights
    function deactivateHighlight() {
        exitSelectionMode();
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('active', 'highlight-green', 'highlight-yellow', 'highlight-amber');
            const bubble = h.querySelector('.highlight-bubble');
            if (bubble) bubble.remove();
        });
        
        // Always apply preview highlights if feedback sidebar is visible
        const feedbackShown = document.getElementById('feedback-shown-state');
        if (feedbackRevealed || (feedbackShown && feedbackShown.style.display !== 'none')) {
            applyPreviewHighlights();
        }
        
        document.querySelectorAll('.citation-circle').forEach(c => {
            c.classList.remove('active');
        });
        
        // Also deactivate feedback chips
        document.querySelectorAll('.feedback-chip').forEach(chip => {
            chip.classList.remove('active');
        });
        
        activeHighlight = null;
    }
    
    // Enter edit mode for a feedback chip
    function enterEditMode(chip) {
        const textSpan = chip.querySelector('.feedback-chip-text');
        const editBtn = chip.querySelector('.feedback-chip-edit');
        if (!textSpan) return;
        
        const citeId = chip.getAttribute('data-cite');
        const currentText = textSpan.textContent;
        chip.classList.add('editing');
        
        // Hide the text and edit button
        textSpan.style.display = 'none';
        if (editBtn) editBtn.style.display = 'none';
        
        // Create input
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'feedback-chip-input';
        input.value = currentText;
        
        // Create save button
        const saveBtn = document.createElement('button');
        saveBtn.className = 'feedback-chip-save';
        saveBtn.innerHTML = '✓';
        saveBtn.title = 'Save';
        
        // Insert input and save button before the text span
        textSpan.parentNode.insertBefore(input, textSpan);
        textSpan.parentNode.insertBefore(saveBtn, textSpan);
        input.focus();
        // Place cursor at end instead of selecting all
        input.setSelectionRange(input.value.length, input.value.length);
        
        // Handle save
        const saveEdit = () => {
            const newText = input.value.trim();
            if (newText) {
                textSpan.textContent = newText;
                // Save to localStorage
                if (citeId) {
                    saveFeedbackEdit(citeId, 'text', newText);
                }
            }
            exitEditMode(chip, input, saveBtn);
        };
        
        saveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            saveEdit();
        });
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveEdit();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                exitEditMode(chip, input, saveBtn);
            }
        });
    }
    
    // Exit edit mode for a feedback chip
    function exitEditMode(chip, input, saveBtn) {
        const textSpan = chip.querySelector('.feedback-chip-text');
        const editBtn = chip.querySelector('.feedback-chip-edit');
        
        chip.classList.remove('editing');
        if (textSpan) textSpan.style.display = '';
        if (editBtn) editBtn.style.display = '';
        if (input && input.parentNode) input.remove();
        if (saveBtn && saveBtn.parentNode) saveBtn.remove();
    }
    
    // Enter edit mode for a content section (like Next Steps)
    function enterContentEditMode(wrapper, clickEvent) {
        const contentDiv = wrapper.querySelector('.feedback-content-text');
        if (!contentDiv || wrapper.classList.contains('editing')) return;
        
        const sectionIndex = wrapper.getAttribute('data-section');
        const currentText = contentDiv.textContent;
        
        // Try to get cursor position from click before modifying DOM
        let cursorPosition = currentText.length; // Default to end
        if (clickEvent) {
            // Use caretRangeFromPoint to find where in the text the user clicked
            const range = document.caretRangeFromPoint(clickEvent.clientX, clickEvent.clientY);
            if (range && contentDiv.contains(range.startContainer)) {
                // Calculate total offset by walking through text nodes
                const walker = document.createTreeWalker(contentDiv, NodeFilter.SHOW_TEXT, null, false);
                let totalOffset = 0;
                let node;
                while ((node = walker.nextNode())) {
                    if (node === range.startContainer) {
                        cursorPosition = totalOffset + range.startOffset;
                        break;
                    }
                    totalOffset += node.textContent.length;
                }
            }
        }
        
        wrapper.classList.add('editing');
        
        // Get computed styles from the text element BEFORE hiding it
        const computedStyle = window.getComputedStyle(contentDiv);
        const fontSize = computedStyle.fontSize;
        const lineHeight = computedStyle.lineHeight;
        const fontFamily = computedStyle.fontFamily;
        
        // Hide the content div
        contentDiv.style.display = 'none';
        
        // Create textarea that looks exactly like the text
        const textarea = document.createElement('textarea');
        textarea.className = 'feedback-content-inline-textarea';
        textarea.value = currentText;
        
        // Copy exact styles from the original text
        textarea.style.fontSize = fontSize;
        textarea.style.lineHeight = lineHeight;
        textarea.style.fontFamily = fontFamily;
        
        // Insert textarea
        wrapper.insertBefore(textarea, contentDiv);
        
        // Auto-resize to fit content
        const autoResize = () => {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        };
        autoResize();
        textarea.addEventListener('input', autoResize);
        
        // Focus and place cursor at click position
        textarea.focus();
        textarea.setSelectionRange(cursorPosition, cursorPosition);
        
        // Handle save on blur
        const saveAndExit = () => {
            const newText = textarea.value.trim();
            if (newText) {
                contentDiv.textContent = newText;
                // Save to editState
                saveContentEdit(sectionIndex, newText);
            }
            exitContentEditMode(wrapper, textarea);
        };
        
        textarea.addEventListener('blur', saveAndExit);
        
        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                textarea.removeEventListener('blur', saveAndExit);
                exitContentEditMode(wrapper, textarea);
            }
        });
    }
    
    // Exit edit mode for a content section
    function exitContentEditMode(wrapper, textarea) {
        const contentDiv = wrapper.querySelector('.feedback-content-text');
        
        wrapper.classList.remove('editing');
        if (contentDiv) contentDiv.style.display = '';
        if (textarea && textarea.parentNode) textarea.remove();
    }
    
    // Save content edit to editState
    function saveContentEdit(sectionIndex, newText) {
        if (!editState.contentEdits[currentExample]) {
            editState.contentEdits[currentExample] = {};
        }
        editState.contentEdits[currentExample][sectionIndex] = newText;
        saveStateToStorage();
    }
    
    // Enter edit mode for a bubble annotation
    function enterBubbleEditMode(bubble, bubbleText, citeId) {
        if (bubble.classList.contains('editing')) return;
        
        const currentText = bubbleText.textContent;
        bubble.classList.add('editing');
        
        // Hide text and actions
        bubbleText.style.display = 'none';
        const actions = bubble.querySelector('.bubble-actions');
        if (actions) actions.style.display = 'none';
        
        // Create edit container
        const editContainer = document.createElement('div');
        editContainer.className = 'bubble-edit-container';
        
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'bubble-edit-input';
        input.value = currentText;
        
        const saveBtn = document.createElement('button');
        saveBtn.className = 'bubble-save-btn';
        saveBtn.innerHTML = '✓';
        saveBtn.title = 'Save';
        
        editContainer.appendChild(input);
        editContainer.appendChild(saveBtn);
        bubble.insertBefore(editContainer, bubbleText);
        
        input.focus();
        input.select();
        
        const saveEdit = () => {
            const newText = input.value.trim();
            if (newText) {
                bubbleText.textContent = newText;
                // Also update the associated chip
                const chip = document.querySelector(`.feedback-chip[data-cite="${citeId}"]`);
                if (chip) {
                    const chipText = chip.querySelector('.feedback-chip-text');
                    if (chipText) chipText.textContent = newText;
                }
            }
            exitBubbleEditMode(bubble, bubbleText, editContainer);
        };
        
        saveBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            saveEdit();
        });
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveEdit();
            } else if (e.key === 'Escape') {
                e.preventDefault();
                exitBubbleEditMode(bubble, bubbleText, editContainer);
            }
        });
    }
    
    // Exit edit mode for a bubble
    function exitBubbleEditMode(bubble, bubbleText, editContainer) {
        bubble.classList.remove('editing');
        bubbleText.style.display = '';
        const actions = bubble.querySelector('.bubble-actions');
        if (actions) actions.style.display = '';
        if (editContainer && editContainer.parentNode) editContainer.remove();
    }
    
    // Delete just a single citation/highlight element (not the whole feedback point)
    function deleteCitation(highlightElement) {
        // Get the citeId and text before removing
        const citeId = highlightElement.getAttribute('data-highlight');
        
        // Remove the bubble first to get clean text content
        const bubble = highlightElement.querySelector('.highlight-bubble');
        if (bubble) bubble.remove();
        
        // Get only the direct text content (now that bubble is removed)
        const citationText = highlightElement.textContent.trim();
        
        // Save the deletion to state for persistence
        if (citeId && citationText) {
            saveCitationDelete(citeId, citationText);
        }
        
        // Create a document fragment to hold the contents
        const fragment = document.createDocumentFragment();
        
        // Move all child nodes (text and nested highlights) to the fragment
        while (highlightElement.firstChild) {
            fragment.appendChild(highlightElement.firstChild);
        }
        
        // Replace the highlight element with its contents
        highlightElement.parentNode.replaceChild(fragment, highlightElement);
        
        // Deactivate to clean up any remaining state
        deactivateHighlight();
    }
    
    // Save a citation deletion to edit state
    function saveCitationDelete(citeId, text) {
        if (!editState.citationDeletes[currentExample]) {
            editState.citationDeletes[currentExample] = {};
        }
        if (!editState.citationDeletes[currentExample][citeId]) {
            editState.citationDeletes[currentExample][citeId] = [];
        }
        // Store the deleted text to identify this specific citation
        if (!editState.citationDeletes[currentExample][citeId].includes(text)) {
            editState.citationDeletes[currentExample][citeId].push(text);
        }
        saveStateToStorage();
    }
    
    // Delete the entire feedback point (chip + citations)
    function deleteFeedbackPoint(citeId) {
        // Find and remove the chip
        const chip = document.querySelector(`.feedback-chip[data-cite="${citeId}"]`);
        if (chip) {
            chip.style.opacity = '0';
            chip.style.transform = 'translateX(-10px)';
            setTimeout(() => {
                chip.remove();
            }, 200);
        }
        // Also remove highlights
        deleteCitation(citeId);
        // Mark as deleted in state
        markFeedbackDeleted(citeId);
    }
    
    // Escape regex special characters
    function escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    // Initialize on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            attachScrollListener();
        });
    } else {
        init();
        attachScrollListener();
    }
})();
