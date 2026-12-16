# Project: ftvandam.github.io

Persoonlijke visitekaart/portfolio, puur HTML + CSS (geen build-stap, geen frameworks), gehost via GitHub Pages vanaf `main` / root.

De algemene regels in `~/.claude/CLAUDE.md` gelden volledig (geen Claude-attributie, privacy, push alleen na akkoord, gebruiker merget zelf).

## Structuur
- `index.html`: startpagina
- `css/style.css`: alle opmaak
- later eventueel `images/` (EXIF/GPS eerst verwijderen)

## Afspraken
- Taal van de site: Nederlands (`<html lang="nl">`).
- Semantische HTML (`header`, `main`, `section`, `footer`), alt-tekst bij elke afbeelding.
- Responsive: moet werken op mobiel en desktop.
- Contact alleen via links (GitHub, eventueel LinkedIn), nooit e-mailadres of telefoonnummer in platte tekst.
- Testen: VS Code-extensie Live Server (http://127.0.0.1:5500), ook op mobiel formaat via F12.
- Werkcyclus: branch → bouwen → lokaal testen → privacycheck → commit → (akkoord) push → PR → gebruiker merget.
