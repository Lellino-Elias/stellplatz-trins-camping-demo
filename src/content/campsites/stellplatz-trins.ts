import type { CampsiteConfig } from "../types";

/**
 * Zentralalpen-Stellplatz Trins — Wohnmobilstellplatz der Gemeinde Trins im
 * Gschnitztal (Tirol). Bilderarmer Lead: die Quelle liefert nur EIN echtes
 * Platzfoto (Hero) + ein Logo. Bild-Sektionen (Pillars, CampingFeatures,
 * Galerie, Aktivitäten) bleiben daher ehrlich leer und blenden sich aus —
 * lieber schlank als ein motivfremdes/zweckentfremdetes Bild zeigen.
 * Alle Inhalte aus raw/digest/pages/01.md + prices.md. Du-Anrede durchgehend.
 */
const IMG = "/campsites/stellplatz-trins";

const stellplatzTrins: CampsiteConfig = {
  name: "Zentralalpen-Stellplatz Trins",
  shortName: "Trins",
  slug: "stellplatz-trins",
  ort: "Trins im Gschnitztal",
  region: "Tirol",
  brandKind: "Wohnmobilstellplatz",
  regionLong: "Gschnitztal · Bergsteigerdorf Trins · Tirol · Österreich",

  heroVariant: "center",

  claim: "Mit dem Wohnmobil ins Herz der Zentralalpen",
  claimEmphasis: "Herz der Zentralalpen",
  emailDetail: "der ungestörte Gletscherblick über dem Gschnitztal",
  intro:
    "Mit dem Wohnmobil ins Gschnitztal: ungestörter Blick zum Gletscher, keine Seilbahnen am Horizont und kurze Wege zu Wanderungen, Almen und dem Bergkirchlein St. Magdalena.",

  logo: { src: `${IMG}/logo.png`, alt: "Logo Zentralalpen-Stellplatz Trins" },

  statement: {
    text: "Dein Bergpanorama wird hier nicht von Seilbahnen oder Skipisten gestört.",
    emphasis: "nicht von Seilbahnen oder Skipisten",
  },

  // Bilderarm: nur EIN echtes Platzfoto (im Hero) — keine 3 distinkten Pillar-Bilder
  // vorhanden, also leer → BrandStatement blendet sich aus (kein Bild doppelt nutzen).
  pillars: [],

  usps: [
    "Blick zum Gletscher",
    "Keine Reservierung nötig",
    "Dusche & Wasser inklusive",
    "E-Bike-Verleih im Ort",
    "Bergsteigerdorf Trins",
  ],

  trust: {
    heading: "Darauf ist im Gschnitztal Verlass",
    headingEmphasis: "Verlass",
    intro:
      "Ein einfacher, ehrlicher Wohnmobil-Stellplatz der Gemeinde Trins: 24-Stunden-Ticket am Automaten, Wasser und Sanitär inklusive, dazu Berge, Almen und Wanderwege direkt vor der Tür.",
  },

  awards: [],

  hero: {
    aerial: {
      src: `${IMG}/hero.webp`,
      alt: "Wohnmobile am Zentralalpen-Stellplatz Trins mit Blick ins Gschnitztal",
    },
  },

  // Bilderarm: keine 6 distinkten Feature-Bilder → features leer, Sektion blendet sich aus.
  camping: {
    heading: "Der Stellplatz in Kürze",
    intro:
      "Ankommen, einen freien Platz wählen, Ticket am Automaten lösen — mehr braucht es im Gschnitztal nicht.",
    features: [],
  },

  anreise: {
    heading: "Dein Weg ins Gschnitztal",
    modes: [
      {
        title: "Mit dem Wohnmobil",
        text: "Brennerautobahn A13 bis Ausfahrt 19 Matrei/Steinach, weiter Richtung Steinach und ins Gschnitztal nach Trins — im Ortszentrum links der Beschilderung folgen.",
      },
      {
        title: "Lage in den Bergen",
        text: "Mitten in den Zentralalpen — Innsbruck rund 30 km, der Brenner nur 10 km entfernt.",
      },
      {
        title: "Mit der Bahn",
        text: "Nächster Bahnhof ist Steinach am Brenner; von dort geht es weiter ins Gschnitztal nach Trins.",
      },
    ],
  },

  // Bilderarm: weniger als 4 distinkte Galerie-Bilder → leer, Bento blendet sich aus.
  galerie: {
    heading: "Eindrücke aus Trins",
    headingEmphasis: "Trins",
    intro: "Das Gschnitztal mit Blick zum Gletscher.",
    tag: "Gschnitztal",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz in Trins",
    headingEmphasis: "deinen Platz",
    intro:
      "First Come, First Serve — reservieren kannst du nicht. Du fährst hin, stellst dich auf einen freien Platz und löst dein Ticket am Automaten.",
    pricesArePlaceholder: false,
    priceNote:
      "€ 25 pro Wohnmobil und 24 Stunden, Zahlung am Automaten · Wasser, WC, Dusche und Abwasser inklusive · Strom € 0,50/kWh extra.",
    highlight: {
      title: "Alles inklusive",
      text: "Wasser, WC, Dusche und Abwasser sind im 24-Stunden-Ticket enthalten — nur Strom wird extra abgerechnet.",
    },
    categories: [
      { id: "stellplatz", label: "Wohnmobil-Stellplatz", perNight: 25 },
    ],
  },

  kontakt: {
    tel: "+43 5275 5210",
    telHref: "tel:+4352755210",
    mail: "gemeinde@trins.tirol.gv.at",
    adresse: "Trins 36 · 6152 Trins · Tirol",
    coords: { lat: 47.0754, lng: 11.4037 },
  },

  languages: ["DE"],

  nav: [
    { label: "Aussicht", href: "#top" },
    { label: "Lage & Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default stellplatzTrins;
