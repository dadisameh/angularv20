import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Pomme{
  id: number;
  name: string;
  color: string;
}
@Injectable({
  providedIn: 'root',
})
export class PommeService {
  
  private apiURL = "liste.json"
  constructor( private http : HttpClient){  }

  getPommes():Observable<Pomme[]>{
    return this.http.get<Pomme[]>(this.apiURL);
  }
}
