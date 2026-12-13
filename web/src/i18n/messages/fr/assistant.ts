/** Namespace "assistant" in French. Mirrors es/assistant.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  lowerableWords: "le la les l' un une des certains certaines partie en de interprétation",
  "evidence.D": "Il est documenté que {body}.",
  "evidence.I": "Selon {attribution}, {body}.",
  "evidence.I.noAttribution": "Selon une interprétation de la recherche, {body}.",
  "evidence.H": "Une hypothèse avance que {body}.",
  "evidence.T": "Selon la tradition, {body}.",

  "list.and": "et",
  "list.or": "ou",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (patrimoine non wisigoth)",
  "place.related.one": "Lieu lié : {places}.",
  "place.related.other": "Lieux liés : {places}.",

  "abstain.lead": "Les sources approuvées ne contiennent aucune information à ce sujet, je préfère donc ne pas l'inventer.",
  "abstain.related": "{lead}\n\nCe qui est bien consigné sur {place} : {claim}",
  "abstain.examples": "{lead}\n\nJe peux vous dire ce que consignent les fiches approuvées, par exemple {examples}.",
  "abstain.askExample": "{lead}\n\nVous pouvez me poser des questions sur les lieux de l'itinéraire, par exemple {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Tout ce que vous demandez ne figure pas dans les sources approuvées ; voici ce qui est consigné :",
  "heritage.family": "Je vous le raconte simplement :",
  "mixed.noHeritage": "Sur la partie historique, les sources approuvées ne contiennent aucune information.",

  "unsupported.parking": "le stationnement",
  "unsupported.prices": "les tarifs et les billets",
  "unsupported.food": "la restauration",
  "unsupported.transport": "les transports en commun",

  "honesty.mixed":
    "Les horaires de ces étapes sont des exemples (non vérifiés) ou ne sont pas vérifiés : confirmez-les sur le site officiel avant d'y aller.",
  "honesty.example": "Les horaires de ces étapes sont des exemples (non vérifiés) : confirmez-les sur le site officiel avant d'y aller.",
  "honesty.unknown": "Les horaires de ces étapes ne sont pas vérifiés : confirmez-les avant d'y aller.",

  "plan.how.car": "en combinant visite à pied et trajet en voiture",
  "plan.how.walk": "à pied",
  "plan.intro": "Je vous propose l'itinéraire « {route} » : environ {duration} {how}. Étapes : {stops}.",
  "plan.introFamily": "Pour une sortie en famille, je vous propose l'itinéraire « {route} » : environ {duration} {how}. Étapes : {stops}.",
  "plan.tight": "Cela peut être juste pour le temps disponible ({available}) ; le planificateur vous avertira si quelque chose ne convient pas.",
  "plan.needsCar": "Cet itinéraire nécessite une voiture et votre voyage est configuré à pied.",
  "plan.limitations": "À prendre en compte : {limitations}.",
  "plan.stepFree": "Vous avez indiqué avoir besoin d'un accès sans marches : l'accessibilité de ces étapes n'est pas vérifiée.",
  "plan.slopes": "Vous avez demandé d'éviter les pentes : nous n'avons pas de données vérifiées sur les dénivelés de ce parcours à pied.",
  "plan.relaxed": "Pour y aller tranquillement, vous pouvez garder moins d'étapes : le planificateur recalcule les horaires quand vous en retirez une.",
  "plan.otherNeeds": "Nous tenons aussi compte de : {needs} ; il n'existe pas de données vérifiées sur ces étapes à ce sujet.",
  "plan.familyStory": "Avec des enfants, à {place}, il y a un court récit pensé pour les familles : « {title} ».",
  "plan.allIn": "Vous avez déjà toutes ces étapes dans votre voyage.",
  "plan.useRoute": "Si cela vous convient, vous pouvez utiliser cet itinéraire dans votre voyage : vous verrez l'avant et l'après avant de confirmer quoi que ce soit.",
  "need.low-vision": "malvoyance",
  "need.hearing": "surdité ou malentendance",
  "need.quiet": "lieux calmes",

  "site.visit": "{place} : visite d'environ {duration}.",
  "site.approximate": "L'emplacement sur la carte est approximatif.",
  "site.unsupported": "Les données disponibles ne contiennent aucune information sur {topics} ; consultez le site officiel.",
  "site.inTrip": "Déjà dans votre voyage.",
  "site.add": "Si vous le souhaitez, vous pouvez l'ajouter à votre voyage : vous verrez l'horaire obtenu avant de confirmer.",

  "travel.unsupported":
    "Les données disponibles ne contiennent aucune information sur {topics} ; consultez le site officiel de chaque lieu.\n\nJe peux en revanche vous donner les durées de visite, {hours} et les itinéraires {routes}.",
  "travel.unsupportedWithRoute":
    "Les données disponibles ne contiennent aucune information sur {topics} ; consultez le site officiel de chaque lieu.\n\nJe peux en revanche vous donner les durées de visite, {hours} et les itinéraires {routes}, par exemple « {route} ».",
  "travel.hours.verified": "horaires vérifiés lorsqu'ils existent",
  "travel.hours.example": "horaires d'exemple (non vérifiés)",
  "travel.routes.demo": "de démonstration",
  "travel.routes.proposed.one": "proposé",
  "travel.routes.proposed.other": "proposés",
  "pending.mark": "en attente de validation",
  "pending.note": "Une partie de cette réponse s'appuie sur des fiches en attente de validation : elles sont signalées dans les sources.",
  "travel.option.car": "« {route} » (en voiture, environ {duration})",
  "travel.option.walk": "« {route} » (à pied, environ {duration})",
  "travel.overview.one":
    "Je peux vous aider à organiser la visite avec un itinéraire {routes} : {options}.\n\nJe peux aussi vous dire combien de temps dure la visite de chaque lieu et ses {hours}. Dites-moi de combien de temps vous disposez ou ce qui vous intéresse.",
  "travel.overview.other":
    "Je peux vous aider à organiser la visite avec {count} itinéraires {routes} : {options}.\n\nJe peux aussi vous dire combien de temps dure la visite de chaque lieu et ses {hours}. Dites-moi de combien de temps vous disposez ou ce qui vous intéresse.",

  "prompt.stopHours": "Quels sont les horaires de ces étapes ?",

  "day.1": "lun.",
  "day.2": "mar.",
  "day.3": "mer.",
  "day.4": "jeu.",
  "day.5": "ven.",
  "day.6": "sam.",
  "day.7": "dim.",
  "hours.windowSeparator": " et ",
  "hours.closed": "fermé",
  "hours.unknown": "Horaire : non vérifié. Consultez le site officiel avant d'y aller.",
  "hours.example": "Horaire d'exemple (non vérifié)",
  "hours.verified": "Horaire vérifié",
  "hours.verifiedOn": "Horaire vérifié le {date}",
  "hours.alwaysOpen": "{prefix} : espace extérieur sans horaire fixe ; les conditions d'accès ne sont pas vérifiées.",
  "hours.weekly": "{prefix} : {weekly}.",
  "hours.noWindows": "{prefix} : aucun créneau enregistré.",
  "access.unknown": "Accessibilité : non vérifiée.",
  "access.stepFree": "Accès sans marches (vérifié).",
  "access.limited": "Accès avec limitations (vérifié).",
  "access.limitedNote": "Accès avec limitations (vérifié) : {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
