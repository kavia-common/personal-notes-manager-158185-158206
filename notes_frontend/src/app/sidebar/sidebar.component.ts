import { Component, EventEmitter, Output, Input } from '@angular/core';
import { Note } from '../notes.service';

// PUBLIC_INTERFACE
import { Component, EventEmitter, Output, Input } from '@angular/core';
import { Note } from '../notes.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Input() notes: Note[] = [];
  @Input() selectedNoteId: string | null = null;
  @Output() noteSelected = new EventEmitter<string>();
  @Output() createNote = new EventEmitter<void>();
  @Output() searchChange = new EventEmitter<string>();

  search: string = '';

  onSelect(id: string) {
    this.noteSelected.emit(id);
  }

  onCreate() {
    this.createNote.emit();
  }

  onSearchChange() {
    this.searchChange.emit(this.search);
  }
}

export default SidebarComponent;
