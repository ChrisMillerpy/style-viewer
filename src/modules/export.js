/**
 * Export Module
 * 
 * DEV_MODE: Exports just the feedback (to update source JSON)
 * Production: Exports both aiFeedback and teacherFeedback (for analysis)
 */

import { 
    getCurrentExample, 
    getCurrentData,
    getAiSuggestedFinalGrade,
    getAiSuggestedSacGrade,
    DEV_MODE,
    IS_LOCALHOST
} from '../state/appState.js';
import { 
    getTeacherInitial, 
    getTeacherFinal,
    getTeacherFeedback
} from '../state/editState.js';

function isDevMode() {
    return IS_LOCALHOST && DEV_MODE;
}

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
    
    let exportData;
    let filename;
    
    if (isDevMode()) {
        // DEV_MODE: Export in new format (to update source annotations.json)
        // Uses currentData.feedback which is the live-edited version in DEV_MODE
        exportData = {
            id: currentData.id || currentExample,
            grades: {
                aiSuggested: {
                    finalGrade: getAiSuggestedFinalGrade(),
                    sacGrade: getAiSuggestedSacGrade()
                },
                teacherInitial: null,
                teacherFinal: null
            },
            aiFeedback: currentData.feedback || currentData.aiFeedback || [],
            teacherFeedback: null,
            _exportedAt: new Date().toISOString(),
            _devModeExport: true
        };
        filename = `${currentExample}-annotations.json`;
        console.log('DEV_MODE: Copy to examples/' + currentExample + '/annotations.json');
    } else {
        // Production: Export both versions for analysis
        // Support both new format (aiFeedback) and legacy format (feedback)
        const originalAiFeedback = currentData.aiFeedback || currentData.feedback || [];
        
        exportData = {
            id: currentData.id || currentExample,
            grades: {
                aiSuggested: {
                    finalGrade: getAiSuggestedFinalGrade(),
                    sacGrade: getAiSuggestedSacGrade()
                },
                teacherInitial: getTeacherInitial() || {
                    finalGrade: null, sacGrade: null, rubricBands: {}, timestamp: null
                },
                teacherFinal: getTeacherFinal() || {
                    finalGrade: null, sacGrade: null, rubricBands: {}, timestamp: null
                }
            },
            aiFeedback: originalAiFeedback,
            teacherFeedback: getTeacherFeedback() || originalAiFeedback,
            _exportedAt: new Date().toISOString()
        };
        filename = `${currentExample}-annotations-reviewed.json`;
    }
    
    // Download
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
