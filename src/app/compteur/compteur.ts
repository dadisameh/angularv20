import { Component, signal } from '@angular/core';
import { BehaviorSubject, delay, Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';


@Component({
  selector: 'app-compteur',
  imports: [AsyncPipe],
  templateUrl: './compteur.html',
  styleUrl: './compteur.scss',
})
export class Compteur {

 compteur = signal(0);

 comp = new BehaviorSubject<number>(0);
 comp$ = this.comp.asObservable();
Increment(): void {
  this.compteur.update(
    increment => increment + 1
  )
}

Deincrement(): void {
  this.compteur.update(
    increment => increment - 1
  )
}

IncrementComp(): void {
  //this.comp.next(this.comp.value + 1)

  of(this.comp.value + 1 ).pipe(
    delay(10000),
    tap(value => this.comp.next(value))
  ).subscribe();
  console.log("test");
}

DeincrementComp(): void {
   this.comp.next(this.comp.value - 1)
}
}
