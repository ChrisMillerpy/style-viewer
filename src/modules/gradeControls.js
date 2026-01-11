/**
 * Grade Controls Module
 * Handles grade adjustment buttons and comparison display
 */

import {
    getAiSuggestedFinalGrade, getAiSuggestedSacGrade,
    getTeacherFinalGrade, setTeacherFinalGrade,
    getTeacherSacGrade, setTeacherSacGrade
} from '../state/appState.js';
import { 
    saveTeacherGrade, getTeacherGrades
} from '../state/editState.js';
import { revealAiGrades } from './exampleLoader.js';
import { openSacRubricModal, openFinalRubricModal } from './rubricModal.js';

// ============= GRADE CONTROLS (POST-REVEAL) =============

/**
 * Setup grade adjustment button handlers
 */
export function setupGradeButtons() {
    // Get current grades - null means not entered yet
    const savedGrades = getTeacherGrades();
    let currentFinal = savedGrades?.finalGrade ?? getTeacherFinalGrade();
    let currentSac = savedGrades?.sacGrade ?? getTeacherSacGrade();
    
    // Update state (keep null if not set)
    if (currentFinal !== null && currentFinal !== undefined) {
        setTeacherFinalGrade(currentFinal);
    }
    if (currentSac !== null && currentSac !== undefined) {
        setTeacherSacGrade(currentSac);
    }
    
    // Final grade buttons
    const finalUp = document.getElementById('grade-final-up');
    const finalDown = document.getElementById('grade-final-down');
    const finalDisplay = document.getElementById('grade-final-display');
    
    if (finalUp && finalDown && finalDisplay) {
        // Helper to show/hide +/- buttons and placeholder
        const updateFinalButtonsVisibility = (hasGrade) => {
            const placeholder = finalDisplay.parentElement?.querySelector('.grade-placeholder');
            if (hasGrade) {
                finalUp.classList.remove('hidden');
                finalDown.classList.remove('hidden');
                finalDown.disabled = false;
                if (placeholder) placeholder.classList.add('hidden');
            } else {
                finalUp.classList.add('hidden');
                finalDown.classList.add('hidden');
                if (placeholder) placeholder.classList.remove('hidden');
            }
        };
        
        finalUp.onclick = () => {
            let grade = getTeacherFinalGrade();
            // If empty, start at 1
            if (grade === null || grade === undefined) {
                grade = 1;
            } else if (grade < 10) {
                grade++;
            } else {
                return; // Already at max
            }
            setTeacherFinalGrade(grade);
            finalDisplay.textContent = grade;
            finalDisplay.classList.remove('grade-empty');
            updateFinalButtonsVisibility(true);
            saveTeacherGrade('final', grade);
            updateGradeComparison();
            // Enable reveal button
            const revealBtn = document.getElementById('reveal-final-grade-btn');
            if (revealBtn) revealBtn.disabled = false;
        };
        
        finalDown.onclick = () => {
            let grade = getTeacherFinalGrade();
            if (grade === null || grade === undefined) return; // Can't decrease empty
            if (grade > 1) {
                grade--;
                setTeacherFinalGrade(grade);
                finalDisplay.textContent = grade;
                saveTeacherGrade('final', grade);
                updateGradeComparison();
            }
        };
        
        makeGradeEditable(finalDisplay, 10, (newGrade) => {
            setTeacherFinalGrade(newGrade);
            finalDisplay.textContent = newGrade;
            finalDisplay.classList.remove('grade-empty');
            updateFinalButtonsVisibility(true);
            saveTeacherGrade('final', newGrade);
            updateGradeComparison();
            // Enable reveal button now that a grade is entered
            const revealBtn = document.getElementById('reveal-final-grade-btn');
            if (revealBtn) revealBtn.disabled = false;
        });
    }
    
    // SAC grade buttons
    const sacUp = document.getElementById('grade-sac-up');
    const sacDown = document.getElementById('grade-sac-down');
    const sacDisplay = document.getElementById('grade-sac-display');
    
    if (sacUp && sacDown && sacDisplay) {
        // Helper to show/hide +/- buttons and placeholder
        const updateSacButtonsVisibility = (hasGrade) => {
            const placeholder = sacDisplay.parentElement?.querySelector('.grade-placeholder');
            if (hasGrade) {
                sacUp.classList.remove('hidden');
                sacDown.classList.remove('hidden');
                sacDown.disabled = false;
                if (placeholder) placeholder.classList.add('hidden');
            } else {
                sacUp.classList.add('hidden');
                sacDown.classList.add('hidden');
                if (placeholder) placeholder.classList.remove('hidden');
            }
        };
        
        sacUp.onclick = () => {
            let grade = getTeacherSacGrade();
            // If empty, start at 1
            if (grade === null || grade === undefined) {
                grade = 1;
            } else if (grade < 40) {
                grade++;
            } else {
                return; // Already at max
            }
            setTeacherSacGrade(grade);
            sacDisplay.textContent = grade;
            sacDisplay.classList.remove('grade-empty');
            updateSacButtonsVisibility(true);
            saveTeacherGrade('sac', grade);
            updateGradeComparison();
            // Enable reveal button
            const revealBtn = document.getElementById('reveal-sac-grade-btn');
            if (revealBtn) revealBtn.disabled = false;
        };
        
        sacDown.onclick = () => {
            let grade = getTeacherSacGrade();
            if (grade === null || grade === undefined) return; // Can't decrease empty
            if (grade > 1) {
                grade--;
                setTeacherSacGrade(grade);
                sacDisplay.textContent = grade;
                saveTeacherGrade('sac', grade);
                updateGradeComparison();
            }
        };
        
        makeGradeEditable(sacDisplay, 40, (newGrade) => {
            setTeacherSacGrade(newGrade);
            sacDisplay.textContent = newGrade;
            sacDisplay.classList.remove('grade-empty');
            updateSacButtonsVisibility(true);
            saveTeacherGrade('sac', newGrade);
            updateGradeComparison();
            // Enable reveal button now that a grade is entered
            const revealBtn = document.getElementById('reveal-sac-grade-btn');
            if (revealBtn) revealBtn.disabled = false;
        });
    }
    
    // Rubric button handlers
    const sacRubricBtn = document.getElementById('rubric-btn');
    if (sacRubricBtn) {
        sacRubricBtn.addEventListener('click', openSacRubricModal);
    }
    
    const finalRubricBtn = document.getElementById('rubric-btn-final');
    if (finalRubricBtn) {
        finalRubricBtn.addEventListener('click', openFinalRubricModal);
    }
    
    // Reveal AI grade buttons
    const revealFinalBtn = document.getElementById('reveal-final-grade-btn');
    const revealSacBtn = document.getElementById('reveal-sac-grade-btn');
    
    if (revealFinalBtn) {
        revealFinalBtn.addEventListener('click', () => {
            revealAiGrades();
        });
    }
    
    if (revealSacBtn) {
        revealSacBtn.addEventListener('click', () => {
            revealAiGrades();
        });
    }
}

/**
 * Make a grade display element editable on click
 * Click handler is on the parent .grade-value-area so the whole area is clickable
 * The "/10" or "/40" stays visible while editing
 */
function makeGradeEditable(element, maxGrade, onUpdate) {
    // Get the parent container that should be clickable
    const clickArea = element.closest('.grade-value-area') || element.parentElement;
    clickArea.style.cursor = 'pointer';
    
    clickArea.addEventListener('click', (e) => {
        // Don't trigger if clicking on an existing input
        if (e.target.tagName === 'INPUT') return;
        
        const currentText = element.textContent;
        const currentValue = currentText === '-' || currentText === '' ? '' : parseInt(currentText);
        const input = document.createElement('input');
        input.type = 'number';
        input.min = '1';
        input.max = maxGrade.toString();
        input.value = currentValue || '';
        input.placeholder = '–';
        input.className = 'grade-edit-input';
        
        // Only hide the number and placeholder, keep denominator visible
        const placeholder = clickArea.querySelector('.grade-placeholder');
        
        element.style.display = 'none';
        if (placeholder) placeholder.style.display = 'none';
        
        // Insert input before the denominator (so it shows as "[ input ] /10")
        const denominator = clickArea.querySelector('.grade-denominator');
        if (denominator) {
            clickArea.insertBefore(input, denominator);
        } else {
            clickArea.insertBefore(input, clickArea.firstChild);
        }
        
        input.focus();
        input.select();
        
        const finishEditing = () => {
            let newValue = parseInt(input.value);
            input.remove();
            
            // Restore display elements
            element.style.display = '';
            if (placeholder) placeholder.style.display = '';
            
            if (isNaN(newValue) || newValue < 1) {
                // If empty/invalid, don't save
                return;
            }
            if (newValue > maxGrade) newValue = maxGrade;
            
            onUpdate(newValue);
        };
        
        input.addEventListener('blur', finishEditing);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                finishEditing();
            }
            if (e.key === 'Escape') {
                input.remove();
                element.style.display = '';
                if (placeholder) placeholder.style.display = '';
            }
        });
    });
}

// ============= GRADE COMPARISON =============

/**
 * Update grade comparison UI when grade changes
 */
export function updateGradeComparison() {
    const currentFinal = getTeacherFinalGrade() ?? 5;
    const currentSac = getTeacherSacGrade() ?? 20;
    const aiSuggestedFinal = getAiSuggestedFinalGrade();
    const aiSuggestedSac = getAiSuggestedSacGrade();
    
    // Update Final grade comparison
    const finalDiff = Math.abs(currentFinal - aiSuggestedFinal);
    const finalSuggestion = document.getElementById('edexia-final-suggestion');
    
    if (finalSuggestion) {
        finalSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (finalDiff === 0) finalSuggestion.classList.add('diff-match');
        else if (finalDiff <= 2) finalSuggestion.classList.add('diff-close');
        else finalSuggestion.classList.add('diff-far');
    }
    
    // Update SAC grade comparison
    const sacDiff = Math.abs(currentSac - aiSuggestedSac);
    const sacSuggestion = document.getElementById('edexia-sac-suggestion');
    
    if (sacSuggestion) {
        sacSuggestion.classList.remove('diff-match', 'diff-close', 'diff-far');
        if (sacDiff === 0) sacSuggestion.classList.add('diff-match');
        else if (sacDiff <= 5) sacSuggestion.classList.add('diff-close');
        else sacSuggestion.classList.add('diff-far');
    }
}
