/*
  Licht of donker thema.

  Dit script staat in de <head>, zodat de juiste kleuren er meteen zijn
  en de pagina niet eerst even wit "flitst".
  1. Heeft de bezoeker eerder zelf gekozen? Dan gebruiken we die keuze.
  2. Zo niet, dan volgen we de instelling van de telefoon of computer.
*/

(function () {
  var opgeslagen = null;
  try {
    opgeslagen = localStorage.getItem("thema");
  } catch (fout) {
    // Bewaren kan niet (bijvoorbeeld in privémodus). Geen probleem.
  }
  var voorkeurDonker = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.thema = opgeslagen || (voorkeurDonker ? "donker" : "licht");
  // Laat de CSS weten dat JavaScript werkt (nodig voor "verschijnen tijdens het scrollen")
  document.documentElement.classList.add("js-aan");
})();

// Als de pagina klaar is: de knop met de maan of de zon laten werken
document.addEventListener("DOMContentLoaded", function () {
  var knop = document.getElementById("thema-knop");
  if (!knop) return;

  function toonKnop() {
    var donker = document.documentElement.dataset.thema === "donker";
    knop.textContent = donker ? "☀️" : "🌙"; // zon of maan
    knop.setAttribute("aria-label", donker ? "Licht thema aanzetten" : "Donker thema aanzetten");
    knop.title = knop.getAttribute("aria-label");
  }

  knop.addEventListener("click", function () {
    var nieuw = document.documentElement.dataset.thema === "donker" ? "licht" : "donker";
    document.documentElement.dataset.thema = nieuw;
    try {
      localStorage.setItem("thema", nieuw);
    } catch (fout) {
      // Niet bewaard, maar het thema is wel veranderd.
    }
    toonKnop();
  });

  toonKnop();
});
