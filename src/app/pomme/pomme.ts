import { Component, OnInit } from '@angular/core';
import { Pomme , PommeService } from '../pomme-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pomme',
  imports: [CommonModule, FormsModule ],
  templateUrl: './pomme.html',
  styleUrl: './pomme.scss',
})
export class ListePomme implements OnInit {
pommes : Pomme[] = [];
selectedColor: string = '';
filteredPomme : Pomme[] = [];

constructor( private pommeService : PommeService){}

ngOnInit(): void {
  this.pommeService.getPommes().subscribe({
    next: data => {
      this.pommes = data;
      this.applyFilter();
    },
    error: err => console.error('erreur json', err)
  })
}
applyFilter(): void{
 if(!this.selectedColor){
  this.filteredPomme = this.pommes;
 } else{
  this.filteredPomme = this.pommes.filter(
    apple => apple.color.toLowerCase() === this.selectedColor.toLocaleLowerCase()
  );
 }
}
}
