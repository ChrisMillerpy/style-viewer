/**
 * Bubbles Module
 * Handles bubble positioning and collision detection
 */

// ============= POSITIONING =============

/**
 * Position bubble to avoid collisions
 * @param {HTMLElement} bubble - The bubble element
 * @param {HTMLElement} highlight - The highlight element
 */
export function positionBubble(bubble, highlight) {
    const clientRects = Array.from(highlight.getClientRects());
    
    let firstRect = highlight.getBoundingClientRect();
    let lastRect = firstRect;
    
    if (clientRects.length > 0) {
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
    const stackOffset = 8;
    
    // Get already positioned bubbles
    const existingBubbles = Array.from(document.querySelectorAll('.highlight-bubble.positioned'))
        .filter(b => b !== bubble)
        .map(b => b.getBoundingClientRect());
    
    // Calculate stacked position
    function getStackedTop(baseTop, isAbove) {
        let adjustedTop = baseTop;
        let iterations = 0;
        const maxIterations = 10;
        
        while (iterations < maxIterations) {
            let hasCollision = false;
            const testRect = {
                left: 0,
                top: adjustedTop,
                right: essayRect ? essayRect.right : 9999,
                bottom: adjustedTop + bubbleHeight
            };
            
            for (const existing of existingBubbles) {
                if (testRect.bottom > existing.top && testRect.top < existing.bottom) {
                    hasCollision = true;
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
    
    // Generate positions
    const basePositions = [
        { name: 'top-center', left: firstRect.left + (firstRect.width / 2) - (bubbleWidth / 2), baseTop: firstRect.top - bubbleHeight - arrowHeight, isAbove: true, priority: 1 },
        { name: 'top-left', left: firstRect.left, baseTop: firstRect.top - bubbleHeight - arrowHeight, isAbove: true, priority: 2 },
        { name: 'top-right', left: firstRect.right - bubbleWidth, baseTop: firstRect.top - bubbleHeight - arrowHeight, isAbove: true, priority: 3 },
        { name: 'bottom-center', left: lastRect.left + (lastRect.width / 2) - (bubbleWidth / 2), baseTop: lastRect.bottom + arrowHeight, isAbove: false, priority: 4 },
        { name: 'bottom-left', left: lastRect.left, baseTop: lastRect.bottom + arrowHeight, isAbove: false, priority: 5 },
        { name: 'bottom-right', left: lastRect.right - bubbleWidth, baseTop: lastRect.bottom + arrowHeight, isAbove: false, priority: 6 }
    ];
    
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
        
        // Penalty for collision with other bubbles
        existingBubbles.forEach(otherRect => {
            const overlap = getCollisionArea(virtualRect, otherRect);
            if (overlap > 0) {
                collisionScore += overlap * 200;
            }
            const tooClose = getCollisionArea(
                { ...virtualRect, left: virtualRect.left - 10, top: virtualRect.top - 10, 
                  right: virtualRect.right + 10, bottom: virtualRect.bottom + 10 },
                otherRect
            );
            if (tooClose > 0 && overlap === 0) {
                collisionScore += 500;
            }
        });
        
        // Penalty for collision with active highlights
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
        
        // Distance penalty
        const distanceFromHighlight = Math.abs(pos.top - pos.baseTop);
        collisionScore += distanceFromHighlight * 2;
        
        // Prefer top positions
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
    
    // Determine arrow class
    const posName = bestPosition.name;
    const isBottom = posName.startsWith('bottom');
    let arrowClass = isBottom ? 'bubble-pos-bottom' : 'bubble-pos-top';
    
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

/**
 * Update bubble positions on scroll
 */
export function updateBubblePositionsOnScroll() {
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

/**
 * Attach scroll listener for bubble repositioning
 */
export function attachScrollListener() {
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

// ============= COLLISION DETECTION =============

/**
 * Calculate collision area between two rects
 * @param {DOMRect} rect1 
 * @param {DOMRect} rect2 
 * @returns {number} - Overlap area
 */
export function getCollisionArea(rect1, rect2) {
    const xOverlap = Math.max(0, Math.min(rect1.right, rect2.right) - Math.max(rect1.left, rect2.left));
    const yOverlap = Math.max(0, Math.min(rect1.bottom, rect2.bottom) - Math.max(rect1.top, rect2.top));
    return xOverlap * yOverlap;
}

