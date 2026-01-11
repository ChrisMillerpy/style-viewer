/**
 * Export Module
 * Exports feedback data as JSON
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
    getTeacherGrades,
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
        // DEV_MODE: Export for updating source JSON
        exportData = {
            id: currentData.id || currentExample,
            grades: {
                aiSuggested: {
                    finalGrade: getAiSuggestedFinalGrade(),
                    sacGrade: getAiSuggestedSacGrade()
                }
            },
            aiFeedback: currentData.feedback || currentData.aiFeedback || [],
            _exportedAt: new Date().toISOString(),
            _devModeExport: true
        };
        filename = `${currentExample}-annotations.json`;
        console.log('DEV_MODE: Copy to examples/' + currentExample + '/annotations.json');
    } else {
        // Production: Export both AI and teacher versions
        const originalAiFeedback = currentData.aiFeedback || currentData.feedback || [];
        const teacherGrades = getTeacherGrades();
        
        exportData = {
            id: currentData.id || currentExample,
            grades: {
                aiSuggested: {
                    finalGrade: getAiSuggestedFinalGrade(),
                    sacGrade: getAiSuggestedSacGrade()
                },
                teacher: teacherGrades || {
                    finalGrade: null,
                    sacGrade: null,
                    rubricBands: {}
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
