/*
  Programmeer-game: leer stap voor stap je eigen springgame maken.

  Hoe dit bestand in elkaar zit:
  1. Instellingen en kleuren
  2. De tekenopdrachten (teken.rechthoek, teken.cirkel, ...)
  3. Alle stappen: uitleg, begincode, opdracht en hint
  4. De code van de bezoeker uitvoeren (eenmalig of 60 keer per seconde)
  5. Vriendelijke foutmeldingen
  6. Knoppen, toetsenbord en bewaren
*/

"use strict";

/* ========== 1. Instellingen en kleuren ========== */

const BREEDTE = 600;          // breedte van het speelveld
const HOOGTE = 200;           // hoogte van het speelveld
const GROND = 170;            // op deze hoogte begint de grond
const FIGUUR_B = 40;          // breedte van het vak van de figuur
const FIGUUR_H = 40;          // hoogte van het vak van de figuur
const OBSTAKEL_B = 30;        // breedte van het vak van het obstakel
const OBSTAKEL_H = 40;        // hoogte van het vak van het obstakel
const SPELER_X = 60;          // vaste plek van de speler, van links

const OPSLAG = "fedde-game-";  // voorvoegsel voor bewaren in de browser

// Nederlandse kleurnamen, zodat bezoekers "rood" kunnen schrijven in plaats van "red".
const KLEUREN = {
  rood: "#ef4444",
  donkerrood: "#991b1b",
  oranje: "#f97316",
  geel: "#facc15",
  groen: "#4ade80",
  donkergroen: "#166534",
  lichtgroen: "#bbf7d0",
  blauw: "#3b82f6",
  lichtblauw: "#7dd3fc",
  donkerblauw: "#1e3a8a",
  paars: "#a855f7",
  roze: "#f472b6",
  bruin: "#92400e",
  wit: "#ffffff",
  zwart: "#000000",
  grijs: "#9ca3af",
  lichtgrijs: "#d1d5db",
  donkergrijs: "#4b5563",
  goud: "#eab308",
  zilver: "#cbd5e1",
};

function vertaalKleur(kleur) {
  if (typeof kleur !== "string") return KLEUREN.wit;
  const naam = kleur.trim().toLowerCase();
  return KLEUREN[naam] || kleur; // onbekend? dan proberen we het als gewone CSS-kleur
}

/* ========== 2. De tekenopdrachten ========== */

const canvas = document.getElementById("speelveld");
const ctx = canvas.getContext("2d");

function controleerGetallen(opdracht, waarden) {
  for (const [naam, waarde] of Object.entries(waarden)) {
    if (typeof waarde !== "number" || Number.isNaN(waarde)) {
      throw new Error(
        `Bij ${opdracht} is "${naam}" geen getal. Controleer of je alle getallen hebt ingevuld, gescheiden door komma's.`
      );
    }
  }
}

// Dit zijn de opdrachten die bezoekers in hun code gebruiken.
const teken = {
  rechthoek(x, y, breedte, hoogte, kleur) {
    controleerGetallen("teken.rechthoek", { x, y, breedte, hoogte });
    ctx.fillStyle = vertaalKleur(kleur);
    ctx.fillRect(x, y, breedte, hoogte);
  },
  cirkel(x, y, straal, kleur) {
    controleerGetallen("teken.cirkel", { x, y, straal });
    ctx.fillStyle = vertaalKleur(kleur);
    ctx.beginPath();
    ctx.arc(x, y, Math.abs(straal), 0, Math.PI * 2);
    ctx.fill();
  },
  driehoek(x1, y1, x2, y2, x3, y3, kleur) {
    controleerGetallen("teken.driehoek", { x1, y1, x2, y2, x3, y3 });
    ctx.fillStyle = vertaalKleur(kleur);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    ctx.fill();
  },
  tekst(tekst, x, y, kleur, grootte) {
    controleerGetallen("teken.tekst", { x, y });
    ctx.fillStyle = vertaalKleur(kleur);
    ctx.font = `bold ${typeof grootte === "number" ? grootte : 20}px system-ui, sans-serif`;
    ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left";
    ctx.fillText(String(tekst), x, y);
  },
};

/* ========== 3. Alle stappen ========== */

// Soorten stappen:
//  "teken"    : de code wordt één keer uitgevoerd
//  "ontwerp"  : de bezoeker ontwerpt de figuur of het obstakel (ingezoomd)
//  "spel"     : de code wordt 60 keer per seconde uitgevoerd

const STAPPEN = [
  {
    titel: "Wat is programmeren?",
    soort: "teken",
    uitleg: `
      <p>Programmeren is <strong>de computer opdrachten geven</strong>. De computer doet
      precies wat je zegt: niet meer en niet minder. Die opdrachten schrijf je in een
      <strong>programmeertaal</strong>. Hier gebruik je <strong>JavaScript</strong>,
      de taal waarmee websites en browsergames worden gemaakt.</p>
      <p>In het codevak staat al je eerste programma. Druk op
      <strong>&#9654; Probeer het!</strong> en kijk wat er op het speelveld verschijnt.</p>
      <h3>Wat staat er precies?</h3>
      <ul>
        <li><code>//</code> Regels die hiermee beginnen zijn <strong>uitleg voor mensen</strong>.
        De computer slaat ze over. Dat heet een <em>commentaar</em>.</li>
        <li><code>teken.tekst</code> is de opdracht: "teken tekst".</li>
        <li>Tussen de haakjes <code>( )</code> staat wat de computer moet weten, gescheiden
        door komma's: <strong>welke tekst</strong>, <strong>waar</strong> (twee getallen)
        en <strong>welke kleur</strong>.</li>
        <li>Tekst staat altijd tussen <strong>aanhalingstekens</strong> <code>" "</code>.
        Zo weet de computer waar de tekst begint en eindigt.</li>
        <li>De puntkomma <code>;</code> aan het eind betekent: einde van de opdracht.
        Net als een punt aan het eind van een zin.</li>
      </ul>`,
    code: `// Regels die beginnen met // zijn uitleg voor mensen.
// De computer slaat ze over.

teken.tekst("Hallo wereld!", 40, 100, "wit");
`,
    opdracht: `
      <p>Verander <code>Hallo wereld!</code> in je eigen naam en druk op
      <strong>&#9654; Probeer het!</strong>.</p>
      <p>Gelukt? Verander dan <code>"wit"</code> in <code>"geel"</code>.</p>`,
    hint: `
      <p>Laat de aanhalingstekens <code>"</code> staan. Je verandert alleen de tekst
      ertussen, bijvoorbeeld: <code>teken.tekst("Hoi, ik ben Sam!", 40, 100, "geel");</code></p>`,
  },

  {
    titel: "Het speelveld",
    soort: "teken",
    raster: true,
    uitleg: `
      <p>Om iets te tekenen moet de computer weten <strong>waar</strong>. Het speelveld
      werkt als een rooster met twee getallen:</p>
      <ul>
        <li><strong>x</strong> = hoe ver naar <strong>rechts</strong>.
        Helemaal links is 0, helemaal rechts is 600.</li>
        <li><strong>y</strong> = hoe ver naar <strong>beneden</strong>.
        Helemaal boven is 0, helemaal onder is 200.</li>
      </ul>
      <p>Let op: y telt <strong>naar beneden</strong>, niet naar boven zoals bij wiskunde.
      Beweeg met je muis over het speelveld om x en y te zien.</p>
      <h3>Een rechthoek tekenen</h3>
      <p><code>teken.rechthoek(x, y, breedte, hoogte, kleur)</code></p>
      <p>x en y zijn de plek van de <strong>linkerbovenhoek</strong> van de rechthoek.
      Is de breedte gelijk aan de hoogte? Dan krijg je een vierkant.</p>`,
    code: `// teken.rechthoek(x, y, breedte, hoogte, kleur)

teken.rechthoek(50, 50, 80, 80, "groen");
`,
    opdracht: `
      <p>Verplaats het vierkant naar <strong>rechtsonder</strong>.</p>
      <p>Teken daarna op een nieuwe regel een <strong>tweede rechthoek</strong> in een
      andere kleur.</p>`,
    hint: `
      <p>Rechtsonder betekent: een grote x (bijvoorbeeld <code>500</code>) en een grote y
      (bijvoorbeeld <code>110</code>). Het vierkant is 80 hoog en het veld 200, dus y mag
      niet groter zijn dan 120.</p>
      <p>Kleuren die je kunt gebruiken: rood, oranje, geel, groen, blauw, lichtblauw, paars,
      roze, bruin, wit, zwart, grijs, goud en zilver.</p>`,
  },

  {
    titel: "Ontwerp je eigen figuur",
    soort: "ontwerp",
    ontwerp: "figuur",
    uitleg: `
      <p>Nu maak je de <strong>held van je game</strong>! Je mag hem helemaal zelf
      ontwerpen: een poppetje, een dier, een robot, een auto... Het speelveld is
      ingezoomd, zodat je goed ziet wat je tekent.</p>
      <h3>Teken vanaf x en y</h3>
      <p>In deze stap zijn <code>x</code> en <code>y</code> de linkerbovenhoek van je
      figuur. Alles teken je vanaf die plek:</p>
      <ul>
        <li><code>x + 10</code> betekent: 10 stapjes rechts van de linkerbovenhoek.</li>
        <li><code>y + 20</code> betekent: 20 stapjes eronder.</li>
        <li><code>y - 8</code> betekent: 8 stapjes erboven.</li>
      </ul>
      <p><strong>Waarom zo?</strong> Straks gaat je figuur springen. Dan veranderen
      x en y, en verhuist je hele tekening vanzelf mee.</p>
      <p>Je figuur past in een vak van <strong>40 breed en 40 hoog</strong>: de
      stippellijn. Alleen dat vak telt straks als je ergens tegenaan botst.</p>
      <h3>Opdrachten om mee te tekenen</h3>
      <ul>
        <li><code>teken.rechthoek(x, y, breedte, hoogte, kleur)</code></li>
        <li><code>teken.cirkel(x, y, straal, kleur)</code>: x en y zijn hier het
        <strong>midden</strong> van de cirkel. De straal is de afstand van het midden
        tot de rand.</li>
        <li><code>teken.driehoek(x1, y1, x2, y2, x3, y3, kleur)</code>: de drie
        hoekpunten van de driehoek.</li>
      </ul>
      <p>Je ontwerp wordt <strong>automatisch bewaard</strong> als je op
      <strong>&#9654; Probeer het!</strong> drukt. In de volgende stappen speel je ermee.</p>`,
    code: `// Dit is jouw figuur. Verander alles wat je wilt!
// x en y zijn de linkerbovenhoek van je figuur.

// Het lijf: een oranje vierkant
teken.rechthoek(x, y, 40, 40, "oranje");

// Een oog: een witte cirkel met een zwarte pupil
teken.cirkel(x + 28, y + 12, 6, "wit");
teken.cirkel(x + 30, y + 12, 3, "zwart");

// Een mond
teken.rechthoek(x + 22, y + 26, 14, 4, "zwart");
`,
    opdracht: `
      <p>Maak de figuur <strong>helemaal van jezelf</strong>: andere kleuren, een tweede
      oog, oren, een pet, een hockeystick... Blijf zoveel mogelijk binnen de stippellijn.</p>`,
    hint: `
      <p>Een pet: <code>teken.rechthoek(x + 4, y - 6, 32, 6, "blauw");</code></p>
      <p>Een oor als driehoek: <code>teken.driehoek(x, y, x + 10, y - 10, x + 14, y, "oranje");</code></p>
      <p>Iets lukt niet meer? Druk op <strong>Begin opnieuw</strong>.</p>`,
  },

  {
    titel: "Onthouden met variabelen",
    soort: "teken",
    raster: true,
    uitleg: `
      <p>Een <strong>variabele</strong> is een doosje met een naam, waarin de computer
      iets bewaart.</p>
      <p><code>let x = 100;</code> betekent: "maak een doosje met de naam <em>x</em> en
      stop er 100 in". Als je daarna <code>x</code> schrijft, pakt de computer wat erin zit.</p>
      <p><code>tekenFiguur(x, y)</code> is een opdracht die <strong>jouw figuur uit stap 3</strong>
      tekent, op de plek x, y.</p>
      <h3>Rekenen</h3>
      <p>Met variabelen kun je rekenen: <code>x + 100</code> is "wat er in x zit, plus 100".</p>`,
    code: `// Maak twee variabelen (doosjes) en stop er een getal in
let x = 100;
let y = 80;

// Teken jouw figuur op de plek x, y
tekenFiguur(x, y);

// Teken nog een figuur, 100 stapjes verder naar rechts
tekenFiguur(x + 100, y);
`,
    opdracht: `
      <p>Verander <code>let x = 100;</code> in <code>let x = 300;</code>. Zie je dat
      <strong>allebei</strong> de figuren verschuiven? Dat is de kracht van een variabele:
      één keer veranderen, en overal verandert het mee.</p>
      <p>Teken daarna een <strong>derde figuur</strong>.</p>`,
    hint: `
      <p>Een derde figuur nog verder naar rechts: <code>tekenFiguur(x + 200, y);</code></p>
      <p>Komt hij buiten beeld? Maak x dan weer kleiner.</p>`,
  },

  {
    titel: "Beweging en zwaartekracht",
    soort: "spel",
    startInDeLucht: true,
    uitleg: `
      <p>Een game werkt als een <strong>flipboekje</strong>: de computer tekent heel snel
      plaatjes achter elkaar, die steeds een klein beetje anders zijn. Zo lijkt het
      alsof dingen bewegen.</p>
      <p>Daarom wordt de code in deze stap niet één keer uitgevoerd, maar
      <strong>60 keer per seconde</strong>! Eén keer heet een <em>beurt</em>.</p>
      <h3>Nieuwe woorden</h3>
      <ul>
        <li><code>speler.y</code> is de hoogte van je figuur. Lees het als "de y van de speler".</li>
        <li><code>speler.snelheid</code> is hoe snel je figuur valt.</li>
        <li><code>=</code> betekent bij programmeren niet "is gelijk aan", maar
        <strong>"stop erin"</strong>. <code>speler.y = speler.y + speler.snelheid;</code>
        betekent: "de nieuwe y is de oude y plus de snelheid".</li>
      </ul>
      <p>Elke beurt komt er een beetje <strong>zwaartekracht</strong> bij de snelheid.
      Zo val je steeds sneller, net als in het echt.</p>
      <p>Dat je figuur niet door de grond zakt, regelt de game zelf.</p>`,
    code: `// Deze code wordt 60 keer per seconde uitgevoerd!

let zwaartekracht = 0.5;

// Elke beurt val je een beetje sneller...
speler.snelheid = speler.snelheid + zwaartekracht;

// ...en beweeg je met die snelheid naar beneden
speler.y = speler.y + speler.snelheid;
`,
    opdracht: `
      <p>Druk op <strong>&#9654; Probeer het!</strong>: je figuur valt naar beneden.</p>
      <p>Maak de zwaartekracht <code>0.1</code> (zoals op de maan) en daarna
      <code>2</code> (een zware planeet). Let op: bij programmeren schrijf je een
      <strong>punt</strong> in plaats van een komma, dus <code>0.1</code> en niet
      <code>0,1</code>.</p>
      <p>Wat gebeurt er als je <code>0</code> invult?</p>`,
    hint: `
      <p>Bij <code>0</code> komt er nooit snelheid bij, dus je figuur blijft in de lucht
      hangen.</p>`,
  },

  {
    titel: "Springen",
    soort: "spel",
    uitleg: `
      <p>Nu ga je de game <strong>besturen</strong>. Daarvoor heb je een van de
      belangrijkste woorden van programmeren nodig: <code>if</code>. Dat is Engels voor
      <strong>"als"</strong>.</p>
      <p><code>if (voorwaarde) { ... }</code> betekent: "<strong>als</strong> de
      voorwaarde klopt, <strong>doe dan</strong> wat tussen de accolades <code>{ }</code>
      staat". Klopt de voorwaarde niet, dan slaat de computer dat stuk over.</p>
      <h3>Nieuwe woorden</h3>
      <ul>
        <li><code>knopIngedrukt</code> klopt als je op de <strong>spatiebalk</strong>,
        het <strong>pijltje omhoog</strong> of op het speelveld <strong>tikt</strong>.</li>
        <li><code>speler.opDeGrond</code> klopt als je figuur op de grond staat.
        Zo kun je niet in de lucht nog een keer springen.</li>
        <li><code>&amp;&amp;</code> betekent <strong>"en"</strong>: allebei moeten kloppen.</li>
      </ul>
      <p>Bij een sprong krijg je snelheid <strong>omhoog</strong>. Omdat y naar beneden
      telt, is omhoog een <strong>min</strong>-getal: <code>-springkracht</code>.
      De zwaartekracht trekt je daarna vanzelf weer naar beneden.</p>
      <p>De code van de vorige stap staat er al. Er is alleen een stukje bijgekomen.</p>`,
    code: `let zwaartekracht = 0.5;
let springkracht = 10;

// ALS de knop is ingedrukt EN je op de grond staat...
if (knopIngedrukt && speler.opDeGrond) {
  // ...dan krijg je snelheid omhoog (min is omhoog!)
  speler.snelheid = -springkracht;
}

speler.snelheid = speler.snelheid + zwaartekracht;
speler.y = speler.y + speler.snelheid;
`,
    opdracht: `
      <p>Druk op <strong>&#9654; Probeer het!</strong> en spring met de
      <strong>spatiebalk</strong>, of tik op het speelveld.</p>
      <p>Probeer een <code>springkracht</code> van <code>5</code> en van <code>15</code>.</p>
      <p><strong>Uitdaging:</strong> wat gebeurt er als je <code>&amp;&amp; speler.opDeGrond</code>
      weghaalt?</p>`,
    hint: `
      <p>Zonder <code>&amp;&amp; speler.opDeGrond</code> controleert de computer niet meer of
      je op de grond staat. Houd de spatiebalk ingedrukt en je kunt vliegen!</p>`,
  },

  {
    titel: "Ontwerp je obstakel",
    soort: "ontwerp",
    ontwerp: "obstakel",
    uitleg: `
      <p>Een springgame heeft iets nodig om overheen te springen: een
      <strong>obstakel</strong>. Ook dat ontwerp je zelf, op dezelfde manier als je figuur.
      Een steen, een pion, een hek, een hockeystick...</p>
      <p>Het obstakel past in een vak van <strong>30 breed en 40 hoog</strong>: de
      stippellijn.</p>
      <h3>Een driehoek tekenen</h3>
      <p><code>teken.driehoek(x1, y1, x2, y2, x3, y3, kleur)</code> heeft drie
      <strong>hoekpunten</strong> nodig, elk met een x en een y. De computer trekt er
      lijnen tussen en kleurt hem in.</p>
      <p>Je ontwerp wordt weer automatisch bewaard als je op
      <strong>&#9654; Probeer het!</strong> drukt.</p>`,
    code: `// Dit is jouw obstakel. Verander alles wat je wilt!
// x en y zijn weer de linkerbovenhoek.

// Een grijze steen...
teken.rechthoek(x, y + 15, 30, 25, "grijs");

// ...met een punt erop (drie hoekpunten)
teken.driehoek(x, y + 15, x + 15, y, x + 30, y + 15, "grijs");
`,
    opdracht: `
      <p>Ontwerp je <strong>eigen obstakel</strong>. Blijf binnen de stippellijn, anders
      lijkt het oneerlijk als je ergens wel of niet tegenaan botst.</p>`,
    hint: `
      <p>Een oranje pion (verkeerskegel):</p>
      <p><code>teken.driehoek(x + 15, y, x, y + 40, x + 30, y + 40, "oranje");</code><br>
      <code>teken.rechthoek(x + 8, y + 20, 14, 5, "wit");</code></p>`,
  },

  {
    titel: "Laat het obstakel bewegen",
    soort: "spel",
    metObstakel: true,
    uitleg: `
      <p>Je figuur blijft op dezelfde plek. Het <strong>obstakel</strong> komt naar jou toe.
      Daardoor lijkt het alsof je figuur vooruit rent.</p>
      <ul>
        <li><code>obstakel.x</code> is de plek van het obstakel, van links.</li>
        <li>Elke beurt maak je <code>obstakel.x</code> een beetje <strong>kleiner</strong>.
        Dan schuift het obstakel naar links.</li>
        <li>Is het obstakel links uit beeld? Dan zet je het weer helemaal
        <strong>rechts</strong>, op 600. Zo komt er steeds een nieuw obstakel aan.</li>
        <li><code>&lt;</code> betekent <strong>"kleiner dan"</strong>.
        <code>obstakel.x &lt; -30</code> klopt als het obstakel links uit beeld is.</li>
      </ul>`,
    code: `let zwaartekracht = 0.5;
let springkracht = 10;
let obstakelSnelheid = 5;

// Springen
if (knopIngedrukt && speler.opDeGrond) {
  speler.snelheid = -springkracht;
}
speler.snelheid = speler.snelheid + zwaartekracht;
speler.y = speler.y + speler.snelheid;

// Het obstakel schuift elke beurt een stukje naar links
obstakel.x = obstakel.x - obstakelSnelheid;

// Links uit beeld? Dan begint het weer helemaal rechts
if (obstakel.x < -30) {
  obstakel.x = 600;
}
`,
    opdracht: `
      <p>Spring over het obstakel. Merk je iets vreemds? Je kunt er ook
      <strong>gewoon doorheen lopen</strong>! Dat los je op in de volgende stap.</p>
      <p>Probeer een <code>obstakelSnelheid</code> van <code>2</code> en van <code>10</code>.</p>`,
    hint: `
      <p>Gaat het obstakel helemaal niet bewegen? Controleer dan of er een
      <strong>min</strong> staat in <code>obstakel.x - obstakelSnelheid</code>.
      Met een plus gaat het obstakel naar rechts, de verkeerde kant op.</p>`,
  },

  {
    titel: "Botsen: game over!",
    soort: "spel",
    metObstakel: true,
    uitleg: `
      <p>Voor de computer zijn je figuur en je obstakel gewoon twee tekeningen. Hij merkt
      niet vanzelf dat ze elkaar raken. Dat moet <strong>jij</strong> hem laten
      controleren, en dat gebeurt weer met een <code>if</code>.</p>
      <ul>
        <li><code>raakt(speler, obstakel)</code> kijkt of het vak van je figuur (de
        stippellijn uit stap 3) het vak van je obstakel raakt.</li>
        <li><code>gameOver()</code> stopt het spel.</li>
      </ul>
      <p>Na een game over speel je opnieuw met de spatiebalk of door op het speelveld te
      tikken.</p>`,
    code: `let zwaartekracht = 0.5;
let springkracht = 10;
let obstakelSnelheid = 5;

// Springen
if (knopIngedrukt && speler.opDeGrond) {
  speler.snelheid = -springkracht;
}
speler.snelheid = speler.snelheid + zwaartekracht;
speler.y = speler.y + speler.snelheid;

// Het obstakel bewegen
obstakel.x = obstakel.x - obstakelSnelheid;
if (obstakel.x < -30) {
  obstakel.x = 600;
}

// Raak je het obstakel? Dan is het game over!
if (raakt(speler, obstakel)) {
  gameOver();
}
`,
    opdracht: `
      <p>Speel de game. Hoe vaak kom je over het obstakel?</p>
      <p>Te makkelijk of te moeilijk? Verander de getallen bovenaan, bijvoorbeeld de
      <code>obstakelSnelheid</code>.</p>`,
    hint: `
      <p>Te moeilijk? Maak de <code>obstakelSnelheid</code> lager of de
      <code>springkracht</code> hoger. Wil je onsterfelijk zijn? Zet dan
      <code>//</code> voor <code>gameOver();</code>. Dan slaat de computer die regel over.</p>`,
  },

  {
    titel: "Score en steeds sneller",
    soort: "spel",
    metObstakel: true,
    metScore: true,
    uitleg: `
      <p>De laatste stap! Een echte game heeft een <strong>score</strong>, en wordt steeds
      <strong>moeilijker</strong>.</p>
      <ul>
        <li><code>spel.score</code> is je aantal punten. Elke beurt komt er 1 bij.</li>
        <li>Met <code>+</code> kun je ook <strong>tekst en getallen aan elkaar plakken</strong>:
        <code>"Score: " + spel.score</code> wordt bijvoorbeeld <em>Score: 240</em>.</li>
        <li><code>/</code> betekent <strong>"gedeeld door"</strong>.
        <code>5 + spel.score / 300</code> betekent: hoe hoger je score, hoe sneller het obstakel.</li>
      </ul>`,
    code: `let zwaartekracht = 0.5;
let springkracht = 10;

// Hoe hoger je score, hoe sneller het obstakel
let obstakelSnelheid = 5 + spel.score / 300;

// Elke beurt krijg je 1 punt
spel.score = spel.score + 1;

// Laat de score rechtsboven zien
teken.tekst("Score: " + spel.score, 440, 30, "wit");

// Springen
if (knopIngedrukt && speler.opDeGrond) {
  speler.snelheid = -springkracht;
}
speler.snelheid = speler.snelheid + zwaartekracht;
speler.y = speler.y + speler.snelheid;

// Het obstakel bewegen
obstakel.x = obstakel.x - obstakelSnelheid;
if (obstakel.x < -30) {
  obstakel.x = 600;
}

// Botsen
if (raakt(speler, obstakel)) {
  gameOver();
}
`,
    opdracht: `
      <p>Dit is je <strong>complete game</strong>! Speel hem en probeer je beste score te
      verbeteren.</p>
      <p>Maak hem daarna echt van jou: verander de kleur van de score, laat hem sneller of
      langzamer moeilijker worden, of verander de tekst <code>"Score: "</code>.</p>`,
    hint: `
      <p>Wordt het te snel te moeilijk? Maak het getal achter <code>/</code> groter,
      bijvoorbeeld <code>spel.score / 600</code>.</p>`,
    afsluiting: `
      <h3>Gefeliciteerd, je bent nu een programmeur!</h3>
      <p>Je hebt van niets een echte game gemaakt. Dit heb je geleerd:</p>
      <ul>
        <li><strong>Opdrachten</strong> geven, zoals <code>teken.rechthoek(...)</code></li>
        <li>Werken met <strong>x en y</strong> op een speelveld</li>
        <li><strong>Variabelen</strong>: doosjes die iets onthouden</li>
        <li>De <strong>game-loop</strong>: code die 60 keer per seconde wordt uitgevoerd</li>
        <li><code>if</code>: <strong>als ... dan ...</strong></li>
        <li><strong>Botsingen</strong> controleren en een <strong>score</strong> bijhouden</li>
      </ul>
      <p>Smaakt dit naar meer? Op <a href="https://scratch.mit.edu">Scratch</a> en
      <a href="https://www.freecodecamp.org">freeCodeCamp</a> kun je gratis verder leren.</p>`,
  },
];

/* ========== 4. De code van de bezoeker uitvoeren ========== */

let huidigeStap = 0;
let animatie = null;        // het nummer van de lopende animatie
let spelFunctie = null;     // de code van de bezoeker, klaar om uit te voeren
let speler, obstakel, spel; // de toestand van het spel
let isGameOver = false;
let gameOverMoment = 0;
let besteScore = Number(leesOp("beste-score")) || 0;
let knopIsIngedrukt = false;

// Het speelveld leegmaken en de achtergrond tekenen
function tekenAchtergrond(metGrond) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#0b100d";
  ctx.fillRect(0, 0, BREEDTE, HOOGTE);
  if (metGrond) {
    ctx.fillStyle = "#14532d";
    ctx.fillRect(0, GROND, BREEDTE, HOOGTE - GROND);
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(0, GROND, BREEDTE, 2);
  }
}

function tekenRaster() {
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.font = "10px system-ui, sans-serif";
  for (let x = 50; x < BREEDTE; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, HOOGTE);
    ctx.stroke();
    ctx.fillText(String(x), x + 2, 10);
  }
  for (let y = 50; y < HOOGTE; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(BREEDTE, y + 0.5);
    ctx.stroke();
    ctx.fillText(String(y), 2, y - 2);
  }
}

// Een stippellijn rond het vak van de figuur of het obstakel
function tekenStippelvak(x, y, b, h) {
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
  ctx.lineWidth = 0.5;
  ctx.strokeRect(x, y, b, h);
  ctx.restore();
}

// Vertaalde ontwerpen onthouden, zodat dat niet 60 keer per seconde opnieuw hoeft
const vertaaldeOntwerpen = new Map();

function maakOntwerpFunctie(code) {
  if (!vertaaldeOntwerpen.has(code)) {
    vertaaldeOntwerpen.set(code, new Function("teken", "x", "y", code));
  }
  return vertaaldeOntwerpen.get(code);
}

// Een bewaard ontwerp (figuur of obstakel) tekenen. Gaat er iets mis, dan een simpel blok.
function tekenOntwerp(soort, x, y) {
  const stapNummer = soort === "figuur" ? 2 : 6;
  const code = leesOp("ontwerp-" + soort) || STAPPEN[stapNummer].code;
  try {
    maakOntwerpFunctie(code)(teken, x, y);
  } catch (fout) {
    const b = soort === "figuur" ? FIGUUR_B : OBSTAKEL_B;
    const h = soort === "figuur" ? FIGUUR_H : OBSTAKEL_H;
    teken.rechthoek(x, y, b, h, soort === "figuur" ? "oranje" : "grijs");
  }
}

function tekenFiguur(x, y) {
  controleerGetallen("tekenFiguur", { x, y });
  tekenOntwerp("figuur", x, y);
}

function raakt(a, b) {
  const marge = 4; // een klein beetje genade, zodat het eerlijk voelt
  return (
    a.x + marge < b.x + OBSTAKEL_B &&
    a.x + FIGUUR_B - marge > b.x &&
    a.y + marge < b.y + OBSTAKEL_H &&
    a.y + FIGUUR_H - marge > b.y
  );
}

function gameOver() {
  if (isGameOver) return;
  isGameOver = true;
  gameOverMoment = performance.now();
}

function stopSpel() {
  if (animatie !== null) cancelAnimationFrame(animatie);
  animatie = null;
}

function nieuweSpelToestand(stap) {
  const opGrond = GROND - FIGUUR_H;
  speler = {
    x: SPELER_X,
    y: stap.startInDeLucht ? 0 : opGrond,
    snelheid: 0,
    opDeGrond: !stap.startInDeLucht,
  };
  obstakel = { x: BREEDTE, y: GROND - OBSTAKEL_H };
  spel = { score: 0 };
  isGameOver = false;
}

// Druk op "Probeer het!"
function voerUit() {
  stopSpel();
  const stap = STAPPEN[huidigeStap];
  const code = codeVak.value;
  bewaar("stap-" + huidigeStap, code);

  try {
    if (stap.soort === "teken") {
      tekenAchtergrond(false);
      if (stap.raster) tekenRaster();
      new Function("teken", "tekenFiguur", code)(teken, tekenFiguur);
      toonMelding("Gelukt! Je code is uitgevoerd.", "goed");
    } else if (stap.soort === "ontwerp") {
      voerOntwerpUit(stap, code);
      bewaar("ontwerp-" + stap.ontwerp, code);
      toonMelding(
        stap.ontwerp === "figuur"
          ? "Gelukt! Je figuur is bewaard en doet mee in de volgende stappen."
          : "Gelukt! Je obstakel is bewaard en doet mee in de volgende stappen.",
        "goed"
      );
    } else {
      spelFunctie = new Function(
        "teken", "speler", "obstakel", "spel", "knopIngedrukt", "raakt", "gameOver", "tekenFiguur",
        code
      );
      nieuweSpelToestand(stap);
      toonMelding(
        stap.startInDeLucht
          ? "Je code loopt! Druk opnieuw op Probeer het! om nog een keer te kijken."
          : "Je code loopt! Spring met de spatiebalk of tik op het speelveld.",
        "goed"
      );
      canvas.focus({ preventScroll: true });
      animatie = requestAnimationFrame(speelBeurt);
    }
  } catch (fout) {
    stopSpel();
    toonMelding(vriendelijkeFout(fout), "fout");
  }
}

function voerOntwerpUit(stap, code) {
  const b = stap.ontwerp === "figuur" ? FIGUUR_B : OBSTAKEL_B;
  const h = stap.ontwerp === "figuur" ? FIGUUR_H : OBSTAKEL_H;
  const zoom = 3;
  tekenAchtergrond(false);
  // Inzoomen: alles wordt 3 keer zo groot, met het vak in het midden
  ctx.setTransform(zoom, 0, 0, zoom, (BREEDTE - b * zoom) / 2, (HOOGTE - h * zoom) / 2);
  try {
    new Function("teken", "x", "y", code)(teken, 0, 0);
  } finally {
    tekenStippelvak(0, 0, b, h);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
}

// Eén beurt van het spel: dit gebeurt 60 keer per seconde
function speelBeurt() {
  const stap = STAPPEN[huidigeStap];

  if (!isGameOver) {
    tekenAchtergrond(true);
    speler.opDeGrond = speler.y >= GROND - FIGUUR_H;

    try {
      spelFunctie(teken, speler, obstakel, spel, knopIsIngedrukt, raakt, gameOver, tekenFiguur);
    } catch (fout) {
      stopSpel();
      toonMelding(vriendelijkeFout(fout), "fout");
      return;
    }

    if (!Number.isFinite(speler.y) || !Number.isFinite(obstakel.x)) {
      stopSpel();
      toonMelding(
        "Oeps: speler.y of obstakel.x is geen getal meer. Heb je een tikfout gemaakt in een " +
          "naam, zoals 'snelheid' of 'zwaartekracht'? Klik anders op Begin opnieuw.",
        "fout"
      );
      return;
    }

    // De grond houdt je figuur tegen
    if (speler.y >= GROND - FIGUUR_H) {
      speler.y = GROND - FIGUUR_H;
      if (speler.snelheid > 0) speler.snelheid = 0;
    }

    tekenOntwerp("figuur", speler.x, speler.y);
    if (stap.metObstakel) tekenOntwerp("obstakel", obstakel.x, obstakel.y);

    if (isGameOver) {
      if (stap.metScore && spel.score > besteScore) {
        besteScore = spel.score;
        bewaar("beste-score", String(besteScore));
      }
      tekenGameOver(stap);
    }
  }

  animatie = requestAnimationFrame(speelBeurt);
}

function tekenGameOver(stap) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(11, 16, 13, 0.75)";
  ctx.fillRect(0, 0, BREEDTE, HOOGTE);
  ctx.textAlign = "center";
  ctx.fillStyle = KLEUREN.groen;
  ctx.font = "bold 32px system-ui, sans-serif";
  ctx.fillText("Game over!", BREEDTE / 2, 70);
  ctx.fillStyle = KLEUREN.wit;
  ctx.font = "16px system-ui, sans-serif";
  if (stap.metScore) {
    ctx.fillText(`Score: ${spel.score}   Beste score: ${besteScore}`, BREEDTE / 2, 105);
  }
  ctx.fillText("Druk op de spatiebalk of tik om opnieuw te spelen", BREEDTE / 2, 140);
  ctx.textAlign = "left";
}

function probeerOpnieuwNaGameOver() {
  // Even wachten, zodat je niet per ongeluk meteen opnieuw begint
  if (isGameOver && performance.now() - gameOverMoment > 500) {
    nieuweSpelToestand(STAPPEN[huidigeStap]);
  }
}

// Het speelveld laten zien voordat je op "Probeer het!" drukt
function tekenBeginscherm() {
  const stap = STAPPEN[huidigeStap];
  if (stap.soort === "teken") {
    tekenAchtergrond(false);
    if (stap.raster) tekenRaster();
  } else if (stap.soort === "ontwerp") {
    try {
      voerOntwerpUit(stap, codeVak.value);
    } catch (fout) {
      tekenAchtergrond(false);
    }
    return;
  } else {
    nieuweSpelToestand(stap);
    tekenAchtergrond(true);
    tekenOntwerp("figuur", speler.x, speler.y);
    if (stap.metObstakel) tekenOntwerp("obstakel", BREEDTE - 120, obstakel.y);
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
  ctx.font = "15px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Druk op ▶ Probeer het! om je code uit te voeren", BREEDTE / 2, 30);
  ctx.textAlign = "left";
}

/* ========== 5. Vriendelijke foutmeldingen ========== */

function vindRegel(fout) {
  const stack = String(fout.stack || "");
  // Chrome en Edge: "<anonymous>:5:3", Firefox: "> Function:5:3"
  const treffer = stack.match(/<anonymous>:(\d+):\d+/) || stack.match(/> Function:(\d+):\d+/);
  if (!treffer) return null;
  const regel = Number(treffer[1]) - 2; // de browser telt twee eigen regels mee
  return regel > 0 ? regel : null;
}

function vriendelijkeFout(fout) {
  const bericht = String(fout.message || fout);
  const regel = vindRegel(fout);
  const waar = regel ? ` (op regel ${regel})` : "";
  let uitleg;

  if (fout instanceof ReferenceError) {
    const naam =
      (bericht.match(/^(\S+) is not defined/) || bericht.match(/variable: (\S+)/) || [])[1] || "?";
    uitleg =
      `Ik ken het woord "${naam}" niet${waar}. Heb je een tikfout gemaakt? ` +
      `Let ook op hoofdletters: "Speler" is iets anders dan "speler".`;
  } else if (fout instanceof SyntaxError) {
    if (/end of input|missing \}|expected '\}'|expected expression, got end/i.test(bericht)) {
      uitleg =
        "Er mist een haakje aan het eind. Controleer of elke ( een ) heeft en elke { een }.";
    } else if (/string|unterminated|unexpected eof/i.test(bericht)) {
      uitleg =
        'Er mist een aanhalingsteken ". Tekst moet tussen twee aanhalingstekens staan, zoals "hallo".';
    } else if (/missing \)|expected '\)'|expected \)/i.test(bericht)) {
      uitleg =
        "Er mist een haakje ). Elke ( moet ook weer dicht met een ), meestal vlak voor de ;";
    } else if (/redeclar|already been declared/i.test(bericht)) {
      uitleg =
        "Je gebruikt twee keer let met dezelfde naam. Haal het tweede let weg, of kies een andere naam.";
    } else {
      uitleg =
        "De computer begrijpt een stukje van je code niet. Controleer de haakjes ( ), " +
        'de aanhalingstekens " en de komma\'s. Gebruik je een komma in een getal? ' +
        "Schrijf dan een punt, dus 0.5 in plaats van 0,5.";
    }
  } else if (fout instanceof TypeError && /is not a function/.test(bericht)) {
    const naam = (bericht.match(/(\S+) is not a function/) || [])[1] || "?";
    uitleg = `"${naam}" is geen opdracht die ik ken${waar}. Controleer de spelling, bijvoorbeeld teken.rechthoek.`;
  } else {
    uitleg = bericht + waar;
  }

  return "Oeps! " + uitleg + " Kom je er niet uit? Vraag het de hulprobot.";
}

/* ========== 6. Knoppen, toetsenbord en bewaren ========== */

const codeVak = document.getElementById("code");
const melding = document.getElementById("melding");
const knopVorige = document.getElementById("knop-vorige");
const knopVolgende = document.getElementById("knop-volgende");
const coordinaten = document.getElementById("coordinaten");

function bewaar(sleutel, waarde) {
  try {
    localStorage.setItem(OPSLAG + sleutel, waarde);
  } catch (fout) {
    // Bewaren lukt niet (bijvoorbeeld in privémodus). De game werkt gewoon verder.
  }
}

function leesOp(sleutel) {
  try {
    return localStorage.getItem(OPSLAG + sleutel);
  } catch (fout) {
    return null;
  }
}

function toonMelding(tekst, soort) {
  melding.textContent = tekst;
  melding.className = "melding " + (soort || "");
}

function toonStap(nummer) {
  stopSpel();
  huidigeStap = Math.max(0, Math.min(STAPPEN.length - 1, nummer));
  const stap = STAPPEN[huidigeStap];
  bewaar("huidige-stap", String(huidigeStap));

  document.getElementById("stap-teller").textContent =
    `Stap ${huidigeStap + 1} van ${STAPPEN.length}`;
  document.getElementById("voortgang-vulling").style.width =
    `${((huidigeStap + 1) / STAPPEN.length) * 100}%`;
  document.getElementById("stap-titel").textContent = stap.titel;
  document.getElementById("stap-uitleg").innerHTML = stap.uitleg;
  document.getElementById("stap-opdracht").innerHTML = stap.opdracht;
  document.getElementById("stap-hint").innerHTML = stap.hint;
  document.querySelector(".hint").open = false;

  const afsluiting = document.getElementById("stap-afsluiting");
  afsluiting.hidden = !stap.afsluiting;
  afsluiting.innerHTML = stap.afsluiting || "";

  codeVak.value = leesOp("stap-" + huidigeStap) || stap.code;
  coordinaten.hidden = !stap.raster;

  knopVorige.disabled = huidigeStap === 0;
  knopVolgende.disabled = huidigeStap === STAPPEN.length - 1;

  toonMelding("", "");
  tekenBeginscherm();
}

function naarStap(nummer) {
  toonStap(nummer);
  document.querySelector(".stap").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("knop-probeer").addEventListener("click", voerUit);

document.getElementById("knop-opnieuw").addEventListener("click", () => {
  const stap = STAPPEN[huidigeStap];
  const zeker = window.confirm(
    "Weet je zeker dat je opnieuw wilt beginnen? Je wijzigingen in deze stap gaan dan verloren."
  );
  if (!zeker) return;
  codeVak.value = stap.code;
  bewaar("stap-" + huidigeStap, stap.code);
  if (stap.soort === "ontwerp") bewaar("ontwerp-" + stap.ontwerp, stap.code);
  stopSpel();
  toonMelding("De originele code staat er weer.", "goed");
  tekenBeginscherm();
});

knopVorige.addEventListener("click", () => naarStap(huidigeStap - 1));
knopVolgende.addEventListener("click", () => naarStap(huidigeStap + 1));

// Ctrl + Enter voert de code uit
codeVak.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    voerUit();
  }
});

// Je code tussendoor bewaren, ook als je nog niet op "Probeer het!" hebt gedrukt
codeVak.addEventListener("input", () => bewaar("stap-" + huidigeStap, codeVak.value));

// Springen met de spatiebalk of het pijltje omhoog
function isSpringtoets(e) {
  return e.code === "Space" || e.key === " " || e.key === "ArrowUp";
}

function typtInTekstvak(e) {
  return e.target === codeVak || e.target.tagName === "INPUT";
}

document.addEventListener("keydown", (e) => {
  if (!isSpringtoets(e) || typtInTekstvak(e) || animatie === null) return;
  e.preventDefault(); // anders scrolt de pagina of wordt een knop ingedrukt
  knopIsIngedrukt = true;
  if (!e.repeat) probeerOpnieuwNaGameOver();
});

document.addEventListener("keyup", (e) => {
  if (!isSpringtoets(e)) return;
  knopIsIngedrukt = false;
  if (!typtInTekstvak(e) && animatie !== null) e.preventDefault();
});

// Springen door op het speelveld te tikken of te klikken
canvas.addEventListener("pointerdown", () => {
  if (animatie === null) return;
  knopIsIngedrukt = true;
  probeerOpnieuwNaGameOver();
});
window.addEventListener("pointerup", () => {
  knopIsIngedrukt = false;
});

// x en y laten zien als je over het speelveld beweegt
canvas.addEventListener("pointermove", (e) => {
  if (coordinaten.hidden) return;
  const rand = canvas.getBoundingClientRect();
  const x = Math.round(((e.clientX - rand.left) / rand.width) * BREEDTE);
  const y = Math.round(((e.clientY - rand.top) / rand.height) * HOOGTE);
  coordinaten.textContent = `x = ${x}   y = ${y}`;
});

// Beginnen bij de stap waar je de vorige keer was
toonStap(Number(leesOp("huidige-stap")) || 0);
