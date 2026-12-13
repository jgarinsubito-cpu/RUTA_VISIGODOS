/** Namespace "shared" in French. Mirrors es/shared.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"shared"> = {
  newTab: "(ouvre un autre onglet)",

  "carousel.previous": "{label} : voir les précédents",
  "carousel.next": "{label} : voir plus",

  "certainty.excavated": "Fouillé",
  "certainty.restored": "Restitué",
  "certainty.hypothesis": "Hypothèse",
  "certainty.geophysical": "Trace géophysique",
  "certainty.excavated.description": "Ce qui a été trouvé lors des fouilles, tel quel.",
  "certainty.restored.description": "Complété à partir de vestiges fouillés et de parallèles connus.",
  "certainty.hypothesis.description": "Une proposition de ce à quoi cela a pu ressembler ; aucun vestige ne la confirme.",
  "certainty.geophysical.description": "Le plan détecté sous terre par la prospection, sans fouille.",
  "certainty.legend": "Que signifient les sceaux ?",

  "claim.source": "Source :",
  "claim.page": "p. {page}",
  "claim.basis": "Sur quoi cela repose",

  "date.legend": "Date",
  "date.none": "Sans date",
  "date.today": "Aujourd'hui",
  "date.tomorrow": "Demain",
  "date.other": "Autre date",
  "date.otherButton": "Autre date…",

  "demo.badge": "Démo",
  "demo.title": "Contenu de démonstration en attente de validation",
  "demo.srSuffix": "· en attente de validation",
  nonVisigothic: "Patrimoine non wisigoth",

  "notice.undo": "Annuler",
  "notice.close": "Fermer l'avis",

  "piece.provenance": "Provenance :",
  "piece.foundHere": "Trouvée ici. Aujourd'hui conservée à {museum}.",
  "piece.claims": "Ce que nous savons de {name}",
  "piece.label": "Cartel du musée",

  "route.meta.one": "{transport} · Env. {duration} · {count} étape",
  "route.meta.other": "{transport} · Env. {duration} · {count} étapes",
  "route.view": "Voir l'itinéraire",

  "site.interest": "Vous intéresse : {themes}",
  "site.inTrip": "Dans votre voyage · {time}",
  "site.saved": "Enregistré",
  "site.visit": "Visite env. {duration}",

  "image.placeholder": "Image provisoire de {name}",
  "image.photoCredit": "Photo : {author} · {license}",
  "image.provisional": "Image provisoire",
  "image.provisionalCredit": "Image provisoire · {credit}",

  "hours.verifiedOn": "Horaires vérifiés le {date}",
  "hours.verified": "Horaires vérifiés",
  "hours.example": "Horaires d'exemple (non vérifiés)",
  "hours.unknown": "À vérifier avant la visite",
  "hours.everyDay": "Tous les jours",
  "hours.freeOutdoor": "Accès libre (espace extérieur)",
  "hours.free": "Accès libre",
  "hours.closed": "Fermé",
  "hours.noData": "Pas de données",
  "hours.windowSeparator": " et ",
  "hours.dayRange": "{from}–{to}",
  "hours.dayLabel": "{weekday} {date}",

  "access.unknown": "À demander",
  "access.stepFree": "Accessible de plain-pied (vérifié)",
  "access.barriers": "Avec marches ou obstacles (vérifié)",
  "access.seeNote": "Vérifié : consultez la note",
  "certainty.interpretive": "Modèle d'interprétation",
  "certainty.interpretive.description": "Une pièce de musée modélisée à partir de photographies. Seule la face avant est fidèle ; le relief, l'épaisseur, le revers et l'échelle sont approximatifs.",
  "demo.full": "Démo · en attente de validation",
  "claim.pending": "En attente de validation",
  downloaded: "Téléchargé sur cet appareil",
  "lightbox.count": "Photo {current} sur {total}",
  "lightbox.single": "Photo agrandie",
  "lightbox.close": "Fermer",
  "lightbox.previous": "Photo précédente",
  "lightbox.next": "Photo suivante",
  "lightbox.zoom": "Agrandir la photo : {alt}",
};

export default messages;
