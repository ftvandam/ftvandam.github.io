/*
  Bewegende stukjes op de startpagina:
  1. Typende tekst onder je naam
  2. Kopjes en kaartjes die verschijnen als je ernaartoe scrollt

  Heeft de bezoeker beweging uitgezet op zijn apparaat?
  Dan blijft alles gewoon stil en meteen zichtbaar.
*/

"use strict";

const bewegingUit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ========== 2. Verschijnen tijdens het scrollen ========== */

// Een IntersectionObserver "kijkt" of een stukje in beeld komt.
// Zodra dat gebeurt, krijgt het de klasse "zichtbaar" en schuift het in beeld.
const verschijnStukjes = document.querySelectorAll(".verschijn");

if (bewegingUit || !("IntersectionObserver" in window)) {
  verschijnStukjes.forEach((stukje) => stukje.classList.add("zichtbaar"));
} else {
  const waarnemer = new IntersectionObserver(
    (items) => {
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.classList.add("zichtbaar");
          waarnemer.unobserve(item.target); // één keer verschijnen is genoeg
        }
      });
    },
    { threshold: 0.15 } // pas als 15% van het stukje in beeld is
  );
  verschijnStukjes.forEach((stukje) => waarnemer.observe(stukje));
}

/* ========== 1. Typende tekst ========== */

const ZINNEN = [
  "bouw websites",
  "maak games",
  "speel hockey",
  "leer elke dag iets nieuws",
];

const TYPSNELHEID = 70;      // milliseconden per letter
const WISSNELHEID = 35;      // milliseconden per letter bij weghalen
const WACHTTIJD = 1600;      // zo lang blijft een hele zin staan

const plek = document.getElementById("typ-tekst");

if (plek && !bewegingUit) {
  let zinNummer = 0;
  let letters = ZINNEN[0].length; // de eerste zin staat er al
  let weghalen = true;

  function volgendeLetter() {
    const zin = ZINNEN[zinNummer];
    plek.textContent = zin.slice(0, letters);

    if (!weghalen && letters < zin.length) {
      letters++;                         // nog een letter erbij
      setTimeout(volgendeLetter, TYPSNELHEID);
    } else if (!weghalen) {
      weghalen = true;                   // zin is af: even wachten
      setTimeout(volgendeLetter, WACHTTIJD);
    } else if (letters > 0) {
      letters--;                         // een letter weghalen
      setTimeout(volgendeLetter, WISSNELHEID);
    } else {
      weghalen = false;                  // leeg: door naar de volgende zin
      zinNummer = (zinNummer + 1) % ZINNEN.length;
      setTimeout(volgendeLetter, 300);
    }
  }

  setTimeout(volgendeLetter, WACHTTIJD);
}
