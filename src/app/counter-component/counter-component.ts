import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { increment, decrement } from '../counter/counter.actions';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-counter-component',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './counter-component.html',
  styleUrl: './counter-component.scss',
})
export class CounterComponent {
count$!: Observable<number>;

constructor(private store: Store<{ count: number }>) {
  this.count$ = this.store.select('count');
}

  increment() {
    this.store.dispatch(increment());
  }

  decrement() {
    this.store.dispatch(decrement());
  }
}
