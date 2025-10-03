// MDX Clone - Interactive JavaScript
// Handles editable content, local storage, and enhancements

(function() {
    'use strict';

    // Configuration
    const STORAGE_KEY = 'mdx_clone_content';
    const SAVE_DELAY = 1000; // Auto-save delay in milliseconds

    // State management
    let saveTimeout = null;
    let hasUnsavedChanges = false;

    // Initialize the application
    function init() {
        setupEditableElements();
        loadSavedContent();
        setupAutoSave();
        setupKeyboardShortcuts();
        addEditIndicators();
        setupCodeEditor();
    }

    // Setup all editable elements
    function setupEditableElements() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        
        editableElements.forEach(element => {
            // Store original content as data attribute
            element.dataset.original = element.innerHTML;
            
            // Add event listeners
            element.addEventListener('input', handleInput);
            element.addEventListener('paste', handlePaste);
            element.addEventListener('focus', handleFocus);
            element.addEventListener('blur', handleBlur);
        });
    }

    // Handle input events
    function handleInput(e) {
        hasUnsavedChanges = true;
        scheduleAutoSave();
        updateEditIndicator('Editing...');
    }

    // Handle paste events - clean up pasted content
    function handlePaste(e) {
        e.preventDefault();
        
        // Get plain text from clipboard
        const text = (e.clipboardData || window.clipboardData).getData('text/plain');
        
        // Insert text at cursor position
        const selection = window.getSelection();
        if (!selection.rangeCount) return;
        
        selection.deleteFromDocument();
        selection.getRangeAt(0).insertNode(document.createTextNode(text));
        selection.collapseToEnd();
        
        // Trigger input event for auto-save
        e.target.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Handle focus events
    function handleFocus(e) {
        e.target.classList.add('editing');
    }

    // Handle blur events
    function handleBlur(e) {
        e.target.classList.remove('editing');
    }

    // Schedule auto-save with debouncing
    function scheduleAutoSave() {
        clearTimeout(saveTimeout);
        saveTimeout = setTimeout(() => {
            saveContent();
        }, SAVE_DELAY);
    }

    // Save content to localStorage
    function saveContent() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        const content = {};
        
        editableElements.forEach((element, index) => {
            // Create a unique identifier for each element
            const identifier = generateElementIdentifier(element, index);
            content[identifier] = element.innerHTML;
        });
        
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
            hasUnsavedChanges = false;
            updateEditIndicator('✓ Saved!');
            
            // Reset indicator after 2 seconds
            setTimeout(() => {
                updateEditIndicator('✏️ All text is editable - click anywhere to edit!');
            }, 2000);
        } catch (error) {
            console.error('Failed to save content:', error);
            updateEditIndicator('⚠️ Save failed!');
        }
    }

    // Load saved content from localStorage
    function loadSavedContent() {
        try {
            const savedContent = localStorage.getItem(STORAGE_KEY);
            if (!savedContent) return;
            
            const content = JSON.parse(savedContent);
            const editableElements = document.querySelectorAll('[contenteditable="true"]');
            
            editableElements.forEach((element, index) => {
                const identifier = generateElementIdentifier(element, index);
                if (content[identifier]) {
                    element.innerHTML = content[identifier];
                }
            });
            
            console.log('Content loaded from previous session');
        } catch (error) {
            console.error('Failed to load saved content:', error);
        }
    }

    // Generate unique identifier for element
    function generateElementIdentifier(element, index) {
        // Create identifier based on element's position and class
        const tagName = element.tagName.toLowerCase();
        const className = element.className.replace(/\s+/g, '-') || 'no-class';
        return `${tagName}-${className}-${index}`;
    }

    // Update edit indicator message
    function updateEditIndicator(message) {
        const indicator = document.querySelector('.edit-indicator p');
        if (indicator) {
            indicator.textContent = message;
        }
    }

    // Setup keyboard shortcuts
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + S: Save
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                saveContent();
            }
            
            // Ctrl/Cmd + Z: Undo (browser default, but ensure it works)
            // Ctrl/Cmd + Shift + Z: Redo
            
            // Ctrl/Cmd + R: Reset to original content
            if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
                e.preventDefault();
                if (confirm('Reset all content to original? This will delete your changes.')) {
                    resetContent();
                }
            }
            
            // Escape: Blur current element
            if (e.key === 'Escape') {
                document.activeElement.blur();
            }
        });
    }

    // Reset content to original
    function resetContent() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        
        editableElements.forEach(element => {
            element.innerHTML = element.dataset.original;
        });
        
        // Clear localStorage
        localStorage.removeItem(STORAGE_KEY);
        hasUnsavedChanges = false;
        updateEditIndicator('Content reset to original');
        
        setTimeout(() => {
            updateEditIndicator('✏️ All text is editable - click anywhere to edit!');
        }, 2000);
    }

    // Add visual indicators for editable content
    function addEditIndicators() {
        // Add subtle border on hover for better UX
        const style = document.createElement('style');
        style.textContent = `
            [contenteditable="true"].editing {
                box-shadow: 0 0 0 2px rgba(0, 112, 243, 0.2);
            }
        `;
        document.head.appendChild(style);
    }

    // Setup code editor with better handling
    function setupCodeEditor() {
        const codeEditor = document.querySelector('.code-editor');
        if (!codeEditor) return;
        
        // Handle tab key in code editor
        codeEditor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                
                // Insert tab character (2 spaces)
                const selection = window.getSelection();
                const range = selection.getRangeAt(0);
                const tabNode = document.createTextNode('  ');
                range.insertNode(tabNode);
                
                // Move cursor after tab
                range.setStartAfter(tabNode);
                range.setEndAfter(tabNode);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        });
    }

    // Add reset button to page
    function addResetButton() {
        const resetBtn = document.createElement('button');
        resetBtn.textContent = '↺ Reset';
        resetBtn.className = 'reset-button';
        resetBtn.style.cssText = `
            position: fixed;
            bottom: 2rem;
            left: 2rem;
            background: var(--text-primary);
            color: var(--background);
            padding: 1rem 1.5rem;
            border: none;
            border-radius: 50px;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            transition: transform 0.2s ease;
        `;
        
        resetBtn.addEventListener('click', () => {
            if (confirm('Reset all content to original? This will delete your changes.')) {
                resetContent();
            }
        });
        
        resetBtn.addEventListener('mouseenter', () => {
            resetBtn.style.transform = 'scale(1.05)';
        });
        
        resetBtn.addEventListener('mouseleave', () => {
            resetBtn.style.transform = 'scale(1)';
        });
        
        document.body.appendChild(resetBtn);
    }

    // Setup export functionality
    function setupExport() {
        // Add export button if needed
        const exportBtn = document.createElement('button');
        exportBtn.textContent = '↓ Export';
        exportBtn.className = 'export-button';
        exportBtn.style.cssText = `
            position: fixed;
            bottom: 6rem;
            right: 2rem;
            background: transparent;
            color: var(--text-primary);
            padding: 1rem 1.5rem;
            border: 1px solid var(--border-color);
            border-radius: 50px;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
            box-shadow: var(--shadow);
            z-index: 1000;
            transition: all 0.2s ease;
        `;
        
        exportBtn.addEventListener('click', exportContent);
        
        exportBtn.addEventListener('mouseenter', () => {
            exportBtn.style.borderColor = 'var(--text-primary)';
            exportBtn.style.transform = 'translateY(-2px)';
        });
        
        exportBtn.addEventListener('mouseleave', () => {
            exportBtn.style.borderColor = 'var(--border-color)';
            exportBtn.style.transform = 'translateY(0)';
        });
        
        document.body.appendChild(exportBtn);
    }

    // Export content as JSON
    function exportContent() {
        const editableElements = document.querySelectorAll('[contenteditable="true"]');
        const content = {};
        
        editableElements.forEach((element, index) => {
            const identifier = generateElementIdentifier(element, index);
            content[identifier] = {
                html: element.innerHTML,
                text: element.textContent
            };
        });
        
        // Create download link
        const dataStr = JSON.stringify(content, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'mdx-clone-content.json';
        link.click();
        
        URL.revokeObjectURL(url);
        updateEditIndicator('✓ Content exported!');
        
        setTimeout(() => {
            updateEditIndicator('✏️ All text is editable - click anywhere to edit!');
        }, 2000);
    }

    // Warn before leaving if there are unsaved changes
    window.addEventListener('beforeunload', (e) => {
        if (hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '';
            return '';
        }
    });

    // Save before page unload
    window.addEventListener('unload', () => {
        if (hasUnsavedChanges) {
            saveContent();
        }
    });

    // Add helpful console message
    console.log('%c🎨 MDX Clone - Editable Mode', 'font-size: 20px; font-weight: bold; color: #0070f3;');
    console.log('%cKeyboard Shortcuts:', 'font-size: 14px; font-weight: bold; margin-top: 10px;');
    console.log('  • Ctrl/Cmd + S: Save changes');
    console.log('  • Ctrl/Cmd + R: Reset to original content');
    console.log('  • Escape: Exit edit mode');
    console.log('\n💾 Your changes are automatically saved to localStorage');

    // Initialize everything when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Add reset button after init
    setTimeout(() => {
        addResetButton();
        setupExport();
    }, 100);
})();
