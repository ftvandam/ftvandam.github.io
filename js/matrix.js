/*
  Geheime verrassing op de startpagina:
  klik op het rondje met "FD" en je zit 10 seconden in de Matrix.
  Er vallen dan groene tekens over het hele scherm.

  Stoppen kan eerder: druk op Esc of klik ergens.
  Heeft de bezoeker beweging uitgezet op zijn apparaat?
  Dan staan de tekens stil in plaats van te vallen.
*/

"use strict";

(function () {
  const DUUR = 10;                     // zo veel seconden duurt de Matrix
  const LETTERGROOTTE = 18;            // grootte van de vallende tekens (pixels)
  const TEKENS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789<>/{}=;FEDDE";

  const knop = document.getElementById("matrix-knop");
  if (!knop) return;

  let bezig = false;

  knop.addEventListener("click", startMatrix);

  function startMatrix() {
    if (bezig) return;                 // niet twee keer tegelijk
    bezig = true;

    const bewegingUit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Een zwart scherm over de hele pagina, met een canvas (tekenvlak) erin
    const scherm = document.createElement("div");
    scherm.className = "matrix";
    scherm.setAttribute("role", "dialog");
    scherm.setAttribute("aria-label", "Je zit in de Matrix");

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");

    const bericht = document.createElement("div");
    bericht.className = "matrix-bericht";
    bericht.innerHTML =
      '<p class="matrix-titel"></p>' +
      '<p class="matrix-teller"></p>' +
      '<p class="matrix-hint">Druk op Esc of klik om eerder terug te gaan</p>';

    scherm.append(canvas, bericht);
    document.body.appendChild(scherm);

    const pen = canvas.getContext("2d");
    let kolommen = [];                 // per kolom: hoe ver het vallende teken al is

    // 2. Het tekenvlak even groot maken als het scherm
    function pasGrootteAan() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const aantal = Math.ceil(canvas.width / LETTERGROOTTE);
      kolommen = Array.from({ length: aantal }, () =>
        Math.floor(Math.random() * -canvas.height / LETTERGROOTTE)
      );
      pen.fillStyle = "#000";
      pen.fillRect(0, 0, canvas.width, canvas.height);
    }
    pasGrootteAan();
    window.addEventListener("resize", pasGrootteAan);

    function willekeurigTeken() {
      return TEKENS[Math.floor(Math.random() * TEKENS.length)];
    }

    // 3. Eén "beeldje" tekenen: alles een beetje donkerder maken (zo krijg je een staart)
    //    en in elke kolom één nieuw teken een stukje lager zetten
    function tekenBeeldje() {
      pen.fillStyle = "rgba(0, 0, 0, 0.08)";
      pen.fillRect(0, 0, canvas.width, canvas.height);
      pen.font = LETTERGROOTTE + "px monospace";

      kolommen.forEach((rij, i) => {
        const x = i * LETTERGROOTTE;
        const y = rij * LETTERGROOTTE;
        pen.fillStyle = "#d1fae5";                     // de kop is bijna wit
        pen.fillText(willekeurigTeken(), x, y);
        pen.fillStyle = "#22c55e";                     // daarboven groen
        pen.fillText(willekeurigTeken(), x, y - LETTERGROOTTE);

        // onderaan? dan soms weer bovenaan beginnen
        if (y > canvas.height && Math.random() > 0.975) {
          kolommen[i] = 0;
        } else {
          kolommen[i] = rij + 1;
        }
      });
    }

    // Stilstaande versie: het scherm één keer vol tekens zetten
    function tekenStil() {
      pen.font = LETTERGROOTTE + "px monospace";
      for (let x = 0; x < canvas.width; x += LETTERGROOTTE) {
        for (let y = LETTERGROOTTE; y < canvas.height; y += LETTERGROOTTE) {
          const helderheid = Math.random();
          pen.fillStyle = "rgba(34, 197, 94, " + (helderheid * 0.6).toFixed(2) + ")";
          pen.fillText(willekeurigTeken(), x, y);
        }
      }
    }

    // 4. De tekst in het midden letter voor letter laten verschijnen
    const titel = bericht.querySelector(".matrix-titel");
    const tekst = "Welkom in de Matrix van Fedde.";
    if (bewegingUit) {
      titel.textContent = tekst;
    } else {
      let letters = 0;
      const typer = setInterval(() => {
        letters++;
        titel.textContent = tekst.slice(0, letters);
        if (letters >= tekst.length) clearInterval(typer);
      }, 80);
    }

    // 5. Aftellen van 10 naar 0
    const teller = bericht.querySelector(".matrix-teller");
    const start = performance.now();
    let animatie = null;
    let tellerKlok = null;
    let vorige = 0;

    function toonTeller() {
      const over = Math.max(0, Math.ceil(DUUR - (performance.now() - start) / 1000));
      teller.textContent = "Terug naar de echte wereld over " + over + " s";
    }

    // Wordt elk schermbeeldje aangeroepen (zo'n 60 keer per seconde).
    // Om de 45 milliseconden vallen de tekens een stukje, anders gaat het te snel.
    function stap(tijd) {
      if (tijd - vorige > 45) {
        tekenBeeldje();
        vorige = tijd;
      }
      toonTeller();
      animatie = requestAnimationFrame(stap);
    }

    if (bewegingUit) {
      tekenStil();
      toonTeller();
      tellerKlok = setInterval(toonTeller, 250);
    } else {
      animatie = requestAnimationFrame(stap);
    }

    const stopKlok = setTimeout(stopMatrix, DUUR * 1000);

    // 6. Stoppen: met Esc, met een klik of na 10 seconden
    function opToets(event) {
      if (event.key === "Escape") stopMatrix();
    }
    document.addEventListener("keydown", opToets);
    scherm.addEventListener("click", stopMatrix);

    let gestopt = false;
    function stopMatrix() {
      if (gestopt) return;
      gestopt = true;
      clearTimeout(stopKlok);
      clearInterval(tellerKlok);
      document.removeEventListener("keydown", opToets);
      window.removeEventListener("resize", pasGrootteAan);

      scherm.classList.add("weg");             // rustig vervagen
      setTimeout(() => {
        cancelAnimationFrame(animatie);
        scherm.remove();
        bezig = false;
        knop.focus();                          // toetsenbord gaat terug naar het rondje
      }, bewegingUit ? 0 : 600);
    }

    // de focus in het Matrix-scherm zetten, zodat Esc meteen werkt
    scherm.tabIndex = -1;
    scherm.focus();
  }
})();
