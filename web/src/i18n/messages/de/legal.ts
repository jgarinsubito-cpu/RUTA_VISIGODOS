/** Namespace "legal" in German. Mirrors es/legal.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"legal"> = {
  // Links between the legal pages (footer, rail)
  "link.avisoLegal": "Impressum",
  "link.privacidad": "Datenschutz",
  "link.cookies": "Cookies und Speicherung",
  "link.accesibilidad": "Barrierefreiheit",
  "link.creditos": "Mitwirkende",

  // Page frame (components/legal/LegalPage)
  pendingValue: "Angabe ausstehend",
  pendingConfirm: "Noch zu bestätigen",
  updated: "Aktualisiert am {date}",
  draft: "Entwurf, rechtliche Prüfung ausstehend. Mit {pending} oder {confirm} markierte Angaben müssen noch ergänzt werden.",
  spanishOnly: "Dieser Rechtstext ist vorerst nur auf Spanisch verfügbar; die spanische Fassung ist maßgeblich.",

  // Each legal page: eyebrow and heading
  "avisoLegal.eyebrow": "Impressum",
  "avisoLegal.heading": "Wer hinter der App steht und unter welchen Bedingungen sie genutzt wird",
  "privacidad.eyebrow": "Datenschutz",
  "privacidad.heading": "Welche Daten wir verarbeiten und wofür",
  "cookies.eyebrow": "Cookies und Speicherung",
  "cookies.heading": "Was die App auf Ihrem Gerät speichert",
  "accesibilidad.eyebrow": "Barrierefreiheit",
  "accesibilidad.heading": "Eine Route für alle",

  // Footer (components/legal/SiteFooter)
  "footer.validation": "Wissenschaftliche Prüfung",
  "footer.validatorSummary": "Gemeinnütziger Kulturverein mit Sitz in Toledo, der sich der Erforschung, Aufwertung und Vermittlung des westgotischen Erbes von Toledo und seinem Umland widmet. Er fördert die Kulturroute «Orígenes de Europa» und gibt die Zeitschrift Urbs Regia heraus.",
  "footer.validatorRole": "Er ist der wissenschaftliche Berater dieser Route: Er prüft die Erzählungen, Aussagen und Rekonstruktionen, bevor sie veröffentlicht werden.",
  "footer.newTab": " (öffnet in einem neuen Tab)",
  "footer.funding": "Förderung",
  "footer.legalNav": "Rechtliche Hinweise",
  "footer.logoPending": "[Offizielles Logo des Ministerio de Cultura]",

  // /creditos
  "credits.eyebrow": "Mitwirkende",
  "credits.heading": "Wer diese Route gestaltet",
  "credits.intro": "Forschung, wissenschaftliche Prüfung, Bild, Stimme und Code: die Menschen, Institutionen und Quellen hinter jeder Station.",
  "credits.funding": "Förderung",
  "credits.sources": "Quellen",
  "credits.sourcesIntro": "Jede historische Angabe in der App nennt ihre Quelle und ihren Evidenzgrad. Dies sind die Quellen der veröffentlichten Aussagen ({count}):",
  "credits.sourceCount.one": "{count} Quelle",
  "credits.sourceCount.other": "{count} Quellen",
  "credits.claimCount.one": "{count} Aussage",
  "credits.claimCount.other": "{count} Aussagen",
  "credits.noSources": "Es gibt noch keine veröffentlichten Aussagen.",
  "credits.images": "Fotografien und Illustrationen",
  "credits.imageCount.one": "{count} Bild",
  "credits.imageCount.other": "{count} Bilder",
  "credits.noImages": "Keine veröffentlichten Bilder.",
  "credits.illustratedMap": "Illustrierte Karte von „{route}“: {credit}",
  "credits.audio": "Sprechertexte",
  "credits.audioCount.one": "{count} Sprechertext in den geführten Rundgängen.",
  "credits.audioCount.other": "{count} Sprechertexte in den geführten Rundgängen.",
  "credits.audioMissing": "[Angaben zu Stimme, Skript und Produktion stehen bei {count} Sprechertexten noch aus]",
  "credits.models": "3D-Rekonstruktionen",
  "credits.modelsIntro":
    "Die Rekonstruktionen unterscheiden mit einem Siegel an jedem Modell Ausgegrabenes von Vorgeschlagenem. Sie beruhen auf den angegebenen Quellen und werden vom Leiter der Fundstätte geprüft.",
  "credits.basedOn": ". Grundlage: {source}",
  "credits.videos360": "360°-Videos",
  "credits.videoPending": ". [Urheber der Aufnahme ausstehend]",
  "credits.podcasts": "Podcasts",
  "credits.videosPlain": "Videos",
  "credits.panoramas": "360°-Panoramen",
  "credits.panoramaPending": ". [Urheber ausstehend]",
  "credits.pieces": "Fotografien von Museumsstücken",
  "credits.piecesIntro": "Sie werden mit Erlaubnis des jeweiligen Museums und gegebenenfalls des Eigentümers des Stücks veröffentlicht.",
  "credits.maps": "Kartografie",
  "credits.osm": "Basiskarte © {link}, unter ODbL-Lizenz.",
  "credits.osmLink": "OpenStreetMap-Mitwirkende",
  "credits.weather": "Wetter und Verkehr",
  "credits.weatherText": "Wettervorhersagen: Informationen erstellt von der {aemet}. Verkehrsstörungen: Dirección General de Tráfico, über den {nap}, unter CC-BY-Lizenz.",
  "credits.aemet": "Agencia Estatal de Meteorología (AEMET, staatlicher Wetterdienst Spaniens)",
  "credits.nap": "Nationalen Zugangspunkt für Verkehrs- und Mobilitätsdaten",
  "credits.software": "Software",
  "credits.softwareIntro": "Die App ist mit freier Software erstellt:",
  "credits.softwareNextReact": "Next.js und React",
};

export default messages;
