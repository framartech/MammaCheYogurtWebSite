# Mamma Che Yogurt, anteprima sito

Landing page single page in Angular 20 per Mamma Che Yogurt (yogurt gelato, waffle, crêpes e mini pancakes, Via G. Verdi 1/3, Sant'Anastasia).
È un'anteprima di proposta: orari, telefono e prezzi segnati "da verificare" vanno confermati con il titolare.

Sito pubblicato: https://framartech.github.io/MammaCheYogurtWebSite/

## Avvio

```bash
npm install
npm start          # sviluppo su http://localhost:4200
npm run build      # build in dist/mammacheyogurt/browser (base href ./, funziona anche in una sottocartella)
```

## Pubblicazione

Ogni push su `main` builda e pubblica la pagina su GitHub Pages con la Action in `.github/workflows/deploy.yml`.
In Settings > Pages la sorgente deve essere "GitHub Actions".

## Struttura

- `src/app/app.ts`: componente unico con i contenuti (menu, coppa da comporre, offerta del mese, storia, orari) ed effetti GSAP.
- `src/styles.css`: palette del logo (rosa #E8457F, giallo #F6C928, crema #FFF1B8) con glassa che cola e codette.
- `public/`: logo e foto dei prodotti.

Le foto sono ritagliate dal profilo Instagram @mammacheyogurt in bassa risoluzione: da sostituire con foto originali.
