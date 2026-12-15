# Diario allenamenti

Web app per la scheda in palestra (Giorno A e Giorno B), lo storico degli allenamenti e i dati di Salute.
Si installa sull'iPhone dalla schermata Home e funziona anche senza rete.

I dati restano sul telefono: in questo repository c'è solo l'app, mai gli allenamenti o i dati di Salute.

Apri: https://maxpudda360.github.io/diario/

## Installarla sull'iPhone

1. Apri il link in Safari.
2. Tocca Condividi (se non lo vedi, è nel menu ⋯) e poi «Aggiungi alla schermata Home».
3. Da lì in poi aprila dall'icona. Al primo avvio spiega come importare gli allenamenti dal diario in Claude.

## File

- `index.html`: l'app. La scheda in uso è in `PLAN` (con `BLOCK`, `BLOCK_START` e `BLOCK_WEEKS`), quella precedente in `PLAN_V1`.
- `sw.js`: tiene una copia dell'app sul telefono per l'uso senza rete. Se cambi le icone o il manifest, aumenta `VERSION`.
- `manifest.webmanifest` e `icon-*.png`: nome e icona sulla schermata Home.
- `.nojekyll`: GitHub Pages pubblica i file così come sono.
