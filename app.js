// Essay Feedback Viewer - Main Application
(function() {
    'use strict';
    
    // Available examples - order matters for sidebar display
    const EXAMPLES = ['example06', 'example22', 'example66', 'example67', 'example87', 'example95'];
    
    let currentExample = 'example87';
    let activeHighlight = null;
    let feedbackRevealed = false;
    let currentGrade = 5;
    let globalListenersAdded = false;
    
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
        
        // Reveal feedback button
        document.getElementById('reveal-feedback-btn').addEventListener('click', () => {
            revealFeedback();
        });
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
        document.getElementById('feedback-reveal-state').classList.remove('hidden');
        document.getElementById('feedback-shown-state').classList.add('hidden');
        
        // Remove all preview highlights
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('preview', 'active', 'highlight-green', 'highlight-amber');
        });
    }
    
    // Show feedback and hide reveal button
    function revealFeedback() {
        feedbackRevealed = true;
        document.getElementById('feedback-reveal-state').classList.add('hidden');
        document.getElementById('feedback-shown-state').classList.remove('hidden');
        
        // Apply preview highlights to all highlights
        applyPreviewHighlights();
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
        
        // Calculate citation offset from justification highlights
        const justificationHighlights = data.justification?.highlights || {};
        const justificationOffset = Object.keys(justificationHighlights).length > 0 
            ? Math.max(...Object.keys(justificationHighlights).map(Number)) 
            : 0;
        
        // Render essay text with highlight markers
        renderEssayText(essayText, data.highlights, justificationHighlights, justificationOffset);
        
        // Render feedback with citations
        renderFeedback(data.feedback, data.justification, justificationOffset);
        
        // Setup click handlers
        setupCitationHandlers();
        
        // Setup grade adjustment buttons
        setupGradeButtons();
    }
    
    // Render essay text and prepare highlights
    function renderEssayText(text, highlights, justificationHighlights = {}, feedbackOffset = 0) {
        const essayContent = document.getElementById('essay-content');
        
        let processedText = text;
        const flatHighlights = [];
        
        // Add justification highlights
        Object.entries(justificationHighlights).forEach(([id, highlightArray]) => {
            highlightArray.forEach(highlight => {
                flatHighlights.push({ id: id, ...highlight });
            });
        });
        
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
    function renderFeedback(feedbackSections, justification, feedbackOffset = 0) {
        const feedbackContent = document.getElementById('feedback-content');
        
        let html = '';
        
        // Render grade at the top if present
        if (justification) {
            currentGrade = justification.grade || 5;
            
            // Grade row - clean, no border
            html += '<div class="flex items-center gap-2 mb-5">';
            html += '<span class="text-base font-semibold text-gray-600">Grade:</span>';
            html += '<span id="grade-display" class="text-2xl font-bold text-gray-900">' + currentGrade + '</span>';
            html += '<div class="flex flex-col text-gray-500 text-sm leading-none ml-1">';
            html += '<span id="grade-up" class="grade-adjust-btn hover:text-purple-600 cursor-pointer">▲</span>';
            html += '<span id="grade-down" class="grade-adjust-btn hover:text-purple-600 cursor-pointer">▼</span>';
            html += '</div>';
            html += '</div>';
        }
        
        feedbackSections.forEach((section, index) => {
            html += '<div class="feedback-subsection mb-4">';
            
            if (section.subtitle) {
                html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
            }
            
            if (section.title) {
                html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
            }
            
            const processedContent = processCiteTags(section.content, '', 0);
            html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text">${processedContent}</div>`;
            
            html += '</div>';
        });
        
        feedbackContent.innerHTML = html;
    }
    
    // Setup grade adjustment button handlers
    function setupGradeButtons() {
        const gradeUp = document.getElementById('grade-up');
        const gradeDown = document.getElementById('grade-down');
        const gradeDisplay = document.getElementById('grade-display');
        
        if (gradeUp && gradeDown && gradeDisplay) {
            gradeUp.onclick = () => {
                if (currentGrade < 10) {
                    currentGrade++;
                    gradeDisplay.textContent = currentGrade;
                }
            };
            
            gradeDown.onclick = () => {
                if (currentGrade > 1) {
                    currentGrade--;
                    gradeDisplay.textContent = currentGrade;
                }
            };
        }
    }
    
    // Process <cite> tags into citation circles
    function processCiteTags(content, prefix = '', offset = 0) {
        if (!/<cite/.test(content) && !/<span class="text-/.test(content)) {
            return content;
        }
        
        const lines = content.split('\n');
        
        const processedLines = lines.map(line => {
            if (!line.trim()) return '';
            
            const hasGreen = /<cite data-cite="\d+" data-type="green">/.test(line);
            const hasAmber = /<cite data-cite="\d+" data-type="amber">/.test(line);
            const hasGreenSpan = /<span class="(text-green|citation-text-green)">/.test(line);
            const hasAmberSpan = /<span class="(text-amber|citation-text-amber)">/.test(line);
            
            let processedLine = line.replace(/<cite data-cite="(\d+)" data-type="(green|amber)">(.*?)<\/cite>/g, 
                (match, citeId, type, text) => {
                    const color = type === 'green' ? 'bg-emerald-500' : 'bg-amber-500';
                    const displayId = Number(citeId) + offset;
                    const dataId = String(displayId);
                    if (text === '') {
                        return `<span class="citation-circle ${color}" data-cite="${dataId}" data-type="${type}">${displayId}</span>`;
                    } else {
                        const textColor = type === 'green' ? 'citation-text-green' : 'citation-text-amber';
                        return `<span class="citation-wrapper ${textColor}">${text} <span class="citation-circle ${color}" data-cite="${dataId}" data-type="${type}">${displayId}</span></span>`;
                    }
                }
            );
            
            if (line.startsWith(' - ')) {
                if (hasGreen || hasGreenSpan) {
                    return `<div class="feedback-point feedback-positive">${processedLine}</div>`;
                } else if (hasAmber || hasAmberSpan) {
                    return `<div class="feedback-point feedback-constructive">${processedLine}</div>`;
                }
            }
            
            return `<div class="feedback-point">${processedLine}</div>`;
        });
        
        return processedLines.join('');
    }
    
    // Setup citation click handlers
    function setupCitationHandlers() {
        const citations = document.querySelectorAll('.citation-circle');
        const highlights = document.querySelectorAll('.essay-highlight');
        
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
        
        // Only add document-level listeners once
        if (!globalListenersAdded) {
            globalListenersAdded = true;
            
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.citation-circle') && !e.target.closest('.essay-highlight')) {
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
    function toggleHighlight(highlightId) {
        if (activeHighlight === highlightId) {
            deactivateHighlight();
            return;
        }
        
        deactivateHighlight();
        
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
                highlight.classList.add(type === 'green' ? 'highlight-green' : 'highlight-amber');
                
                if (encodedComment) {
                    const bubble = document.createElement('div');
                    bubble.className = `highlight-bubble ${type === 'green' ? 'bubble-green' : 'bubble-amber'}`;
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

