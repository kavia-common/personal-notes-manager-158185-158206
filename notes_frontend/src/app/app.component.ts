/* global window */
import { Component } from '@angular/core';
import { NotesService, Note } from './notes.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  notes: Note[] = [];
  selectedNoteId: string | null = null;
  selectedNote: Note | null = null;
  editing: boolean = false;
  loading: boolean = false;
  search: string = '';

  constructor(public notesService: NotesService) {}

  ngOnInit() {
    this.fetchNotes();
  }

  fetchNotes() {
    this.loading = true;
    this.notesService.getNotes(this.search).subscribe(notes => {
      this.notes = notes || [];
      this.loading = false;
      if (this.selectedNoteId && !this.notes.some(n => n.id === this.selectedNoteId)) {
        this.selectedNoteId = null;
        this.selectedNote = null;
        this.editing = false;
      }
    }, () => this.loading = false);
  }

  onNoteSelected(noteId: string) {
    this.selectedNoteId = noteId;
    this.editing = false;
    this.loading = true;
    this.notesService.getNote(noteId).subscribe(note => {
      this.selectedNote = note;
      this.loading = false;
    }, () => this.loading = false);
  }

  onCreateNote() {
    this.selectedNoteId = null;
    this.selectedNote = null;
    this.editing = true;
  }

  onSaveNote(noteData: Partial<Note>) {
    if (this.selectedNote && this.selectedNoteId) {
      this.notesService.updateNote({ ...this.selectedNote, ...noteData } as Note).subscribe(saved => {
        this.editing = false;
        this.selectedNote = saved;
        this.fetchNotes();
      });
    } else {
      this.notesService.createNote(noteData).subscribe(newnote => {
        this.editing = false;
        this.selectedNoteId = newnote.id;
        this.selectedNote = newnote;
        this.fetchNotes();
      });
    }
  }

  onDeleteNote() {
    if (this.selectedNote && this.selectedNote.id) {
      if (typeof window !== 'undefined' && window.confirm('Are you sure you want to delete this note?')) {
        this.notesService.deleteNote(this.selectedNote.id).subscribe(() => {
          this.selectedNoteId = null;
          this.selectedNote = null;
          this.editing = false;
          this.fetchNotes();
        });
      }
    }
  }

  onCancelEdit() {
    if (this.selectedNoteId) {
      this.editing = false;
    } else {
      this.selectedNoteId = null;
      this.selectedNote = null;
      this.editing = false;
    }
  }

  onEditNote() {
    this.editing = true;
  }

  onSearchChange(search: string) {
    this.search = search;
    this.fetchNotes();
  }
}
