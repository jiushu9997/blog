import { getMacaronColors } from './data.js';
function generateStickyNoteId(notes) {
    if (notes.length === 0)
        return 1;
    return Math.max(...notes.map(note => note.id)) + 1;
}
export class StickyNotesManager {
    constructor() {
        this.gridEl = null;
        this.addBtn = null;
        this.colorPickerEl = null;
        this.macaronColors = getMacaronColors();
        this.defaultColor = this.macaronColors.find(c => c === '#ffccbc') || this.macaronColors[0];
    }
    init() {
        this.gridEl = document.querySelector('.sticky-notes-grid');
        this.addBtn = document.querySelector('.add-sticky-btn');
        this.colorPickerEl = document.querySelector('.color-picker');
        if (!this.gridEl || !this.addBtn || !this.colorPickerEl)
            return;
        this.renderColorPicker();
        this.renderStickyNotesGrid();
        this.bindEvents();
    }
    loadStickyNotes() {
        const saved = localStorage.getItem('blog_sticky_notes');
        if (saved) {
            try {
                return JSON.parse(saved);
            }
            catch (e) {
                console.error('Failed to parse sticky notes:', e);
            }
        }
        return [];
    }
    saveStickyNotes(notes) {
        localStorage.setItem('blog_sticky_notes', JSON.stringify(notes));
    }
    renderColorPicker() {
        if (!this.colorPickerEl)
            return;
        this.colorPickerEl.innerHTML = '';
        this.macaronColors.forEach(color => {
            const colorEl = document.createElement('div');
            colorEl.className = 'color-option';
            if (color === this.defaultColor) {
                colorEl.classList.add('active');
            }
            colorEl.setAttribute('data-color', color);
            colorEl.style.backgroundColor = color;
            this.colorPickerEl.appendChild(colorEl);
        });
    }
    renderStickyNotesGrid() {
        if (!this.gridEl)
            return;
        const notes = this.loadStickyNotes();
        this.gridEl.innerHTML = '';
        notes.forEach(note => {
            const noteEl = this.createStickyNoteElement(note);
            this.gridEl.appendChild(noteEl);
        });
    }
    createStickyNoteElement(note) {
        const noteEl = document.createElement('div');
        noteEl.className = 'sticky-note';
        noteEl.style.backgroundColor = note.color;
        noteEl.setAttribute('data-id', note.id.toString());
        const date = new Date(note.createdAt).toLocaleDateString('zh-CN');
        noteEl.innerHTML = `
            <div class="sticky-note-header">
                <span class="sticky-note-date">${date}</span>
                <button class="delete-note-btn" aria-label="删除便利贴">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="sticky-note-content" contenteditable="true">${note.content}</div>
            <div class="sticky-note-actions">
                <button class="save-note-btn" aria-label="保存">
                    <i class="fas fa-save"></i>
                </button>
            </div>
        `;
        const deleteBtn = noteEl.querySelector('.delete-note-btn');
        const saveBtn = noteEl.querySelector('.save-note-btn');
        const contentEditable = noteEl.querySelector('.sticky-note-content');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteStickyNote(note.id.toString());
            });
        }
        if (saveBtn && contentEditable) {
            saveBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const newContent = contentEditable.innerText;
                this.updateStickyNote(note.id.toString(), newContent);
            });
        }
        if (contentEditable) {
            let saveTimeout;
            contentEditable.addEventListener('input', () => {
                if (saveTimeout)
                    clearTimeout(saveTimeout);
                saveTimeout = window.setTimeout(() => {
                    const newContent = contentEditable.innerText;
                    this.updateStickyNote(note.id.toString(), newContent);
                }, 1000);
            });
        }
        return noteEl;
    }
    addNewStickyNote() {
        if (!this.gridEl)
            return;
        const selectedColor = localStorage.getItem('sticky_note_selected_color') || this.defaultColor;
        const notes = this.loadStickyNotes();
        const newNote = {
            id: generateStickyNoteId(notes),
            content: '点击编辑内容...',
            color: selectedColor,
            createdAt: new Date().toISOString()
        };
        notes.push(newNote);
        this.saveStickyNotes(notes);
        const noteEl = this.createStickyNoteElement(newNote);
        this.gridEl.appendChild(noteEl);
    }
    deleteStickyNote(id) {
        const notes = this.loadStickyNotes();
        const updatedNotes = notes.filter(note => note.id.toString() !== id);
        this.saveStickyNotes(updatedNotes);
        const noteEl = document.querySelector(`.sticky-note[data-id="${id}"]`);
        if (noteEl) {
            noteEl.remove();
        }
    }
    updateStickyNote(id, content) {
        const notes = this.loadStickyNotes();
        const noteIndex = notes.findIndex(note => note.id.toString() === id);
        if (noteIndex !== -1) {
            notes[noteIndex].content = content;
            this.saveStickyNotes(notes);
        }
    }
    bindEvents() {
        if (this.addBtn) {
            this.addBtn.addEventListener('click', () => this.addNewStickyNote());
        }
        if (this.colorPickerEl) {
            this.colorPickerEl.addEventListener('click', (e) => {
                const target = e.target;
                if (target.classList.contains('color-option')) {
                    const colorHex = target.getAttribute('data-color');
                    if (colorHex) {
                        document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
                        target.classList.add('active');
                        localStorage.setItem('sticky_note_selected_color', colorHex);
                    }
                }
            });
        }
    }
}
//# sourceMappingURL=sticky.js.map