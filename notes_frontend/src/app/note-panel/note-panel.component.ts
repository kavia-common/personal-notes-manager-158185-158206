import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Note } from '../notes.service';
import { FormBuilder, FormGroup } from '@angular/forms';

// PUBLIC_INTERFACE
import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Note } from '../notes.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-note-panel',
  templateUrl: './note-panel.component.html',
  styleUrls: ['./note-panel.component.css']
})
export class NotePanelComponent implements OnChanges {
  @Input() note: Note | null = null;
  @Input() editing: boolean = false;
  @Output() save = new EventEmitter<Partial<Note>>();
  @Output() delete = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  noteForm: FormGroup;

  constructor(formBuilder: FormBuilder) {
    this.noteForm = formBuilder.group({
      title: [''],
      content: ['']
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['note']) {
      if (this.note) {
        this.noteForm.patchValue({
          title: this.note.title,
          content: this.note.content
        });
      } else {
        this.noteForm.reset();
      }
    }
  }

  onSave() {
    if (this.noteForm.valid) {
      this.save.emit(this.noteForm.value);
    }
  }

  onDelete() {
    this.delete.emit();
  }

  onCancel() {
    this.cancel.emit();
  }
}

export default NotePanelComponent;
