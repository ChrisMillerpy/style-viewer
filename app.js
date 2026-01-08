// Essay Feedback Viewer - Main Application
(function() {
    'use strict';
    
    // Available examples - order matters for sidebar display
    const EXAMPLES = ['example06', 'example22', 'example66', 'example67', 'example87', 'example95', 'SAC'];
    
    let currentExample = 'SAC';
    let activeHighlight = null;
    let feedbackRevealed = false;
    let currentGrade = 5;
    let teacherPredictedGrade = null;
    let edexiaGrade = 5;
    let globalListenersAdded = false;
    let currentFormat = 'exam'; // 'exam' or 'sac'
    let maxGrade = 10;
    
    // Initialize the page
    function init() {
        setupExampleButtons();
        loadExample(currentExample);
    }
    
    // Setup example button handlers
    function setupExampleButtons() {
        document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const exampleId = btn.getAttribute('data-example');
                switchExample(exampleId);
            });
        });
        
        // Teacher grade input controls
        setupTeacherGradeInput();
        
        // Reveal feedback button
        document.getElementById('reveal-feedback-btn').addEventListener('click', () => {
            revealFeedback();
        });
    }
    
    // Setup teacher grade input handlers
    function setupTeacherGradeInput() {
        const gradeNumberRow = document.getElementById('grade-number-row');
        
        if (gradeNumberRow) {
            gradeNumberRow.addEventListener('click', (e) => {
                const btn = e.target.closest('.grade-number');
                if (!btn) return;
                
                const grade = parseInt(btn.dataset.grade);
                teacherPredictedGrade = grade;
                
                // Update selected state
                gradeNumberRow.querySelectorAll('.grade-number').forEach(b => {
                    b.classList.remove('selected');
                });
                btn.classList.add('selected');
            });
        }
    }
    
    // Switch to a different example
    function switchExample(exampleId) {
        if (currentExample === exampleId) return;
        
        currentExample = exampleId;
        feedbackRevealed = false;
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
        // Remove any previously loaded example script
        const oldScript = document.getElementById('example-script');
        if (oldScript) oldScript.remove();
        
        // Clear current data
        window.EXAMPLE_DATA = null;
        
        // Load the essay markdown
        fetch(`examples/${exampleId}/essay.md`)
            .then(response => response.text())
            .then(markdown => {
                const parsed = parseEssayMarkdown(markdown);
                document.getElementById('essay-question').textContent = parsed.question;
                
                // Load annotations script
                const script = document.createElement('script');
                script.id = 'example-script';
                script.src = `examples/${exampleId}/annotations.js`;
                script.onload = () => {
                    if (window.EXAMPLE_DATA) {
                        renderContent(parsed.essay, window.EXAMPLE_DATA);
                    }
                };
                document.body.appendChild(script);
            })
            .catch(err => {
                console.error('Failed to load example:', err);
            });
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
        // Show grade bar, hide sidebar
        document.getElementById('grade-bar').classList.remove('hidden');
        document.getElementById('feedback-sidebar').classList.remove('revealed');
        
        // Reset teacher predicted grade - no pre-selection
        teacherPredictedGrade = null;
        const gradeNumberRow = document.getElementById('grade-number-row');
        if (gradeNumberRow) {
            gradeNumberRow.querySelectorAll('.grade-number').forEach(btn => {
                btn.classList.remove('selected');
            });
        }
        
        // Remove all preview highlights
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('preview', 'active', 'highlight-green', 'highlight-amber');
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
        // Default based on format if no grade selected
        if (teacherPredictedGrade === null) {
            teacherPredictedGrade = currentFormat === 'sac' ? 20 : 5;
        }
        currentGrade = teacherPredictedGrade;
        
        const gradeDisplay = document.getElementById('grade-display');
        if (gradeDisplay) {
            gradeDisplay.textContent = currentGrade;
        }
        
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
            const hasAmber = highlights.some(h => h.getAttribute('data-type') === 'amber');
            
            highlights.forEach(highlight => {
                if (hasGreen && hasAmber) {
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
        
        // Set format and max grade
        currentFormat = data.format || 'exam';
        maxGrade = (data.justification && data.justification.maxGrade) || 10;
        
        // Render the grade bar based on format
        renderGradeBar(currentFormat, maxGrade);
        
        // Render essay text with highlight markers
        renderEssayText(essayText, data.highlights);
        
        // Render feedback with citations
        renderFeedback(data.feedback, data.justification, currentFormat);
        
        // Setup click handlers
        setupCitationHandlers();
        
        // Setup grade adjustment buttons
        setupGradeButtons();
        
        // Setup band selectors for SAC format
        if (currentFormat === 'sac') {
            setupBandSelectors();
        }
    }
    
    // Render the grade bar based on format
    function renderGradeBar(format, max) {
        const gradeBarContent = document.getElementById('grade-bar-content');
        if (!gradeBarContent) return;
        
        let html = '<span class="grade-bar-label">Grade:</span>';
        
        if (format === 'sac') {
            // SAC format: simple input field
            html += '<div class="grade-input-wrapper">';
            html += '<input type="text" class="grade-input" id="grade-bar-input" placeholder="—" maxlength="2">';
            html += '<span class="grade-input-max">/' + max + '</span>';
            html += '</div>';
        } else {
            // Exam format: 10 number buttons
            html += '<div class="grade-number-row" id="grade-number-row">';
            for (let i = 1; i <= max; i++) {
                html += '<button class="grade-number" data-grade="' + i + '">' + i + '</button>';
            }
            html += '</div>';
        }
        
        gradeBarContent.innerHTML = html;
        
        // Setup handlers based on format
        if (format === 'sac') {
            setupGradeBarInput(max);
        } else {
            setupTeacherGradeInput();
        }
    }
    
    // Setup grade bar input for SAC format
    function setupGradeBarInput(max) {
        const input = document.getElementById('grade-bar-input');
        if (!input) return;
        
        // Initialize teacher predicted grade as null (not entered yet)
        teacherPredictedGrade = null;
        
        input.addEventListener('input', () => {
            // Only allow numbers
            input.value = input.value.replace(/[^0-9]/g, '');
            
            let value = parseInt(input.value);
            if (!isNaN(value)) {
                if (value > max) {
                    input.value = max;
                    value = max;
                }
                if (value < 1 && input.value !== '') {
                    input.value = 1;
                    value = 1;
                }
                teacherPredictedGrade = value;
            } else {
                teacherPredictedGrade = null;
            }
        });
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                input.blur();
            }
        });
    }
    
    // Render essay text and prepare highlights
    function renderEssayText(text, highlights) {
        const essayContent = document.getElementById('essay-content');
        
        let processedText = text;
        const flatHighlights = [];
        
        // Add feedback highlights
        Object.entries(highlights).forEach(([id, highlightArray]) => {
            highlightArray.forEach(highlight => {
                flatHighlights.push({ id, ...highlight });
            });
        });
        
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
                processedText = processedText.replace(regex, 
                    `<span class="essay-highlight" data-highlight="${highlight.id}" data-type="${highlight.type}" ${commentAttr}>$1</span>`
                );
            }
        });
        
        // Split into paragraphs and wrap
        const processedParagraphs = processedText.split('\n\n').filter(p => p.trim());
        const html = processedParagraphs.map(p => `<p>${p}</p>`).join('\n');
        
        essayContent.innerHTML = html;
    }
    
    // Render feedback with citation circles
    function renderFeedback(feedbackSections, justification, format) {
        const feedbackContent = document.getElementById('feedback-content');
        const isSac = format === 'sac';
        
        let html = '';
        
        // Render grade comparison UI at the top
        if (justification) {
            edexiaGrade = justification.grade || 5;
            const gradeMax = justification.maxGrade || 10;
            currentGrade = teacherPredictedGrade || (isSac ? 20 : 5); // Default based on format
            
            const gradeDiff = Math.abs(currentGrade - edexiaGrade);
            const closeThreshold = isSac ? 5 : 2; // Adjust threshold for SAC
            let diffClass = 'diff-match';
            if (gradeDiff === 0) diffClass = 'diff-match';
            else if (gradeDiff <= closeThreshold) diffClass = 'diff-close';
            else diffClass = 'diff-far';
            
            html += '<div class="grade-row">';
            html += '<span class="grade-label">Grade:</span>';
            html += '<button id="grade-down" class="grade-btn">−</button>';
            html += '<div class="grade-value-wrapper">';
            html += '<span id="grade-display" class="grade-value">' + currentGrade + '</span>';
            html += '<span class="grade-max">/' + gradeMax + '</span>';
            html += '</div>';
            html += '<button id="grade-up" class="grade-btn">+</button>';
            html += '<span class="edexia-suggestion ' + diffClass + '" id="edexia-suggestion">✨' + edexiaGrade + '</span>';
            html += '</div>';
        }
        
        feedbackSections.forEach((section, index) => {
            html += '<div class="feedback-subsection mb-4">';
            
            // For SAC format, show band selector for criteria sections (not Next Steps)
            if (isSac && section.band) {
                html += '<div class="criterion-header">';
                html += '<div class="criterion-title-row">';
                html += `<h4 class="text-sm font-bold text-gray-900">${section.title}</h4>`;
                if (section.helpText || section.keySkills || section.bandDescriptions) {
                    html += `<button class="criterion-help-btn" data-section="${index}">?</button>`;
                }
                html += '</div>';
                html += '<div class="band-selector" data-section="' + index + '">';
                const bands = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];
                bands.forEach(band => {
                    const isSelected = section.band === band;
                    const bandClass = getBandClass(band);
                    html += `<button class="band-btn ${bandClass} ${isSelected ? 'selected' : ''}" data-band="${band}">${band}</button>`;
                });
                html += '</div>';
                html += '</div>';
                // Help panel with rubric table (hidden by default)
                if (section.helpText || section.keySkills || section.bandDescriptions) {
                    html += `<div class="criterion-help-panel hidden" data-section="${index}">`;
                    // Plain English explanation at top
                    if (section.helpText) {
                        html += `<p class="criterion-help-text">${section.helpText}</p>`;
                    }
                    // Rubric table
                    if (section.keySkills && section.bandDescriptions) {
                        html += '<div class="rubric-table-wrapper">';
                        html += '<p class="rubric-source">From VCAA Performance Descriptors:</p>';
                        html += '<table class="rubric-table">';
                        html += '<thead><tr>';
                        html += '<th class="rubric-th-skills">Key Skills</th>';
                        bands.forEach(band => {
                            const isCurrentBand = section.band === band;
                            html += `<th class="rubric-th-band ${isCurrentBand ? 'rubric-current-band' : ''}">${band}</th>`;
                        });
                        html += '</tr></thead>';
                        html += '<tbody><tr>';
                        html += `<td class="rubric-td-skills">${section.keySkills}</td>`;
                        bands.forEach(band => {
                            const isCurrentBand = section.band === band;
                            const desc = section.bandDescriptions[band] || '';
                            html += `<td class="rubric-td-band ${isCurrentBand ? 'rubric-current-band' : ''}">${desc}</td>`;
                        });
                        html += '</tr></tbody>';
                        html += '</table>';
                        html += '</div>';
                    }
                    html += '</div>';
                }
            } else {
                // Standard format
                if (section.subtitle) {
                    html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
                }
                
                if (section.title) {
                    html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
                }
            }
            
            // Handle new points array format
            if (section.points && section.points.length > 0) {
                html += '<div class="feedback-chips-container">';
                section.points.forEach((point, pointIndex) => {
                    let chipClass = 'feedback-chip-red'; // default
                    if (point.type === 'green') chipClass = 'feedback-chip-green';
                    else if (point.type === 'yellow') chipClass = 'feedback-chip-yellow';
                    else if (point.type === 'red') chipClass = 'feedback-chip-red';
                    html += `<div class="feedback-chip ${chipClass}" data-cite="${point.citeId}" data-type="${point.type}" data-section="${index}" data-point="${pointIndex}">`;
                    html += `<span class="feedback-chip-text">${point.text}</span>`;
                    html += `<button class="feedback-chip-delete" title="Remove">×</button>`;
                    html += '</div>';
                });
                // Add "+" button to add custom feedback
                html += `<button class="feedback-add-btn" data-section="${index}" title="Add custom feedback">+</button>`;
                html += '</div>';
            } else if (section.content) {
                // Fallback for sections with content string (like Next Steps)
                const processedContent = processCiteTags(section.content);
                html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text">${processedContent}</div>`;
            }
            
            html += '</div>';
        });
        
        feedbackContent.innerHTML = html;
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
    
    // Setup band selector handlers for SAC format
    function setupBandSelectors() {
        document.querySelectorAll('.band-selector').forEach(selector => {
            selector.addEventListener('click', (e) => {
                const btn = e.target.closest('.band-btn');
                if (!btn) return;
                
                // Update selection within this selector
                selector.querySelectorAll('.band-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            });
        });
        
        // Setup help button handlers
        document.querySelectorAll('.criterion-help-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const sectionIndex = btn.getAttribute('data-section');
                const helpPanel = document.querySelector(`.criterion-help-panel[data-section="${sectionIndex}"]`);
                
                if (helpPanel) {
                    // Close all other panels
                    document.querySelectorAll('.criterion-help-panel').forEach(panel => {
                        if (panel !== helpPanel) {
                            panel.classList.add('hidden');
                        }
                    });
                    document.querySelectorAll('.criterion-help-btn').forEach(b => {
                        if (b !== btn) {
                            b.classList.remove('active');
                        }
                    });
                    
                    // Toggle this panel
                    helpPanel.classList.toggle('hidden');
                    btn.classList.toggle('active');
                }
            });
        });
    }
    
    // Setup grade adjustment button handlers
    function setupGradeButtons() {
        const gradeUp = document.getElementById('grade-up');
        const gradeDown = document.getElementById('grade-down');
        const gradeDisplay = document.getElementById('grade-display');
        
        if (gradeUp && gradeDown && gradeDisplay) {
            gradeUp.onclick = () => {
                if (currentGrade < maxGrade) {
                    currentGrade++;
                    gradeDisplay.textContent = currentGrade;
                    updateGradeComparison();
                }
            };
            
            gradeDown.onclick = () => {
                if (currentGrade > 1) {
                    currentGrade--;
                    gradeDisplay.textContent = currentGrade;
                    updateGradeComparison();
                }
            };
            
            // Make grade display clickable for direct editing
            makeGradeEditable(gradeDisplay, (newGrade) => {
                currentGrade = newGrade;
                gradeDisplay.textContent = currentGrade;
                updateGradeComparison();
            });
        }
    }
    
    // Make a grade display element editable on click
    function makeGradeEditable(element, onUpdate) {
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
        const gradeDiff = Math.abs(currentGrade - edexiaGrade);
        const edexiaSuggestion = document.getElementById('edexia-suggestion');
        const closeThreshold = currentFormat === 'sac' ? 5 : 2;
        
        if (edexiaSuggestion) {
            // Update color class based on difference
            edexiaSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
            if (gradeDiff === 0) {
                edexiaSuggestion.classList.add('diff-match');
            } else if (gradeDiff <= closeThreshold) {
                edexiaSuggestion.classList.add('diff-close');
            } else {
                edexiaSuggestion.classList.add('diff-far');
            }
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
                e.stopPropagation();
                e.preventDefault();
                const highlightId = highlight.getAttribute('data-highlight');
                toggleHighlight(highlightId);
            });
        });
        
        // Handle feedback chip clicks
        feedbackChips.forEach(chip => {
            chip.addEventListener('click', (e) => {
                // Don't trigger if clicking delete button
                if (e.target.classList.contains('feedback-chip-delete')) {
                    return;
                }
                e.stopPropagation();
                e.preventDefault();
                const citeId = chip.getAttribute('data-cite');
                toggleHighlight(citeId, chip);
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
                    chip.style.opacity = '0';
                    chip.style.transform = 'translateX(-10px)';
                    setTimeout(() => {
                        chip.remove();
                    }, 200);
                }
            });
        });
        
        // Only add document-level listeners once
        if (!globalListenersAdded) {
            globalListenersAdded = true;
            
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.citation-circle') && 
                    !e.target.closest('.essay-highlight') &&
                    !e.target.closest('.feedback-chip')) {
                    deactivateHighlight();
                }
            });
            
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    deactivateHighlight();
                }
            });
        }
    }
    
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
        
        if (highlights.length > 0) {
            const bubblesToPosition = [];
            
            highlights.forEach(highlight => {
                const type = highlight.getAttribute('data-type');
                const encodedComment = highlight.getAttribute('data-comment-encoded');
                
                highlight.classList.add('active');
                // Add correct highlight class based on type
                if (type === 'green') highlight.classList.add('highlight-green');
                else if (type === 'yellow') highlight.classList.add('highlight-yellow');
                else highlight.classList.add('highlight-red');
                
                if (encodedComment) {
                    const bubble = document.createElement('div');
                    // Add correct bubble class based on type
                    let bubbleClass = 'bubble-red';
                    if (type === 'green') bubbleClass = 'bubble-green';
                    else if (type === 'yellow') bubbleClass = 'bubble-yellow';
                    bubble.className = `highlight-bubble ${bubbleClass}`;
                    const decodedString = decodeURIComponent(escape(atob(encodedComment)));
                    bubble.textContent = decodedString;
                    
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
        let highlightRect = highlight.getBoundingClientRect();

        if (clientRects.length > 0) {
            highlightRect = clientRects.reduce((prev, curr) => 
                (curr.top < prev.top) ? curr : prev
            );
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
        const positions = [
            { 
                name: 'top-center',
                left: highlightRect.left + (highlightRect.width / 2) - (bubbleWidth / 2),
                top: highlightRect.top - bubbleHeight - arrowHeight,
                priority: 1
            },
            { 
                name: 'top-left',
                left: highlightRect.left,
                top: highlightRect.top - bubbleHeight - arrowHeight,
                priority: 2
            },
            { 
                name: 'top-right',
                left: highlightRect.right - bubbleWidth,
                top: highlightRect.top - bubbleHeight - arrowHeight,
                priority: 3
            },
            { 
                name: 'bottom-center',
                left: highlightRect.left + (highlightRect.width / 2) - (bubbleWidth / 2),
                top: highlightRect.bottom + arrowHeight,
                priority: 4
            }
        ];
        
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
            
            let collisionArea = 0;
            
            document.querySelectorAll('.highlight-bubble.positioned').forEach(otherBubble => {
                if (otherBubble !== bubble) {
                    const otherRect = otherBubble.getBoundingClientRect();
                    collisionArea += getCollisionArea(virtualRect, otherRect) * 50;
                }
            });
            
            const highlightMargin = 12;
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
                        collisionArea += getCollisionArea(virtualRect, expandedRect) * 5;
                    }
                }
            });
            
            if (essayRect) {
                const buffer = 8;
                if (virtualRect.left < essayRect.left + buffer) collisionArea += 5000;
                if (virtualRect.right > essayRect.right - buffer) collisionArea += 5000;
                if (virtualRect.top < essayRect.top + buffer) collisionArea += 5000;
            }
            
            const score = collisionArea + (pos.priority * 20);
            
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
        
        bubble.classList.remove('bubble-pos-top-center', 'bubble-pos-top-left', 'bubble-pos-top-right', 'bubble-pos-bottom-center');
        bubble.classList.add('bubble-pos-' + bestPosition.name);
        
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
        const essayColumn = document.querySelector('.essay-column');
        if (essayColumn) {
            essayColumn.addEventListener('scroll', () => {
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
    
    // Deactivate all highlights
    function deactivateHighlight() {
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('active', 'highlight-green', 'highlight-amber');
            const bubble = h.querySelector('.highlight-bubble');
            if (bubble) bubble.remove();
        });
        
        if (feedbackRevealed) {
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
