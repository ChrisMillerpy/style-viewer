/**
 * Chip Editing Module
 * Handles editing feedback chips and content sections
 */

import { saveFeedbackEdit, saveContentEdit } from '../state/editState.js';

// ============= CHIP EDITING =============

/**
 * Enter edit mode for a feedback chip
 * @param {HTMLElement} chip - The chip element
 */
export function enterEditMode(chip) {
    const textSpan = chip.querySelector('.feedback-chip-text');
    const editBtn = chip.querySelector('.feedback-chip-edit');
    if (!textSpan) return;
    
    const citeId = chip.getAttribute('data-cite');
    const currentText = textSpan.textContent;
    chip.classList.add('editing');
    
    textSpan.style.display = 'none';
    if (editBtn) editBtn.style.display = 'none';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'feedback-chip-input';
    input.value = currentText;
    
    const saveBtn = document.createElement('button');
    saveBtn.className = 'feedback-chip-save';
    saveBtn.innerHTML = '✓';
    saveBtn.title = 'Save';
    
    textSpan.parentNode.insertBefore(input, textSpan);
    textSpan.parentNode.insertBefore(saveBtn, textSpan);
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
    
    const saveEdit = () => {
        const newText = input.value.trim();
        if (newText) {
            textSpan.textContent = newText;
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

/**
 * Exit edit mode for a chip
 * @param {HTMLElement} chip - The chip element
 * @param {HTMLElement} input - The input element
 * @param {HTMLElement} saveBtn - The save button
 */
function exitEditMode(chip, input, saveBtn) {
    const textSpan = chip.querySelector('.feedback-chip-text');
    const editBtn = chip.querySelector('.feedback-chip-edit');
    
    chip.classList.remove('editing');
    if (textSpan) textSpan.style.display = '';
    if (editBtn) editBtn.style.display = '';
    if (input && input.parentNode) input.remove();
    if (saveBtn && saveBtn.parentNode) saveBtn.remove();
}

// ============= CONTENT EDITING =============

/**
 * Enter edit mode for a content section (like Next Steps)
 * @param {HTMLElement} wrapper - The content wrapper element
 * @param {Event} clickEvent - The click event
 */
export function enterContentEditMode(wrapper, clickEvent) {
    const contentDiv = wrapper.querySelector('.feedback-content-text');
    if (!contentDiv || wrapper.classList.contains('editing')) return;
    
    const sectionIndex = wrapper.getAttribute('data-section');
    const currentText = contentDiv.textContent;
    
    // Get cursor position from click
    let cursorPosition = currentText.length;
    if (clickEvent) {
        const range = document.caretRangeFromPoint(clickEvent.clientX, clickEvent.clientY);
        if (range && contentDiv.contains(range.startContainer)) {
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
    
    const computedStyle = window.getComputedStyle(contentDiv);
    const fontSize = computedStyle.fontSize;
    const lineHeight = computedStyle.lineHeight;
    const fontFamily = computedStyle.fontFamily;
    
    contentDiv.style.display = 'none';
    
    const textarea = document.createElement('textarea');
    textarea.className = 'feedback-content-inline-textarea';
    textarea.value = currentText;
    textarea.style.fontSize = fontSize;
    textarea.style.lineHeight = lineHeight;
    textarea.style.fontFamily = fontFamily;
    
    wrapper.insertBefore(textarea, contentDiv);
    
    const autoResize = () => {
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    };
    autoResize();
    textarea.addEventListener('input', autoResize);
    
    textarea.focus();
    textarea.setSelectionRange(cursorPosition, cursorPosition);
    
    const saveAndExit = () => {
        const newText = textarea.value.trim();
        if (newText) {
            contentDiv.textContent = newText;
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

/**
 * Exit edit mode for content section
 * @param {HTMLElement} wrapper - The content wrapper
 * @param {HTMLElement} textarea - The textarea element
 */
function exitContentEditMode(wrapper, textarea) {
    const contentDiv = wrapper.querySelector('.feedback-content-text');
    
    wrapper.classList.remove('editing');
    if (contentDiv) contentDiv.style.display = '';
    if (textarea && textarea.parentNode) textarea.remove();
}

// ============= BUBBLE EDITING =============

/**
 * Enter edit mode for a bubble annotation
 * @param {HTMLElement} bubble - The bubble element
 * @param {HTMLElement} bubbleText - The bubble text element
 * @param {string} citeId - Citation ID
 */
export function enterBubbleEditMode(bubble, bubbleText, citeId) {
    if (bubble.classList.contains('editing')) return;
    
    const currentText = bubbleText.textContent;
    bubble.classList.add('editing');
    
    bubbleText.style.display = 'none';
    const actions = bubble.querySelector('.bubble-actions');
    if (actions) actions.style.display = 'none';
    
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

/**
 * Exit edit mode for bubble
 * @param {HTMLElement} bubble - The bubble element
 * @param {HTMLElement} bubbleText - The bubble text element
 * @param {HTMLElement} editContainer - The edit container
 */
function exitBubbleEditMode(bubble, bubbleText, editContainer) {
    bubble.classList.remove('editing');
    bubbleText.style.display = '';
    const actions = bubble.querySelector('.bubble-actions');
    if (actions) actions.style.display = '';
    if (editContainer && editContainer.parentNode) editContainer.remove();
}

