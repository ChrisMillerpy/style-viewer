// Citation and highlight interaction handler
(function() {
    'use strict';
    
    let currentExample = 'example1';
    let currentStyle = 'styleA';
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
        document.getElementById('example2-btn').addEventListener('click', () => {
            switchExample('example2');
        });
        document.getElementById('example3-btn').addEventListener('click', () => {
            switchExample('example3');
        });
        document.getElementById('example66-btn').addEventListener('click', () => {
            switchExample('example66');
        });
        document.getElementById('example67-btn').addEventListener('click', () => {
            switchExample('example67');
        });
        
        // Style toggles
        document.getElementById('styleA-btn').addEventListener('click', () => {
            switchStyle('styleA');
        });
        document.getElementById('styleB-btn').addEventListener('click', () => {
            switchStyle('styleB');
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
    
    // Switch style
    function switchStyle(style) {
        if (currentStyle === style) return;
        
        currentStyle = style;
        updateToggleButtons();
        renderContent();
    }
    
    // Update active state of toggle buttons
    function updateToggleButtons() {
        // Example buttons
        document.querySelectorAll('.example-sidebar-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${currentExample}-btn`).classList.add('active');
        
        // Style buttons
        document.querySelectorAll('.style-toggle').forEach(btn => {
            btn.classList.remove('active');
        });
        document.getElementById(`${currentStyle}-btn`).classList.add('active');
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
        
        // Render essay text with highlight markers
        renderEssayText(data.text, styleData.highlights);
        
        // Render feedback with citations
        renderFeedback(styleData.feedback);
        
        // Setup click handlers
        setupCitationHandlers();
    }
    
    // Render essay text and prepare highlights
    function renderEssayText(text, highlights) {
        const essayContent = document.getElementById('essay-content');
        
        // Build HTML with hidden highlights
        let processedText = text;
        
        // Flatten highlights and sort by length (longest first) to avoid nested replacements
        const flatHighlights = [];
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
                    // Escape single quotes and encode for HTML attribute
                    const escapedComment = highlight.comment
                        .replace(/&/g, '&amp;')
                        .replace(/'/g, '&apos;')
                        .replace(/"/g, '&quot;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;');
                    commentAttr = `data-comment='${escapedComment}'`;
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
    function renderFeedback(feedbackSections) {
        const feedbackContent = document.getElementById('feedback-content');
        
        let html = '';
        feedbackSections.forEach((section, index) => {
            html += '<div class="feedback-subsection mb-4">';
            
            if (section.subtitle) {
                html += `<p class="text-xs text-gray-500 mb-1 font-normal">${section.subtitle}</p>`;
            }
            
            if (section.title) {
                html += `<h4 class="text-sm font-bold text-gray-900 mb-1">${section.title}</h4>`;
            }
            
            // Process content to convert <cite> tags to citation circles
            const processedContent = processCiteTags(section.content);
            html += `<div class="text-sm text-gray-900 leading-relaxed feedback-content-text">${processedContent}</div>`;
            
            html += '</div>';
        });
        
        feedbackContent.innerHTML = html;
    }
    
    // Process <cite> tags into citation circles
    function processCiteTags(content) {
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
            
            // Detect if line has colored span without citation
            const hasGreenSpan = /<span class="text-green">/.test(line);
            const hasAmberSpan = /<span class="text-amber">/.test(line);
            
            // Replace cite tags with citation circles
            let processedLine = line.replace(/<cite data-cite="(\d+)" data-type="(green|amber)">(.*?)<\/cite>/g, 
                (match, citeId, type, text) => {
                    const color = type === 'green' ? 'bg-emerald-500' : 'bg-amber-500';
                    return `<span class="citation-wrapper">${text} <span class="citation-circle ${color}" data-cite="${citeId}" data-type="${type}">${citeId}</span></span>`;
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
            highlights.forEach(highlight => {
                const type = highlight.getAttribute('data-type');
                const comment = highlight.getAttribute('data-comment');
                
                highlight.classList.add('active');
                highlight.classList.add(type === 'green' ? 'highlight-green' : 'highlight-amber');
                
                // Create and add speech bubble only if comment exists
                if (comment) {
                    const bubble = document.createElement('div');
                    bubble.className = `highlight-bubble ${type === 'green' ? 'bubble-green' : 'bubble-amber'}`;
                    // Decode HTML entities properly
                    const parser = new DOMParser();
                    const decodedString = parser.parseFromString(comment, 'text/html').documentElement.textContent;
                    bubble.textContent = decodedString;
                    
                    // Add wider class for long text to prevent tall skinny bubbles
                    if (decodedString.length > 60) {
                        bubble.classList.add('bubble-long-text');
                    }
                    
                    highlight.appendChild(bubble);
                    
                    // Position bubble to avoid collisions
                    positionBubble(bubble, highlight);
                }
            });
            
            // Scroll first highlight into view
            highlights[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        if (citation) {
            citation.classList.add('active');
        }
        
        activeHighlight = highlightId;
    }
    
    // Position bubble to avoid collisions with other bubbles and highlights
    function positionBubble(bubble, highlight) {
        // Wait for next frame to ensure bubble is rendered
        requestAnimationFrame(() => {
            const positions = [
                { class: 'bubble-pos-top-center', priority: 1, isTop: true },
                { class: 'bubble-pos-top-left', priority: 2, isTop: true },
                { class: 'bubble-pos-top-right', priority: 3, isTop: true },
                { class: 'bubble-pos-bottom-center', priority: 4, isTop: false }
            ];
            
            let bestPosition = positions[0];
            let minCollisionScore = Infinity;
            let topPositionResults = [];
            
            // Try each position and find the one with least collision
            positions.forEach(pos => {
                // Apply position class temporarily
                bubble.className = bubble.className.replace(/bubble-pos-\S+/g, '').replace('positioned', '').trim();
                const baseClass = bubble.className;
                bubble.className = `${baseClass} ${pos.class}`.trim();
                
                const collisionArea = calculateCollisionArea(bubble);
                
                // Store results for top positions
                if (pos.isTop) {
                    topPositionResults.push({ pos, collisionArea });
                }
                
                // Prefer positions with less collision, but also consider priority
                const score = collisionArea + (pos.priority * 50);
                
                if (score < minCollisionScore) {
                    minCollisionScore = score;
                    bestPosition = pos;
                }
            });
            
            // If all top positions have significant collisions (> 500px²), prefer bottom
            const allTopPositionsCollide = topPositionResults.every(result => result.collisionArea > 500);
            if (allTopPositionsCollide) {
                bestPosition = positions[3]; // Use bottom-center
            }
            
            // Apply best position and make visible
            bubble.className = bubble.className.replace(/bubble-pos-\S+/g, '').replace('positioned', '').trim();
            const baseClass = bubble.className;
            bubble.className = `${baseClass} ${bestPosition.class} positioned`.trim();
        });
    }
    
    // Calculate total collision area with other elements
    function calculateCollisionArea(bubble) {
        const bubbleRect = bubble.getBoundingClientRect();
        let totalCollisionArea = 0;
        
        // Get essay column boundaries
        const essayColumn = document.querySelector('.essay-column');
        const essayRect = essayColumn ? essayColumn.getBoundingClientRect() : null;
        
        // Check collision with other bubbles
        document.querySelectorAll('.highlight-bubble').forEach(otherBubble => {
            if (otherBubble !== bubble) {
                const otherRect = otherBubble.getBoundingClientRect();
                const collision = getCollisionArea(bubbleRect, otherRect);
                totalCollisionArea += collision;
            }
        });
        
        // Check collision with other highlights (but not parent)
        document.querySelectorAll('.essay-highlight.active').forEach(otherHighlight => {
            if (otherHighlight !== bubble.parentElement) {
                const otherRect = otherHighlight.getBoundingClientRect();
                const collision = getCollisionArea(bubbleRect, otherRect);
                totalCollisionArea += collision;
            }
        });
        
        // Penalize if bubble goes outside essay column boundaries
        if (essayRect) {
            if (bubbleRect.left < essayRect.left) {
                totalCollisionArea += Math.abs(bubbleRect.left - essayRect.left) * bubbleRect.height * 2;
            }
            if (bubbleRect.right > essayRect.right) {
                totalCollisionArea += (bubbleRect.right - essayRect.right) * bubbleRect.height * 2;
            }
            if (bubbleRect.top < essayRect.top) {
                totalCollisionArea += Math.abs(bubbleRect.top - essayRect.top) * bubbleRect.width * 2;
            }
        }
        
        // Also check viewport boundaries (backup)
        const viewportWidth = window.innerWidth;
        if (bubbleRect.left < 0) {
            totalCollisionArea += Math.abs(bubbleRect.left) * bubbleRect.height;
        }
        if (bubbleRect.right > viewportWidth) {
            totalCollisionArea += (bubbleRect.right - viewportWidth) * bubbleRect.height;
        }
        
        return totalCollisionArea;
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

