/*
  De hulprobot: helpt bezoekers bij de programmeer-game.

  Dit is GEEN echte AI. De hulprobot werkt met vaste regels:
  1. Hij kijkt naar de code en zoekt veelgemaakte fouten.
  2. Hij controleert per stap of de belangrijke regels er nog staan.
  3. Hij geeft tips, eerst klein en dan steeds meer.
  4. Hij beantwoordt vragen door te zoeken naar bekende woorden.

  Alles gebeurt in de browser van de bezoeker. Er gaat niets naar een server.
  Dit bestand gebruikt dingen uit game.js (STAPPEN, huidigeStap, codeVak, KLEUREN),
  dus het moet NA game.js worden geladen.
*/

"use strict";

/* ========== Hulp per stap ========== */

// Controles die in meerdere stappen terugkomen
const CONTROLE_SPRINGEN = [
  [/if\s*\(/, "Ik zie geen <code>if</code> meer. Zonder <code>if</code> weet de game niet wanneer je moet springen."],
  [/knopIngedrukt/, "<code>knopIngedrukt</code> staat niet meer in je code. Dan merkt de game niet dat je op de spatiebalk drukt."],
  [/=\s*-\s*springkracht/, "Bij een sprong moet de snelheid een <strong>min</strong>-getal worden: <code>speler.snelheid = -springkracht;</code> Zonder min spring je de grond in."],
  [/speler\.y\s*=\s*speler\.y\s*\+\s*speler\.snelheid/, "De regel <code>speler.y = speler.y + speler.snelheid;</code> ontbreekt. Zonder die regel beweegt je figuur niet."],
];

const CONTROLE_OBSTAKEL = [
  [/obstakel\.x\s*=\s*obstakel\.x\s*-/, "Het obstakel moet naar <strong>links</strong> schuiven, dus met een min: <code>obstakel.x = obstakel.x - obstakelSnelheid;</code>"],
  [/obstakel\.x\s*=\s*\d+/, "Het obstakel wordt niet meer rechts teruggezet. Zonder <code>obstakel.x = 600;</code> komt er maar één obstakel voorbij."],
];

const CONTROLE_BOTSEN = [
  [/raakt\s*\(\s*speler\s*,\s*obstakel\s*\)/, "Ik zie <code>raakt(speler, obstakel)</code> niet meer. Dan controleert de game niet of je het obstakel raakt."],
  [/gameOver\s*\(\s*\)/, "<code>gameOver();</code> staat er niet (of er staat <code>//</code> voor). Dan ga je nooit af."],
];

const HULP_PER_STAP = [
  {
    tip: "Je hoeft maar één ding te veranderen: de woorden <strong>tussen</strong> de aanhalingstekens. Laat de <code>\"</code> zelf staan.",
    simpel: "Er staat één regel code die <em>Hallo wereld!</em> op het speelveld zet. Jij vervangt die woorden door je eigen naam. Dan staat jouw naam op het speelveld.",
    controles: [[/teken\.tekst\s*\(/, "Ik zie geen <code>teken.tekst(...)</code> meer. Zonder die opdracht wordt er niets getekend."]],
  },
  {
    tip: "Rechtsonder betekent: een <strong>grote x</strong> en een <strong>grote y</strong>. Probeer de eerste twee getallen eens te veranderen in <code>500</code> en <code>110</code>.",
    simpel: "Het groene vierkant staat nu linksboven. De eerste twee getallen bepalen waar het staat. Verander die zo dat het rechtsonder komt. Daarna schrijf je een tweede regel die nog een rechthoek tekent.",
    controles: [[/teken\.rechthoek\s*\(/, "Er staat geen <code>teken.rechthoek(...)</code> meer in je code."]],
  },
  {
    tip: "Begin klein: verander alleen <code>\"oranje\"</code> in een andere kleur en druk op <strong>&#9654; Probeer het!</strong>. Daarna kun je regels toevoegen.",
    simpel: "Je tekent je eigen spelfiguur met vormen: rechthoeken, cirkels en driehoeken. Verander de kleuren, of voeg regels toe voor ogen, oren of een pet. Gebruik steeds <code>x</code> en <code>y</code>, dan beweegt alles straks mee.",
    controles: [[/teken\.\w+\s*\(/, "Je code tekent nog niets. Probeer bijvoorbeeld: <code>teken.rechthoek(x, y, 40, 40, \"blauw\");</code>"]],
    ontwerp: true,
  },
  {
    tip: "Verander alleen het getal achter <code>let x =</code> en druk op <strong>&#9654; Probeer het!</strong>. Let op wat er met <em>beide</em> figuren gebeurt.",
    simpel: "In het doosje <code>x</code> zit nu 100. Allebei de figuren gebruiken dat doosje. Als je er 300 van maakt, schuiven ze dus allebei op. Daarna schrijf je zelf een regel voor een derde figuur.",
    controles: [
      [/tekenFiguur\s*\(/, "Ik zie geen <code>tekenFiguur(...)</code> meer. Daarmee teken je jouw figuur."],
      [/let\s+x\s*=/, "De regel <code>let x = ...</code> is weg. Dan weet de computer niet wat <code>x</code> is."],
    ],
  },
  {
    tip: "Je hoeft alleen het getal achter <code>let zwaartekracht =</code> te veranderen. Schrijf een <strong>punt</strong>, geen komma: <code>0.1</code>.",
    simpel: "Je figuur valt naar beneden. Hoe snel hij valt, hangt af van de zwaartekracht. Probeer een paar verschillende getallen en kijk wat er gebeurt.",
    controles: [
      [/speler\.snelheid\s*=\s*speler\.snelheid\s*\+/, "De regel die je steeds sneller laat vallen ontbreekt: <code>speler.snelheid = speler.snelheid + zwaartekracht;</code>"],
      [/speler\.y\s*=\s*speler\.y\s*\+\s*speler\.snelheid/, "De regel <code>speler.y = speler.y + speler.snelheid;</code> ontbreekt. Zonder die regel beweegt je figuur niet."],
    ],
  },
  {
    tip: "Druk eerst op <strong>&#9654; Probeer het!</strong> en daarna op de spatiebalk. Staat je cursor nog in het codevak? Dan typ je een spatie in je code. Klik dan eerst op het speelveld.",
    simpel: "Nu kun je springen. Probeer het eerst gewoon uit. Verander daarna het getal achter <code>let springkracht =</code> om hoger of lager te springen.",
    controles: CONTROLE_SPRINGEN,
  },
  {
    tip: "Begin klein: verander alleen <code>\"grijs\"</code> in een andere kleur. In de hint staat een voorbeeld van een pion.",
    simpel: "Je tekent nu het ding waar je straks overheen moet springen. Het werkt hetzelfde als bij je figuur in stap 3, alleen is het vak smaller: 30 breed en 40 hoog.",
    controles: [[/teken\.\w+\s*\(/, "Je code tekent nog niets. Probeer bijvoorbeeld: <code>teken.rechthoek(x, y, 30, 40, \"rood\");</code>"]],
    ontwerp: true,
  },
  {
    tip: "Verander het getal achter <code>let obstakelSnelheid =</code>. Hoe groter het getal, hoe sneller het obstakel.",
    simpel: "Het obstakel komt nu op je af. Spring eroverheen met de spatiebalk. Je zult merken dat je er ook doorheen kunt lopen. Dat is (nog) geen fout!",
    controles: CONTROLE_SPRINGEN.concat(CONTROLE_OBSTAKEL),
  },
  {
    tip: "Spring op tijd: druk op de spatiebalk als het obstakel nog ongeveer twee keer de breedte van je figuur van je af is.",
    simpel: "Nu ga je af als je het obstakel raakt. Speel de game en kijk hoe lang je het volhoudt. Is het te moeilijk of te makkelijk? Verander dan de getallen bovenaan.",
    controles: CONTROLE_SPRINGEN.concat(CONTROLE_OBSTAKEL, CONTROLE_BOTSEN),
  },
  {
    tip: "Wil je de kleur van de score veranderen? Kijk naar de regel met <code>teken.tekst</code>: het laatste stukje tussen aanhalingstekens is de kleur.",
    simpel: "Dit is je complete game met een score. Speel hem! Daarna mag je alles aanpassen wat je wilt: de kleur van de score, hoe snel het moeilijker wordt, of de tekst.",
    controles: CONTROLE_SPRINGEN.concat(CONTROLE_OBSTAKEL, CONTROLE_BOTSEN, [
      [/spel\.score\s*=\s*spel\.score\s*\+/, "De regel die punten geeft ontbreekt: <code>spel.score = spel.score + 1;</code>"],
      [/teken\.tekst\s*\(/, "De score wordt niet meer getekend. Er staat geen <code>teken.tekst(...)</code> meer."],
    ]),
  },
];

/* ========== Veelgestelde vragen ========== */

// Bij een getypte vraag zoekt de hulprobot welke woorden erin voorkomen.
const VRAGEN = [
  {
    knop: "Wat is een variabele?",
    woorden: ["variabele", "variabelen", "let", "doosje"],
    antwoord: "Een <strong>variabele</strong> is een doosje met een naam. <code>let snelheid = 5;</code> betekent: maak een doosje <em>snelheid</em> en stop er 5 in. Als je later <code>snelheid</code> schrijft, pakt de computer wat erin zit.",
  },
  {
    knop: "Wat betekent if?",
    woorden: ["if", "voorwaarde", "accolade", "accolades"],
    antwoord: "<code>if</code> is Engels voor <strong>als</strong>. <code>if (knopIngedrukt) { ... }</code> betekent: als de knop is ingedrukt, doe dan wat tussen de accolades <code>{ }</code> staat. Klopt het niet, dan slaat de computer dat stuk over.",
  },
  {
    knop: "Hoe werken x en y?",
    woorden: ["x", "y", "plek", "positie", "coordinaat", "coordinaten", "waar", "links", "rechts", "boven", "onder"],
    antwoord: "<strong>x</strong> is hoe ver naar rechts (0 is helemaal links, 600 helemaal rechts). <strong>y</strong> is hoe ver naar beneden (0 is helemaal boven, 200 helemaal onder). Let op: y telt naar <em>beneden</em>, dus omhoog gaan is een min-getal.",
  },
  {
    knop: "Waarom gebeurt er niets?",
    woorden: ["niets", "niks", "werkt", "gebeurt", "zie", "leeg", "beweegt"],
    antwoord: "Een paar dingen om te controleren:<br>1. Heb je op <strong>&#9654; Probeer het!</strong> gedrukt?<br>2. Staat er een rode foutmelding? Lees die dan eerst.<br>3. Staat er <code>//</code> voor een regel? Dan slaat de computer die over.<br>4. Klik op <strong>Kijk naar mijn code</strong>, dan zoek ik mee.",
  },
  {
    woorden: ["spring", "springen", "spatie", "spatiebalk", "sprong"],
    antwoord: "Springen doe je met de <strong>spatiebalk</strong>, het <strong>pijltje omhoog</strong>, of door op het speelveld te <strong>tikken</strong>. Druk wel eerst op <strong>&#9654; Probeer het!</strong>. En let op: staat je cursor in het codevak, dan typ je een spatie in je code. Klik dan eerst op het speelveld.",
  },
  {
    woorden: ["puntkomma", ";"],
    antwoord: "De puntkomma <code>;</code> staat aan het eind van een opdracht, net als een punt aan het eind van een zin. Vergeet je hem een keer, dan snapt JavaScript het meestal toch. Maar het is netjes om hem altijd te schrijven.",
  },
  {
    woorden: ["haakje", "haakjes", "(", ")"],
    antwoord: "Elk haakje dat opengaat <code>(</code> moet ook weer dicht <code>)</code>. Hetzelfde geldt voor accolades <code>{ }</code>. Tel ze maar eens: er moeten er evenveel open als dicht zijn.",
  },
  {
    woorden: ["aanhalingsteken", "aanhalingstekens", "tekst", "quotes"],
    antwoord: "Tekst staat altijd tussen twee <strong>aanhalingstekens</strong>: <code>\"hallo\"</code>. Zo weet de computer dat het tekst is en geen opdracht. Vergeet je er een, dan raakt de computer in de war.",
  },
  {
    knop: "Welke kleuren zijn er?",
    woorden: ["kleur", "kleuren", "rood", "blauw", "groen", "geel", "paars"],
    antwoord: () =>
      "Deze kleuren kun je in het Nederlands gebruiken: " +
      Object.keys(KLEUREN).map((k) => `<code>"${k}"</code>`).join(", ") +
      ". Engelse namen zoals <code>\"red\"</code> en kleurcodes zoals <code>\"#ff8800\"</code> werken ook.",
  },
  {
    woorden: ["zwaartekracht", "vallen", "valt", "zweven", "zweeft"],
    antwoord: "Elke beurt komt de <strong>zwaartekracht</strong> bij de snelheid. Daardoor val je steeds sneller. Is de zwaartekracht 0, dan komt er nooit snelheid bij en blijf je zweven.",
  },
  {
    woorden: ["=", "gelijkteken", "isgelijk", "is-teken"],
    antwoord: "Bij programmeren betekent <code>=</code> niet \"is gelijk aan\", maar <strong>\"stop erin\"</strong>. <code>speler.y = speler.y + 5;</code> betekent: pak de oude y, tel er 5 bij op, en stop dat weer in y.",
  },
  {
    woorden: ["commentaar", "//", "uitleg", "grijs"],
    antwoord: "Een regel die begint met <code>//</code> is <strong>commentaar</strong>: uitleg voor mensen. De computer slaat die regel over. Handig trucje: zet <code>//</code> voor een regel om hem even uit te zetten.",
  },
  {
    woorden: ["bewaard", "bewaren", "opslaan", "kwijt", "verloren", "terug"],
    antwoord: "Je code wordt <strong>automatisch bewaard</strong> in deze browser, ook als je de pagina sluit. Wil je terug naar de originele code? Klik dan op <strong>Begin opnieuw</strong>.",
  },
  {
    woorden: ["javascript", "programmeertaal", "taal", "programmeren"],
    antwoord: "<strong>JavaScript</strong> is de programmeertaal van websites. Bijna elke website die iets doet als je klikt, gebruikt JavaScript. Ook deze game en ikzelf zijn in JavaScript geschreven!",
  },
  {
    woorden: ["score", "punten", "punt"],
    antwoord: "<code>spel.score</code> is je aantal punten. In stap 10 komt er elke beurt 1 bij: <code>spel.score = spel.score + 1;</code>. De game laat na een game over ook je beste score zien.",
  },
  {
    woorden: ["fout", "foutmelding", "error", "oeps", "rood"],
    antwoord: "Een foutmelding is niet erg: elke programmeur krijgt ze, de hele dag. Lees wat er staat en kijk naar het <strong>regelnummer</strong>. Klik op <strong>Kijk naar mijn code</strong>, dan zoek ik mee.",
  },
  {
    woorden: ["ai", "robot", "hulprobot", "chatgpt", "claude", "slim"],
    antwoord: "Ik ben een simpele <strong>hulprobot</strong>, <strong>geen echte AI</strong>. Ik werk met vaste regels: ik herken veelgemaakte fouten en een aantal vragen. Een echte AI begrijpt veel meer. Leuk weetje: ik ben gewoon geprogrammeerd in JavaScript, net als jouw game!",
  },
];

/* ========== Hulpfuncties ========== */

// Tekst veilig maken voordat hij in de pagina komt
function maakVeilig(tekst) {
  return String(tekst)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Hoeveel letters verschillen twee woorden? (zo vinden we tikfouten)
function afstand(a, b) {
  const rij = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let vorige = rij[0];
    rij[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const bewaar = rij[j];
      rij[j] = Math.min(rij[j] + 1, rij[j - 1] + 1, vorige + (a[i - 1] === b[j - 1] ? 0 : 1));
      vorige = bewaar;
    }
  }
  return rij[b.length];
}

function lijktOp(woord, lijst) {
  let beste = null;
  let besteAfstand = Infinity;
  for (const kandidaat of lijst) {
    const d = afstand(woord.toLowerCase(), kandidaat.toLowerCase());
    if (d < besteAfstand) {
      beste = kandidaat;
      besteAfstand = d;
    }
  }
  const grens = woord.length <= 4 ? 1 : 2;
  return besteAfstand <= grens ? beste : null;
}

// Commentaar en tekst tussen aanhalingstekens weghalen, regel voor regel
function zonderTekstEnCommentaar(regel) {
  return regel
    .replace(/"(?:[^"\\]|\\.)*"/g, '""')
    .replace(/'(?:[^'\\]|\\.)*'/g, "''")
    .replace(/\/\/.*$/, "");
}

/* ========== Code bekijken ========== */

const BEKENDE_NAMEN = [
  "teken", "speler", "obstakel", "spel", "knopIngedrukt", "raakt", "gameOver",
  "tekenFiguur", "let", "const", "var", "if", "else", "true", "false", "Math",
  "return", "for", "while", "function", "null", "undefined", "new", "Number", "String",
];

const EIGENSCHAPPEN = {
  teken: ["rechthoek", "cirkel", "driehoek", "tekst"],
  speler: ["x", "y", "snelheid", "opDeGrond"],
  obstakel: ["x", "y"],
  spel: ["score"],
};

function bekijkCode(code, stapNummer) {
  const hulp = HULP_PER_STAP[stapNummer];
  const stap = STAPPEN[stapNummer];
  const regels = code.split("\n");
  const gevonden = [];
  const zonderCommentaar = regels.map(zonderTekstEnCommentaar);
  const schoon = zonderCommentaar.join("\n");

  // 1. Haakjes en aanhalingstekens, per regel
  regels.forEach((regel, i) => {
    const zonderComm = regel.replace(/\/\/.*$/, "");
    const aantalAanhaling = (zonderComm.match(/"/g) || []).length;
    if (aantalAanhaling % 2 === 1) {
      gevonden.push(`Op <strong>regel ${i + 1}</strong> staat een oneven aantal aanhalingstekens <code>"</code>. Mis je er een?`);
      return;
    }
    const s = zonderCommentaar[i];
    const open = (s.match(/\(/g) || []).length;
    const dicht = (s.match(/\)/g) || []).length;
    if (open > dicht) {
      gevonden.push(`Op <strong>regel ${i + 1}</strong> gaat een haakje <code>(</code> open dat niet meer dicht gaat. Er mist een <code>)</code>.`);
    } else if (dicht > open) {
      gevonden.push(`Op <strong>regel ${i + 1}</strong> staat een haakje <code>)</code> te veel.`);
    }
    if (/=\s*-?\d+,\d+\s*;?\s*$/.test(s)) {
      gevonden.push(`Op <strong>regel ${i + 1}</strong> staat een komma in een getal. Bij programmeren schrijf je een <strong>punt</strong>: <code>0.5</code> in plaats van <code>0,5</code>.`);
    }
    if (/\bif\s*\([^=!<>]*[^=!<>]=[^=]/.test(s)) {
      gevonden.push(`Op <strong>regel ${i + 1}</strong> staat een <code>=</code> in een <code>if</code>. Wil je vergelijken? Gebruik dan <code>===</code> (is gelijk aan), <code>&lt;</code> of <code>&gt;</code>.`);
    }
  });

  // 2. Accolades in de hele code
  const openAcc = (schoon.match(/\{/g) || []).length;
  const dichtAcc = (schoon.match(/\}/g) || []).length;
  if (openAcc > dichtAcc) {
    gevonden.push("Er gaat een accolade <code>{</code> open die nergens meer dicht gaat. Er mist een <code>}</code>.");
  } else if (dichtAcc > openAcc) {
    gevonden.push("Er staat een accolade <code>}</code> te veel.");
  }

  // 3. Onbekende namen en tikfouten
  // Mist er een aanhalingsteken? Dan klopt de rest niet en melden we eerst alleen dat.
  if (gevonden.some((g) => g.includes("aanhalingstekens"))) return gevonden;
  const eigenNamen = [...schoon.matchAll(/\blet\s+([A-Za-z_]\w*)/g)].map((m) => m[1]);
  const toegestaan = BEKENDE_NAMEN.concat(eigenNamen, stap.soort === "ontwerp" ? ["x", "y"] : []);
  const alGemeld = new Set();

  for (const [, , naam] of schoon.matchAll(/(^|[^.\w])([A-Za-z_]\w*)/g)) {
    if (toegestaan.includes(naam) || alGemeld.has(naam)) continue;
    alGemeld.add(naam);
    const metHoofdletter = toegestaan.find((t) => t.toLowerCase() === naam.toLowerCase());
    if (metHoofdletter) {
      gevonden.push(`Je schrijft <code>${maakVeilig(naam)}</code>, maar het moet <code>${maakVeilig(metHoofdletter)}</code> zijn. Hoofdletters maken verschil!`);
      continue;
    }
    const bedoeld = lijktOp(naam, toegestaan);
    gevonden.push(
      bedoeld
        ? `Ik ken <code>${maakVeilig(naam)}</code> niet. Bedoel je <code>${maakVeilig(bedoeld)}</code>?`
        : `Ik ken het woord <code>${maakVeilig(naam)}</code> niet. Heb je een tikfout gemaakt, of ben je <code>let</code> vergeten?`
    );
  }

  for (const [, voor, na] of schoon.matchAll(/\b(teken|speler|obstakel|spel)\.([A-Za-z_]\w*)/g)) {
    const lijst = EIGENSCHAPPEN[voor];
    if (lijst.includes(na)) continue;
    const bedoeld = lijktOp(na, lijst);
    gevonden.push(
      bedoeld
        ? `<code>${voor}.${maakVeilig(na)}</code> bestaat niet. Bedoel je <code>${voor}.${bedoeld}</code>?`
        : `<code>${voor}.${maakVeilig(na)}</code> bestaat niet. Wat wel kan: ${lijst.map((e) => `<code>${voor}.${e}</code>`).join(", ")}.`
    );
  }

  // 4. Kleuren die de computer niet kent
  regels.forEach((regel, i) => {
    const treffer = regel.replace(/\/\/.*$/, "").match(/teken\.(\w+)\s*\((.*)\)/);
    if (!treffer) return;
    const teksten = [...treffer[2].matchAll(/"([^"]*)"/g)].map((m) => m[1]);
    const kleur = treffer[1] === "tekst" ? teksten[1] : teksten[0];
    if (kleur === undefined) return;
    const bekend = KLEUREN[kleur.trim().toLowerCase()] || (window.CSS && CSS.supports("color", kleur));
    if (bekend) return;
    const bedoeld = lijktOp(kleur, Object.keys(KLEUREN));
    gevonden.push(
      `Op <strong>regel ${i + 1}</strong> ken ik de kleur <code>"${maakVeilig(kleur)}"</code> niet` +
        (bedoeld ? `. Bedoel je <code>"${bedoeld}"</code>?` : ". Vraag me maar welke kleuren er zijn.")
    );
  });

  // 5. Bij het ontwerpen: wordt er vanaf x en y getekend?
  if (hulp.ontwerp) {
    regels.forEach((regel, i) => {
      const s = zonderCommentaar[i];
      if (/teken\.\w+\s*\(/.test(s) && !/\bx\b/.test(s) && !/\by\b/.test(s)) {
        gevonden.push(`Op <strong>regel ${i + 1}</strong> teken je zonder <code>x</code> en <code>y</code>. Dat stukje beweegt straks niet mee met je figuur. Schrijf bijvoorbeeld <code>x + 10</code> in plaats van een vast getal.`);
      }
    });
  }

  // 6. Staan de belangrijke regels van deze stap er nog?
  for (const [patroon, uitleg] of hulp.controles) {
    if (!patroon.test(schoon)) gevonden.push(uitleg);
  }

  return gevonden;
}

/* ========== Het gesprek ========== */

const robotGesprek = document.getElementById("robot-gesprek");
const robotVraagVeld = document.getElementById("robot-vraag");
let tipNiveau = 0;

function robotZegt(html) {
  const bericht = document.createElement("div");
  bericht.className = "robot-bericht";
  bericht.innerHTML = `<span class="robot-naam" aria-hidden="true">&#129302;</span><div>${html}</div>`;
  robotGesprek.appendChild(bericht);
  robotGesprek.scrollTop = robotGesprek.scrollHeight;
}

function jijZegt(tekst) {
  const bericht = document.createElement("div");
  bericht.className = "robot-bericht jij";
  bericht.textContent = tekst; // textContent: wat de bezoeker typt, wordt nooit als HTML uitgevoerd
  robotGesprek.appendChild(bericht);
}

function begroet() {
  robotGesprek.innerHTML = "";
  tipNiveau = 0;
  robotZegt(
    `Hoi! Ik ben de hulprobot. Ik help je bij <strong>stap ${huidigeStap + 1}: ${maakVeilig(STAPPEN[huidigeStap].titel)}</strong>. ` +
      "Kies een knop of typ een vraag."
  );
}

function kijkNaarCode() {
  jijZegt("Kijk naar mijn code");
  const code = codeVak.value;
  const stap = STAPPEN[huidigeStap];

  if (code.trim() === "") {
    robotZegt("Je codevak is leeg! Klik op <strong>Begin opnieuw</strong> om de originele code terug te krijgen.");
    return;
  }

  const gevonden = bekijkCode(code, huidigeStap);
  if (gevonden.length > 0) {
    const eerste = gevonden.slice(0, 3);
    robotZegt(
      (gevonden.length === 1 ? "Ik zie iets dat je kunt verbeteren:" : "Ik zie een paar dingen:") +
        "<ul>" + eerste.map((g) => `<li>${g}</li>`).join("") + "</ul>" +
        (gevonden.length > 3 ? "Los deze eerst op, dan kijk ik daarna verder." : "")
    );
    return;
  }

  if (code.trim() === stap.code.trim()) {
    robotZegt(
      "Je code is nog precies hetzelfde als aan het begin. Druk eerst op <strong>&#9654; Probeer het!</strong> om te zien wat hij doet. " +
        "Daarna ga je aan de slag met de opdracht. Snap je die niet? Klik dan op <strong>Ik snap de opdracht niet</strong>."
    );
    return;
  }

  robotZegt(
    "Ik zie geen fouten in je code. Goed bezig! Druk op <strong>&#9654; Probeer het!</strong> om hem uit te voeren. " +
      "Doet hij toch niet wat je wilt? Vraag me dan om een tip."
  );
}

function geefTip() {
  jijZegt("Geef me een tip");
  const hulp = HULP_PER_STAP[huidigeStap];
  if (tipNiveau === 0) {
    robotZegt("Tip: " + hulp.tip);
  } else if (tipNiveau === 1) {
    robotZegt("Nog een tip, iets meer voorgezegd:" + STAPPEN[huidigeStap].hint);
  } else {
    robotZegt(
      "Meer tips heb ik niet voor deze stap. Probeer <strong>Kijk naar mijn code</strong>, " +
        "of klik op <strong>Begin opnieuw</strong> en verander dan steeds maar één ding tegelijk."
    );
  }
  tipNiveau++;
}

function legOpdrachtUit() {
  jijZegt("Ik snap de opdracht niet");
  robotZegt("Geen probleem, ik leg het simpeler uit. " + HULP_PER_STAP[huidigeStap].simpel);
}

function beantwoordVraag(vraag) {
  jijZegt(vraag);
  const woorden = vraag
    .toLowerCase()
    .replace(/[?!.,]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  let beste = null;
  let besteScore = 0;
  for (const item of VRAGEN) {
    const score = item.woorden.filter((w) => woorden.includes(w)).length;
    if (score > besteScore) {
      beste = item;
      besteScore = score;
    }
  }

  if (beste) {
    robotZegt(typeof beste.antwoord === "function" ? beste.antwoord() : beste.antwoord);
  } else {
    robotZegt(
      "Sorry, die vraag snap ik niet. Ik ben geen echte AI, ik ken alleen een paar onderwerpen. " +
        "Probeer woorden als <em>variabele</em>, <em>if</em>, <em>kleur</em>, <em>springen</em> of <em>haakjes</em>. " +
        "Of klik op <strong>Kijk naar mijn code</strong>."
    );
  }
}

/* ========== Knoppen ========== */

document.getElementById("robot-kijk").addEventListener("click", kijkNaarCode);
document.getElementById("robot-tip").addEventListener("click", geefTip);
document.getElementById("robot-opdracht").addEventListener("click", legOpdrachtUit);

// Knoppen voor de veelgestelde vragen
const vraagKnoppen = document.getElementById("robot-vragen");
for (const item of VRAGEN.filter((v) => v.knop)) {
  const knop = document.createElement("button");
  knop.type = "button";
  knop.className = "robot-knop klein-knop";
  knop.textContent = item.knop;
  knop.addEventListener("click", () => beantwoordVraag(item.knop));
  vraagKnoppen.appendChild(knop);
}

document.getElementById("robot-formulier").addEventListener("submit", (e) => {
  e.preventDefault(); // de pagina niet herladen
  const vraag = robotVraagVeld.value.trim();
  if (vraag === "") return;
  beantwoordVraag(vraag);
  robotVraagVeld.value = "";
});

// Bij een nieuwe stap begint de hulprobot opnieuw
document.getElementById("knop-vorige").addEventListener("click", begroet);
document.getElementById("knop-volgende").addEventListener("click", begroet);

begroet();
