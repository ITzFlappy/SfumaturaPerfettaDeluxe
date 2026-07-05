# Sfumatura Perfetta Deluxe

Landing page statica per un salone per capelli.

## File principali

- `index.html` — struttura della pagina e testi.
- `style.css` — grafica responsive.
- `script.js` — menu mobile, anno automatico e pulsante "Mostra dettagli".
- `assets/favicon.svg` — icona del sito.
- `.nojekyll` — utile per GitHub Pages.

## Cose da modificare prima della pubblicazione

Nel file `index.html` cerca e sostituisci:

```html
tel:+390000000000
+39 000 000 0000
Via da sostituire, 00 - Città
```

con il numero e l'indirizzo reali del salone.

## Come pubblicarlo su GitHub Pages

1. Crea una nuova repository su GitHub.
2. Carica tutti questi file nella repository.
3. Vai in `Settings` → `Pages`.
4. In `Build and deployment`, seleziona:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Salva.
6. Dopo qualche minuto GitHub ti mostrerà il link pubblico del sito.

## Note

Questo progetto non usa backend, database o framework. È pensato per essere pubblicato facilmente su GitHub Pages.
