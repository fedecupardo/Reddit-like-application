# RISPOSTE ESERCITAZIONE - Angular Reddit

1) Quali sono le funzionalità che aggiungeremo all’AppComponent in questo progetto?
- Memorizzare una lista di articoli (`articles: Article[]`).
- Fornire una form per inserire nuovi articoli (titolo e link).
- Esporre il metodo `addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean` che legge i valori, crea un nuovo `Article`, lo aggiunge alla lista, pulisce gli input e restituisce `false`.
- Mostrare la lista degli articoli usando `*ngFor` e ordinare gli articoli per punteggio decrescente.

2) Descrizione del blocco HTML con label/input del link:
- Tag `label`: fornisce una descrizione testuale per un campo di input. Cliccando sulla `label` il browser sposta il focus sull'`input` associato.
- Attributo `for`: collega la `label` a un `input` usando l'`id` del campo, es. `<label for="link">` corrisponde a `<input id="link">`.
- Tag `input`: elemento HTML che permette l'inserimento di dati da parte dell'utente (testo, email, password, ecc.).
- Attributo `name`: identifica il campo quando si inviano dati del form (utile per form tradizionali o per librerie che leggono `FormData`).

3) Descrizione del bottone con `(click)="addArticle()":`
- Tag `button`: elemento che rappresenta un pulsante cliccabile.
- Evento `click`: evento DOM generato quando l'utente clicca il pulsante.
- `addArticle()` in quel contesto: è la chiamata al metodo del componente (event handler) invocato quando scatta l'evento `click`.

4) Cos'è un evento?
- Un evento è una notifica emessa dal browser quando succede qualcosa (es. click, pressione tasti, submit form, cambio di valore). Permette al codice di reagire a interazioni o cambiamenti di stato.

5) Cos'è un gestore di evento?
- Un gestore di evento (event handler) è una funzione/methoda che viene eseguita in risposta a un evento. In Angular si collega via binding, ad esempio `(click)="onClick()"`.

6) Analisi del metodo:
```
addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean { ... }
```
- Tipo dei parametri: `HTMLInputElement` è il tipo DOM dell'elemento `input` HTML; non è la stringa inserita, ma l'elemento stesso.
- Come si legge il valore: usando la proprietà `value` dell'elemento, es. `title.value` e `link.value`.
- Significato di `${title.value}`: è l'interpolazione del valore testuale inserito nell'`input` all'interno di una stringa template (template literal ES6) — stampa il valore.
- Perché non si usa `${title}`: perché `title` è l'elemento DOM; per ottenere la stringa inserita bisogna usare `title.value`.

7) Spiegazione del codice con `#newtitle`, `#newlink` e passaggio al metodo:
- `#newtitle` e `#newlink` sono variabili di template (template reference variables). Vengono dichiarate nel template HTML sugli elementi DOM.
- Una variabile di template riferisce l'elemento DOM o una direttiva/oggetto esportato da una direttiva; può essere passata come argomento ad un metodo del componente.
- Passaggio contenuto dal template al component.ts: nel template si invoca `(click)="addArticle(newtitle, newlink)"` — Angular passa i riferimenti ai DOM element come argomenti al metodo `addArticle` definito nel component TypeScript.

8) Cos'è il binding?
- Binding è il meccanismo che collega il template HTML con il codice TypeScript del componente.
- Binding input -> variabile di template: nel template si può assegnare una variabile di template ad un elemento (`#newtitle`) per poi leggerne i valori.
- Binding azione -> evento: associando un evento DOM a un handler del componente, es. `(click)="addArticle(...)"`, si stabilisce che all'evento corrisponda l'esecuzione del metodo.

---

Queste risposte sono volutamente concise e didattiche; il codice del progetto implementa praticamente questi concetti: `App` gestisce la form e la lista, `Article` è il model con `voteUp()`/`voteDown()`, `ArticleComponent` mostra i singoli articoli e usa `@Input` per ricevere i dati dal parent.
