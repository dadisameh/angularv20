import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  ListePomme } from "./pomme/pomme";
import { Compteur } from "./compteur/compteur";
import { CounterComponent } from "./counter-component/counter-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListePomme, Compteur, CounterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Pomme');
}
