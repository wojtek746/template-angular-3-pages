import { Component } from '@angular/core';
import { ChildComponent } from './child/child.component';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './info.component.html',
  styleUrl: './info.component.css'
})
export class InfoComponent {
  zInfo: string = "z rodzica"; 
  zChild: string = ""; 
  wyslija(info: string){
    this.zChild = info; 
  }
}
