import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Uzytkownicy } from './home.model'; 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  lista: Uzytkownicy[] = [
    {id: 0, imie: "Adam", czy: false, opis: "Opis Adama"}, 
    {id: 1, imie: "Ania", czy: false, opis: "Lubię placki"}, 
    {id: 2, imie: "Emeryt", czy: false, opis: "Nie za stary"}, 
  ]; 

  clicknieto(i: number): void{
    this.lista[i].czy = !this.lista[i].czy; 
  }
}