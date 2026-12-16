# Project: ftvandam.github.io

Persoonlijke visitekaart/portfolio, HTML + CSS met een beetje losse JavaScript (geen build-stap, geen frameworks, geen externe libraries), gehost via GitHub Pages vanaf `main` / root.

De algemene regels in `~/.claude/CLAUDE.md` gelden volledig (geen Claude-attributie, privacy, push alleen na akkoord, gebruiker merget zelf).

## Structuur
- `index.html`: startpagina (menubalk, hero, Over mij, Projecten als kaartjes, footer)
- `artikel.html`: opinieartikel "Waarom jij ook zou moeten gaan programmeren"
- `game.html`: programmeer-game, leer in 10 stappen een eigen springgame maken
- `css/style.css`: algemene opmaak; kleuren als CSS-variabelen voor licht thema (:root) en donker thema ([data-thema="donker"])
- `js/thema.js`: licht/donker-knop, in de <head> van elke pagina (keuze in localStorage)
- `js/beweging.js`: typende tekst onder de naam en verschijnen-tijdens-scrollen (klasse .verschijn) op de startpagina; alles stil bij prefers-reduced-motion
- `js/matrix.js`: geheime verrassing op de startpagina: klik op het FD-rondje (#matrix-knop) = 10 seconden Matrix-regen over het hele scherm; Esc of klik stopt eerder; stilstaand bij prefers-reduced-motion
- `css/game.css`: extra opmaak voor de game-pagina
- `js/game.js`: alle stappen en de game-logica (bewaart voortgang alleen in localStorage van de bezoeker)
- `js/hulprobot.js`: hulprobot in de game, GEEN echte AI: vaste regels die code nakijken en vragen beantwoorden, alles in de browser (geen API-keys, geen server). Laden na game.js.
- `images/logo.svg`: logo (</> op groen-blauw), favicon en in de menubalk; `images/apple-touch-icon.png`: 180px-versie voor iPhone/iPad
- foto's in `images/`: EXIF/GPS eerst verwijderen

## Afspraken
- Taal van de site: Nederlands (`<html lang="nl">`).
- Semantische HTML (`header`, `main`, `section`, `footer`), alt-tekst bij elke afbeelding.
- Responsive: moet werken op mobiel en desktop.
- Contact alleen via links (GitHub, eventueel LinkedIn), nooit e-mailadres of telefoonnummer in platte tekst.
- Testen: VS Code-extensie Live Server (http://127.0.0.1:5500), ook op mobiel formaat via F12.
- Werkcyclus: branch → bouwen → lokaal testen → privacycheck → commit → (akkoord) push → PR → gebruiker merget.
