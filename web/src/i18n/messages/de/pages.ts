/** Namespace "pages" in German. Mirrors es/pages.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"pages"> = {
  "site.title": "Ruta Visigoda de Toledo",
  "site.titleTemplate": "%s · Ruta Visigoda",
  "site.description": "Entdecken Sie die westgotische Route von Toledo und Guadamur, planen Sie eine machbare Reise und fragen Sie Ihren Guide, eine künstliche Intelligenz, die mit Quellen antwortet.",

  // Metadata of each page
  "home.title": "Erkunden · Ruta Visigoda de Toledo",
  "rutas.title": "Routen",
  "rutas.description": "Thematische Routen durch das westgotische Toledo und Guadamur, bereit zur Anpassung an Ihren Tag.",
  "ruta.notFoundTitle": "Route nicht gefunden",
  "lugar.notFoundTitle": "Ort nicht gefunden",
  "mapa.title": "Karte",
  "mapa.description": "Karte der Orte der westgotischen Route von Toledo und Guadamur.",
  "guardados.title": "Gemerkt",
  "guardados.description": "Orte, die Sie sich als Ideen für Ihren Besuch gemerkt haben, auf diesem Gerät.",
  "cuenta.title": "Ihr Konto",
  "cuenta.description": "Optionales Konto, um Ihre Besuchs- und Barrierefreiheitseinstellungen zu speichern.",
  "offline.title": "Keine Verbindung",
  "avisoLegal.title": "Impressum",
  "avisoLegal.description": "Wer Ruta Visigoda de Toledo anbietet, Nutzungsbedingungen und geistiges Eigentum.",
  "privacidad.title": "Datenschutz",
  "privacidad.description": "Welche Daten Ruta Visigoda verarbeitet, wo, wofür und wie Sie Ihre Rechte ausüben.",
  "cookies.title": "Cookies und Speicherung",
  "cookies.description": "Was Ruta Visigoda auf Ihrem Gerät speichert und warum kein Cookie-Hinweis nötig ist.",
  "accesibilidad.title": "Barrierefreiheit",
  "accesibilidad.description": "Wie wir Ruta Visigoda barrierefrei gestalten, welche Einschränkungen wir kennen und wie Sie uns Bescheid geben.",
  "creditos.title": "Mitwirkende",
  "introduccion.title": "Bevor Sie beginnen",
  "introduccion.description": "Wer die Westgoten waren, warum Toledo und was Sie auf der Route erwartet.",
  "creditos.description":
    "Wer Ruta Visigoda de Toledo gestaltet: Team, wissenschaftliche Prüfung, Quellen, Fotografien, Sprechertexte und Rekonstruktionen.",

  // /rutas
  "routes.eyebrow": "Meine Reise erstellen",
  "routes.heading": "Wählen Sie eine Route als Ausgangspunkt",
  "routes.intro":
    "Jede Route ist ein Ausgangspunkt. Beim Anpassen berechnen wir die Zeiten mit Ihrem Datum und Ihrer Startzeit und zeigen Ihnen das Ergebnis, bevor sich an Ihrer Reise etwas ändert.",
  "routes.customTitle": "Lieber maßgeschneidert?",
  "routes.customText": "Wählen Sie Themen, Tage und Tempo, und wir schlagen Ihnen eine Tour vor; danach fügen Sie hinzu, wo Sie essen, übernachten und ein Auto mieten.",
  "routes.onePerOne": "Möchten Sie Orte lieber einzeln auswählen? Fügen Sie sie über ihre Infoseite unter {link} hinzu.",
  "routes.exploreLink": "Erkunden",

  // /rutas/[slug]
  "route.allRoutes": "Alle Routen",
  "route.eyebrow": "Route · {places}",
  "route.duration": "Geschätzte Dauer",
  "route.durationValue": "Ca. {duration}",
  "route.transport": "Verkehrsmittel",
  "route.stops": "Stationen",
  "route.stopCount.one": "{count} Station",
  "route.stopCount.other": "{count} Stationen",
  "route.mapHeading": "Der Verlauf",
  "route.stopsHeading": "Stationen der Reihe nach",
  "route.estimates": "Dauer und Wege sind Schätzungen; die genauen Zeiten werden berechnet, wenn Sie die Route an Ihren Tag anpassen.",
  "route.approximate": "Ungefähre Koordinaten, Überprüfung ausstehend.",
  "route.stopNumber": "Station {n}",
  "route.start": "Start",
  "route.leg": "≈ {leg} von der vorherigen",
  "route.photoCredits": "Urheber und Lizenz jedes Fotos finden Sie auf der Infoseite des Ortes.",
  "route.limitations": "Zu beachtende Einschränkungen",
  "route.notFound": "Diese Route haben wir nicht gefunden",
  "route.notFoundText": "Vielleicht ist der Link veraltet oder die Route ist nicht mehr veröffentlicht.",
  "route.notFoundLink": "Alle Routen ansehen",

  // /lugares/[slug]
  "place.back": "Zurück",
  "place.backToExplore": "Zurück zu Erkunden",
  "place.notFound": "Diesen Ort haben wir nicht gefunden",
  "place.notFoundText": "Vielleicht ist der Link veraltet oder der Ort ist nicht mehr veröffentlicht.",

  // /mapa
  "map.heading": "Karte",
  "map.filter.all": "Alle",
  "map.filter.visigothic": "Westgotisch",
  "map.filter.other": "Anderes Kulturerbe",
  "map.filter.trip": "In meiner Reise",
  "map.filter.saved": "Gemerkt",
  "map.empty.all": "Im Katalog gibt es keine Orte.",
  "map.empty.visigothic": "Im Katalog gibt es keine westgotischen Orte.",
  "map.empty.other": "Im Katalog gibt es kein anderes Kulturerbe.",
  "map.empty.trip": "Sie haben Ihrer Reise noch keine Orte hinzugefügt.",
  "map.empty.saved": "Sie haben sich noch keine Orte gemerkt.",
  "map.filterLabel": "Orte filtern",
  "map.seeRoutes": "Vorgeschlagene Routen ansehen",
  "map.results": "Ergebnisse",
  "map.count.one": "{count} Ort",
  "map.count.other": "{count} Orte",
  "map.approximate": " · einige Standorte sind ungefähr",
  "map.viewToggle": "Orte als Karte oder Liste anzeigen",
  "map.legend": "Legende",
  "map.placePanel": "Infoseite des Ortes",
  "map.places": "Orte",
  "map.mapRegion": "Karte der Orte",
  "map.legendDesktop":
    "Quadratische Markierungen: nicht-westgotisches Kulturerbe. Zahlen: Stationen Ihrer Reise. Kreise mit Zahl: mehrere Orte; antippen zum Vergrößern.",
  "map.legendMobile":
    "Tippen Sie auf eine Markierung, um ihre Infoseite zu sehen. Quadrate: nicht-westgotisches Kulturerbe. Zahlen: Stationen Ihrer Reise. Kreise mit Zahl: mehrere Orte beieinander.",

  // /guardados
  "saved.eyebrow": "Ihre Ideen",
  "saved.heading": "Gemerkt",
  "saved.notScheduled": "Merken plant den Ort nicht in Ihre Reise ein: Verwenden Sie „Zu meiner Reise hinzufügen“, um ihn in den Zeitplan aufzunehmen.",
  "saved.count.one": "{count} gemerkter Ort",
  "saved.count.other": "{count} gemerkte Orte",
  "saved.inTrip.one": "{count} ist bereits in Ihrer Reise",
  "saved.inTrip.other": "{count} sind bereits in Ihrer Reise",
  "saved.emptyTitle": "Sie haben sich noch keine Orte gemerkt",
  "saved.emptyText": "Tippen Sie auf der Infoseite eines Ortes auf „Merken“, um ihn griffbereit zu haben, während Sie Ihren Besuch planen.",
  "saved.explore": "Orte erkunden",
  "saved.map": "Karte ansehen",
  "saved.list": "Gemerkte Orte",
};

export default messages;
