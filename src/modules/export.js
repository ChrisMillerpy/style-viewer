/**
 * Export Module
 * Handles exporting annotations as JSON
 */

import { 
    getCurrentExample, 
    getCurrentData,
    getEdexiaFinalGrade,
    getEdexiaSacGrade,
    getCurrentFinalGrade,
    getCurrentSacGrade
} from '../state/appState.js';
import { editState } from '../state/editState.js';

/**
 * Export annotations as JSON file
 */
export function exportAnnotations() {
    const currentData = getCurrentData();
    const currentExample = getCurrentExample();
    
    if (!currentData) {
        alert('No data loaded to export');
        return;
    }
    
    // Build export data by merging original with edits
    const exportData = JSON.parse(JSON.stringify(currentData));
    
    // Export both AI suggested grades and teacher grades
    // AI grades stay as originally loaded (from suggestedFinalGrade or finalGrade)
    const aiGradeFinal = getEdexiaFinalGrade();
    const aiGradeSac = getEdexiaSacGrade();
    
    // Teacher grades are the current adjustable values
    const teacherGradeFinal = getCurrentFinalGrade();
    const teacherGradeSac = getCurrentSacGrade();
    
    // Store AI suggestions (using new preferred field names)
    exportData.suggestedFinalGrade = aiGradeFinal;
    exportData.suggestedSacGrade = aiGradeSac;
    
    // Store teacher grades
    exportData.teacherFinalGrade = teacherGradeFinal;
    exportData.teacherSacGrade = teacherGradeSac;
    
    // Keep legacy fields for backwards compatibility
    exportData.finalGrade = aiGradeFinal;
    exportData.sacGrade = aiGradeSac;
    
    // Update justification if it exists
    if (exportData.justification) {
        exportData.justification.finalGrade = aiGradeFinal;
        exportData.justification.sacGrade = aiGradeSac;
    }
    
    // Apply rubric band edits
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
            if (exportData.highlights && exportData.highlights[citeId]) {
                exportData.highlights[citeId].forEach(h => {
                    if (edit.comment !== undefined) h.comment = edit.comment;
                });
            }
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
    
    // Remove deleted feedback
    if (editState.deletedFeedback && editState.deletedFeedback.length > 0) {
        if (exportData.feedback) {
            exportData.feedback.forEach(section => {
                if (section.points) {
                    section.points = section.points.filter(point => 
                        !editState.deletedFeedback.includes(String(point.citeId))
                    );
                }
            });
        }
        if (exportData.highlights) {
            editState.deletedFeedback.forEach(citeId => {
                delete exportData.highlights[citeId];
            });
        }
    }
    
    // Add custom feedback chips
    if (editState.customFeedback && editState.customFeedback[currentExample]) {
        Object.entries(editState.customFeedback[currentExample]).forEach(([sectionIndex, customItems]) => {
            const section = exportData.feedback && exportData.feedback[parseInt(sectionIndex)];
            if (section) {
                if (!section.points) section.points = [];
                customItems.forEach(item => {
                    section.points.push({
                        text: item.text,
                        type: item.type || 'amber',
                        highlights: []
                    });
                });
            }
        });
    }
    
    // Merge citation additions
    if (editState.citationAdds && editState.citationAdds[currentExample]) {
        Object.entries(editState.citationAdds[currentExample]).forEach(([citeId, citations]) => {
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
    
    // Remove deleted citations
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
    
    // Apply content edits
    if (editState.contentEdits && editState.contentEdits[currentExample]) {
        Object.entries(editState.contentEdits[currentExample]).forEach(([sectionIndex, newContent]) => {
            const section = exportData.feedback && exportData.feedback[parseInt(sectionIndex)];
            if (section && section.content !== undefined) {
                section.content = newContent;
            }
        });
    }
    
    // Add metadata
    exportData._exportedAt = new Date().toISOString();
    
    // Download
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

