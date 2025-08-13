import { Component, Output, Input, EventEmitter } from '@angular/core';

// PUBLIC_INTERFACE
import { Component, Output, Input, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.css']
})
export class ToolbarComponent {
  @Input() title: string = 'Notes';
  @Output() menuClicked = new EventEmitter<void>();
}

export default ToolbarComponent;
