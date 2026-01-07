// Citation and highlight interaction handler
(function() {
    'use strict';
    
    let currentExample = 'example1';
    let currentStyle = 'styleB'; // Always use Style B (Style A kept for reference)
    let activeHighlight = null;
    let feedbackRevealed = false;
    
    // Initialize the page
    function init() {
        setupToggleButtons();
        renderContent();
        hideFeedback();
    }
    
    // Setup toggle button handlers
    function setupToggleButtons() {
        // Example toggles
        document.getElementById('example06-btn').addEventListener('click', () => {
            switchExample('example06');
        });
        document.getElementById('example1-btn').addEventListener('click', () => {
            switchExample('example1');
        });
        document.getElementById('example22-btn').addEventListener('click', () => {
            switchExample('example22');
        });
        document.getElementById('example95-btn').addEventListener('click', () => {
            switchExample('example95');
        });
        document.getElementById('example66-btn').addEventListener('click', () => {
            switchExample('example66');
        });
        document.getElementById('example67-btn').addEventListener('click', () => {
            switchExample('example67');
        });
        
        // Reveal feedback button
        document.getElementById('reveal-feedback-btn').addEventListener('click', () => {
            revealFeedback();
        });
    }
    
    // Switch example
    function switchExample(example) {
        if (currentExample === example) return;
        
        currentExample = example;
        feedbackRevealed = false;
        updateToggleButtons();
        renderContent();
        hideFeedback();
    }
    
    // Update active state of toggle buttons
    function updateToggleButtons() {
        // Example buttons
        document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${currentExample}-btn`).classList.add('active');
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
            // Check if this text has both green and amber highlights
            const hasGreen = highlights.some(h => h.getAttribute('data-type') === 'green');
            const hasAmber = highlights.some(h => h.getAttribute('data-type') === 'amber');
            
            highlights.forEach(highlight => {
                // If text has both colors, only show green preview
                if (hasGreen && hasAmber) {
                    if (highlight.getAttribute('data-type') === 'green') {
                        highlight.classList.add('preview');
                    }
                    // Amber highlights in conflict are not shown in preview
                } else {
                    // No conflict, show preview for this highlight
                    highlight.classList.add('preview');
                }
            });
        });
    }
    
    // Render the current content
    function renderContent() {
        const data = EXAMPLES_DATA[currentExample];
        const styleData = data[currentStyle];
        
        // Reset active highlight
        activeHighlight = null;
        
        // Render question as text
        document.getElementById('essay-question').textContent = data.question;
        
        // Calculate citation offset: count max justification citation number
        const justificationHighlights = styleData.justification?.highlights || {};
        const justificationOffset = Object.keys(justificationHighlights).length > 0 
            ? Math.max(...Object.keys(justificationHighlights).map(Number)) 
            : 0;
        
        // Render essay text with highlight markers (both justification and feedback highlights)
        // Feedback highlights need to be offset by justification count
        renderEssayText(data.text, styleData.highlights, justificationHighlights, justificationOffset);
        
        // Render feedback with citations (pass offset for continuous numbering)
        renderFeedback(styleData.feedback, styleData.justification, justificationOffset);
        
        // Setup click handlers
        setupCitationHandlers();
        
        // Setup grade adjustment buttons
        setupGradeButtons();
    }
    
    // Setup grade adjustment button handlers
    function setupGradeButtons() {
        const gradeUp = document.getElementById('grade-up');
        const gradeDown = document.getElementById('grade-down');
        const gradeDisplay = document.getElementById('grade-display');
        
        if (gradeUp && gradeDown && gradeDisplay) {
            gradeUp.addEventListener('click', () => {
                if (currentGrade < 10) {
                    currentGrade++;
                    gradeDisplay.textContent = currentGrade;
                }
            });
            
            gradeDown.addEventListener('click', () => {
                if (currentGrade > 1) {
                    currentGrade--;
                    gradeDisplay.textContent = currentGrade;
                }
            });
        }
    }
    
    // Render essay text and prepare highlights
    // justificationHighlights: highlights for justification section
    // feedbackOffset: number to add to feedback highlight IDs for continuous numbering
    function renderEssayText(text, highlights, justificationHighlights = {}, feedbackOffset = 0) {
        const essayContent = document.getElementById('essay-content');
        
        // Build HTML with hidden highlights
        let processedText = text;
        
        // Flatten highlights and sort by length (longest first) to avoid nested replacements
        const flatHighlights = [];
        
        // Add justification highlights (use original numbers 1, 2, 3...)
        Object.entries(justificationHighlights).forEach(([id, highlightArray]) => {
            highlightArray.forEach(highlight => {
                flatHighlights.push({ id: id, ...highlight });
            });
        });
        
        // Add feedback highlights (no offset, use original numbers)
        Object.entries(highlights).forEach(([id, highlightArray]) => {
            highlightArray.forEach(highlight => {
                flatHighlights.push({ id, ...highlight });
            });
        });
        
        flatHighlights.sort((a, b) => b.text.length - a.text.length);
        
        // Mark each highlight location
        flatHighlights.forEach(highlight => {
            // Create a regex that handles special characters and is case-insensitive
            const escapedText = escapeRegex(highlight.text);
            const regex = new RegExp(`(${escapedText})`, 'i');
            
            // Only replace the first occurrence to avoid duplicates
            if (regex.test(processedText)) {
                let commentAttr = '';
                if (highlight.comment) {
                    // Use base64 encoding to avoid any quote/escape issues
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
    
    // Current grade for adjustment
    let currentGrade = 5;
    
    // Render feedback with citation circles
    // feedbackOffset: number to add to feedback citation IDs for continuous numbering
    function renderFeedback(feedbackSections, justification, feedbackOffset = 0) {
        const feedbackContent = document.getElementById('feedback-content');
        
        let html = '';
        
        // Render justification at the top if present
        if (justification) {
            currentGrade = justification.grade || 5;
            
            html += '<div class="justification-section mb-5 pb-4 border-b border-gray-200">';
            
            // Grade row
            html += '<div class="flex items-center gap-3 mb-3">';
            html += '<span class="text-2xl font-bold text-gray-900">Grade:</span>';
            html += '<span id="grade-display" class="text-4xl font-bold text-gray-900">' + currentGrade + '</span>';
            html += '<div class="flex flex-col text-gray-400 text-sm leading-none">';
            html += '<span id="grade-up" class="grade-adjust-btn">∧</span>';
            html += '<span id="grade-down" class="grade-adjust-btn">∨</span>';
            html += '</div>';
            html += '</div>';
            
            // Justification label with tooltip
            html += '<div class="flex items-center gap-1 mb-1">';
            html += '<span class="text-sm text-gray-700">Edexia justification thinks...</span>';
            html += '<span class="justification-tooltip-trigger inline-flex items-center justify-center w-5 h-5 rounded-full bg-green-500 text-white text-xs font-bold cursor-help" title="' + escapeHtml(justification.reasoning || 'This is Edexia\'s thought process of deriving the grade, which is not provided to the student.') + '">?</span>';
            html += '</div>';
            html += '<p class="text-xs text-gray-400 mb-2 italic">Tip: (This isn\'t shown to the student)</p>';
            
            // Justification content - strip citation tags but keep text styling
            const justificationText = (justification.text || '')
                .replace(/<cite data-cite="\d+" data-type="(green|amber)"><\/cite>/g, '') // Remove empty cite tags
                .replace(/<cite data-cite="\d+" data-type="green">(.*?)<\/cite>/g, '<span class="citation-text-green">$1</span>') // Keep green text
                .replace(/<cite data-cite="\d+" data-type="amber">(.*?)<\/cite>/g, '<span class="citation-text-amber">$1</span>'); // Keep amber text
            html += '<div class="text-sm text-gray-800 leading-relaxed justification-content">' + justificationText + '</div>';
            
            html += '</div>';
        }
        
        // Add Feedback header
        html += '<h3 class="text-lg font-bold text-gray-900 mb-4">Feedback</h3>';
        
        feedbackSections.forEach((section, index) => {
            html += '<div class="feedback-subsection mb-4">';
            
            if (section.subtitle) {
                html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
            }
            
            if (section.title) {
                html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
            }
            
            // Process content to convert <cite> tags to citation circles (no offset)
            const processedContent = processCiteTags(section.content, '', 0);
            html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text">${processedContent}</div>`;
            
            html += '</div>';
        });
        
        feedbackContent.innerHTML = html;
    }
    
    // Process <cite> tags into citation circles
    // prefix: optional prefix for citation IDs (e.g., 'j' for justification) - deprecated, kept for compatibility
    // offset: number to add to citation IDs for continuous numbering
    function processCiteTags(content, prefix = '', offset = 0) {
        // Check if content has any <cite> tags or color spans - if not, return as-is without wrapping in divs
        if (!/<cite/.test(content) && !/<span class="text-/.test(content)) {
            return content;
        }
        
        // Split content into lines (bullet points)
        const lines = content.split('\n');
        
        const processedLines = lines.map(line => {
            if (!line.trim()) return '';
            
            // Detect if line contains green or amber citations
            const hasGreen = /<cite data-cite="\d+" data-type="green">/.test(line);
            const hasAmber = /<cite data-cite="\d+" data-type="amber">/.test(line);
            
            // Detect if line has colored span (for text coloring or non-citation colors)
            const hasGreenSpan = /<span class="(text-green|citation-text-green)">/.test(line);
            const hasAmberSpan = /<span class="(text-amber|citation-text-amber)">/.test(line);
            
            // Replace cite tags with citation circles (empty cite tags for circles at end)
            let processedLine = line.replace(/<cite data-cite="(\d+)" data-type="(green|amber)">(.*?)<\/cite>/g, 
                (match, citeId, type, text) => {
                    const color = type === 'green' ? 'bg-emerald-500' : 'bg-amber-500';
                    const displayId = Number(citeId) + offset;
                    const dataId = String(displayId); // ID used for highlight matching
                    if (text === '') {
                        // Empty cite tag = just the circle
                        return `<span class="citation-circle ${color}" data-cite="${dataId}" data-type="${type}">${displayId}</span>`;
                    } else {
                        // Has text = text + circle
                        const textColor = type === 'green' ? 'citation-text-green' : 'citation-text-amber';
                        return `<span class="citation-wrapper ${textColor}">${text} <span class="citation-circle ${color}" data-cite="${dataId}" data-type="${type}">${displayId}</span></span>`;
                    }
                }
            );
            
            // Wrap line with appropriate color class only for Style B (when content starts with " - ")
            if (line.startsWith(' - ')) {
                if (hasGreen || hasGreenSpan) {
                    return `<div class="feedback-point feedback-positive">${processedLine}</div>`;
                } else if (hasAmber || hasAmberSpan) {
                    return `<div class="feedback-point feedback-constructive">${processedLine}</div>`;
                }
            }
            
            // For Style A or lines without citations, no color wrapping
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
                const citeId = citation.getAttribute('data-cite');
                toggleHighlight(citeId);
            });
        });
        
        highlights.forEach(highlight => {
            highlight.addEventListener('click', (e) => {
                e.stopPropagation();
                const highlightId = highlight.getAttribute('data-highlight');
                toggleHighlight(highlightId);
            });
        });
        
        // Click outside to deactivate
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.citation-circle') && !e.target.closest('.essay-highlight')) {
                deactivateHighlight();
            }
        });
        
        // ESC key to deactivate
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                deactivateHighlight();
            }
        });
    }
    
    // Toggle highlight visibility
    function toggleHighlight(highlightId) {
        // If clicking the same highlight, deactivate it
        if (activeHighlight === highlightId) {
            deactivateHighlight();
            return;
        }
        
        // Deactivate current highlight
        deactivateHighlight();
        
        // Remove ALL preview highlights when activating
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('preview');
        });
        
        // Activate all highlights with this ID
        const highlights = document.querySelectorAll(`.essay-highlight[data-highlight="${highlightId}"]`);
        const citation = document.querySelector(`.citation-circle[data-cite="${highlightId}"]`);
        
        if (highlights.length > 0) {
            // Create all bubbles first
            const bubblesToPosition = [];
            
            highlights.forEach(highlight => {
                const type = highlight.getAttribute('data-type');
                const encodedComment = highlight.getAttribute('data-comment-encoded');
                
                highlight.classList.add('active');
                highlight.classList.add(type === 'green' ? 'highlight-green' : 'highlight-amber');
                
                // Create and add speech bubble only if comment exists
                if (encodedComment) {
                    const bubble = document.createElement('div');
                    bubble.className = `highlight-bubble ${type === 'green' ? 'bubble-green' : 'bubble-amber'}`;
                    // Decode from base64
                    const decodedString = decodeURIComponent(escape(atob(encodedComment)));
                    bubble.textContent = decodedString;
                    
                    // Add wider class for long text to prevent tall skinny bubbles
                    if (decodedString.length > 60) {
                        bubble.classList.add('bubble-long-text');
                    }
                    
                    highlight.appendChild(bubble);
                    bubblesToPosition.push({ bubble, highlight });
                }
            });
            
            // Position bubbles sequentially so collision detection works
            if (bubblesToPosition.length > 0) {
                // Use a chain of requestAnimationFrame calls for synchronous positioning
                let index = 0;
                const positionNext = () => {
                    if (index < bubblesToPosition.length) {
                        positionBubble(bubblesToPosition[index].bubble, bubblesToPosition[index].highlight);
                        index++;
                        // Wait two frames to ensure previous bubble is fully positioned
                        requestAnimationFrame(() => {
                            requestAnimationFrame(positionNext);
                        });
                    }
                };
                positionNext();
            }
            
            // Scroll first highlight into view
            highlights[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        if (citation) {
            citation.classList.add('active');
            
            // Also activate adjacent citation with same number
            const adjacentCitation = citation.nextElementSibling;
            if (adjacentCitation && 
                adjacentCitation.classList.contains('citation-circle') && 
                adjacentCitation.getAttribute('data-cite') === highlightId) {
                adjacentCitation.classList.add('active');
            }
            
            const previousCitation = citation.previousElementSibling;
            if (previousCitation && 
                previousCitation.classList.contains('citation-circle') && 
                previousCitation.getAttribute('data-cite') === highlightId) {
                previousCitation.classList.add('active');
            }
        }
        
        activeHighlight = highlightId;
    }
    
    // Position bubble to avoid collisions with other bubbles and highlights
    function positionBubble(bubble, highlight) {
        // For multi-line highlights, we want to anchor to the FIRST line of text
        const clientRects = Array.from(highlight.getClientRects());
        let highlightRect = highlight.getBoundingClientRect();

        if (clientRects.length > 0) {
            // Find the rectangle with the lowest 'top' value (the first line)
            // This ensures we always point to the start of the highlight,
            // even if it wraps from the right side of one line to the left of the next.
            highlightRect = clientRects.reduce((prev, curr) => 
                (curr.top < prev.top) ? curr : prev
            );
        }
        
        // Make bubble visible but off-screen first to measure it
        bubble.style.visibility = 'hidden';
        bubble.style.display = 'block';
        bubble.classList.add('positioned');
        
        // Force reflow to get accurate dimensions
        void bubble.offsetHeight;
        const bubbleWidth = bubble.offsetWidth;
        const bubbleHeight = bubble.offsetHeight;
        
        // Get essay column boundaries
        const essayColumn = document.querySelector('.essay-column');
        const essayRect = essayColumn ? essayColumn.getBoundingClientRect() : null;
        
        // Calculate candidate positions (as absolute screen coordinates)
        // Arrow height is ~8px, plus extra padding for visual clarity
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
        
        // Test each position mathematically (no CSS changes needed)
        positions.forEach(pos => {
            // Create a virtual rect for this position
            const virtualRect = {
                left: pos.left,
                top: pos.top,
                right: pos.left + bubbleWidth,
                bottom: pos.top + bubbleHeight,
                width: bubbleWidth,
                height: bubbleHeight
            };
            
            let collisionArea = 0;
            
            // Check collision with other bubbles
            document.querySelectorAll('.highlight-bubble.positioned').forEach(otherBubble => {
                if (otherBubble !== bubble) {
                    const otherRect = otherBubble.getBoundingClientRect();
                    collisionArea += getCollisionArea(virtualRect, otherRect) * 50;
                }
            });
            
            // Check collision with active highlights (add margin buffer to avoid close calls)
            const highlightMargin = 12; // Extra buffer around highlights
            document.querySelectorAll('.essay-highlight.active').forEach(otherHighlight => {
                if (otherHighlight !== highlight) {
                    const rects = otherHighlight.getClientRects();
                    for (const rect of rects) {
                        // Expand the highlight rect by margin to create buffer zone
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
            
            // Check boundary violations
            if (essayRect) {
                const buffer = 8;
                if (virtualRect.left < essayRect.left + buffer) {
                    collisionArea += 5000;
                }
                if (virtualRect.right > essayRect.right - buffer) {
                    collisionArea += 5000;
                }
                if (virtualRect.top < essayRect.top + buffer) {
                    collisionArea += 5000;
                }
            }
            
            // Score includes priority preference
            const score = collisionArea + (pos.priority * 20);
            
            if (score < minCollisionScore) {
                minCollisionScore = score;
                bestPosition = pos;
            }
        });
        
        // Apply the best position using fixed positioning
        // Use fixed so it stays in place while we calculate, but we'll update on scroll
        bubble.style.position = 'fixed';
        bubble.style.left = bestPosition.left + 'px';
        bubble.style.top = bestPosition.top + 'px';
        bubble.style.transform = 'none'; // Override any CSS transforms
        
        // Store the offset from the FULL highlight rect for consistent scroll updates
        // even if we anchored to the first line initially
        const fullRectForOffset = highlight.getBoundingClientRect();
        bubble.dataset.offsetX = bestPosition.left - fullRectForOffset.left;
        bubble.dataset.offsetY = bestPosition.top - fullRectForOffset.top;
        
        // Set arrow direction based on position name
        bubble.classList.remove('bubble-pos-top-center', 'bubble-pos-top-left', 'bubble-pos-top-right', 'bubble-pos-bottom-center');
        bubble.classList.add('bubble-pos-' + bestPosition.name);
        
        // Make visible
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
    
    // Add scroll listener to update bubble positions
    // The essay column scrolls, not the window
    function attachScrollListener() {
        const essayColumn = document.querySelector('.essay-column');
        if (essayColumn) {
            essayColumn.addEventListener('scroll', () => {
                requestAnimationFrame(updateBubblePositionsOnScroll);
            }, { passive: true });
        }
        // Also listen to window scroll as fallback
        window.addEventListener('scroll', () => {
            requestAnimationFrame(updateBubblePositionsOnScroll);
        }, { passive: true });
    }
    
    // Attach scroll listener after DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', attachScrollListener);
    } else {
        attachScrollListener();
    }
    
    // Calculate intersection area between two rectangles
    function getCollisionArea(rect1, rect2) {
        const xOverlap = Math.max(0, Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left));
        const yOverlap = Math.max(0, Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top));
        return xOverlap * yOverlap;
    }
    
    // Deactivate all highlights
    function deactivateHighlight() {
        document.querySelectorAll('.essay-highlight').forEach(h => {
            h.classList.remove('active', 'highlight-green', 'highlight-amber');
            // Remove speech bubble if it exists
            const bubble = h.querySelector('.highlight-bubble');
            if (bubble) {
                bubble.remove();
            }
        });
        
        // Restore ALL preview highlights if feedback is revealed
        if (feedbackRevealed) {
            applyPreviewHighlights();
        }
        
        document.querySelectorAll('.citation-circle').forEach(c => {
            c.classList.remove('active');
        });
        
        activeHighlight = null;
    }
    
    // Escape HTML special characters for attributes
    function escapeHtml(string) {
        const div = document.createElement('div');
        div.textContent = string;
        return div.innerHTML;
    }
    
    // Escape regex special characters
    function escapeRegex(string) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    
    // Initialize on load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

