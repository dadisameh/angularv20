
import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, RouterModule } from '@angular/router';
import { App } from './app/app';
import { routes } from './app/app.routes';
import { provideStore } from '@ngrx/store';
import { counterReducer } from './app/counter/counter.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';

bootstrapApplication(App, {
  providers: [
    provideHttpClient(),
    provideRouter(routes),
    provideStore({ count: counterReducer }),
    provideStoreDevtools({ maxAge: 25 }) 
]
}).catch(err => console.error(err));