import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input() zInfo: string = ""; 
  @Output() zChild: EventEmitter<string> = new EventEmitter<string>(); 
  wyslij(){
    this.zChild.emit("z dziecka"); 
  }
}
