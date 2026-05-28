import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Article } from './article.model';
import { ArticleComponent } from './article/article.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ArticleComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // Lista di articoli gestita dall'AppComponent
  articles: Article[] = [
    new Article('Angular - Documentazione ufficiale', 'https://angular.io', 3),
    new Article('Angular Tutorial', 'https://angular.io/tutorial', 1)
  ];

  // Metodo richiesto dalla traccia: legge valori dagli HTMLInputElement,
  // crea un nuovo Article, lo aggiunge alla lista, pulisce gli input e ritorna false
  addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean {
    console.log(`Adding article title: ${title.value} and link: ${link.value}`);
    const newArticle = new Article(title.value, link.value, 0);
    this.articles.push(newArticle);
    // pulisco i campi
    title.value = '';
    link.value = '';
    return false;
  }

  // Getter che restituisce gli articoli ordinati per voti (decrescente)
  get sortedArticles(): Article[] {
    return this.articles.slice().sort((a, b) => b.votes - a.votes);
  }
}
