/**
 * Namespace "assistant" in Galician: text the assistant composes without a model.
 * Mirrors es/assistant.ts key for key. Place tokens ([[site-id]]) are passed in as {place}; never translated.
 */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"assistant"> = {
  /** Space-separated sentence openers that may be lowercased after "Está documentado que…". */
  lowerableWords: "o a os as un unha uns unhas algúns algunhas parte en de interpretación",
  "evidence.D": "Está documentado que {body}.",
  "evidence.I": "Segundo {attribution}, {body}.",
  "evidence.I.noAttribution": "Segundo unha interpretación da investigación, {body}.",
  "evidence.H": "Unha hipótese propón que {body}.",
  "evidence.T": "Segundo a tradición, {body}.",

  "list.and": "e",
  "list.or": "ou",
  "list.separator": ", ",

  "place.nonVisigothic": "{place} (patrimonio non visigodo)",
  "place.related.one": "Lugar relacionado: {places}.",
  "place.related.other": "Lugares relacionados: {places}.",

  "abstain.lead": "Non consta nas fontes aprobadas información sobre iso, así que prefiro non inventala.",
  "abstain.related": "{lead}\n\nO que si está recollido sobre {place}: {claim}",
  "abstain.examples": "{lead}\n\nPosso contarche o que si recollen as fichas aprobadas, por exemplo {examples}.",
  "abstain.askExample": "{lead}\n\nPodes preguntarme polos lugares da ruta, por exemplo {topic} ({place}).",
  exampleTopic: "{topic} ({place})",

  "heritage.partial": "Non todo o que preguntas consta nas fontes aprobadas; isto é o que si está recollido:",
  "heritage.family": "Cóntocho de forma sinxela:",
  "mixed.noHeritage": "Sobre a parte histórica, non consta información nas fontes aprobadas.",

  "unsupported.parking": "aparcadoiro",
  "unsupported.prices": "prezos e entradas",
  "unsupported.food": "restauración",
  "unsupported.transport": "transporte público",

  "honesty.mixed":
    "Os horarios destas paradas son de exemplo (non verificados) ou están sen verificar: confírmaos na web oficial antes de ir.",
  "honesty.example": "Os horarios destas paradas son de exemplo (non verificados): confírmaos na web oficial antes de ir.",
  "honesty.unknown": "Os horarios destas paradas están sen verificar: confírmaos antes de ir.",

  "plan.how.car": "combinando visita a pé e traxecto en coche",
  "plan.how.walk": "a pé",
  "plan.intro": "Propóñoche a ruta «{route}»: unhas {duration} {how}. Paradas: {stops}.",
  "plan.introFamily": "Para unha saída en familia propóñoche a ruta «{route}»: unhas {duration} {how}. Paradas: {stops}.",
  "plan.tight": "Pode quedar xusta para o tempo dispoñible ({available}); o planificador avisarate se algo non encaixa.",
  "plan.needsCar": "Esta ruta require coche e a túa viaxe está configurada a pé.",
  "plan.limitations": "A ter en conta: {limitations}.",
  "plan.stepFree": "Indicaches que necesitas acceso sen chanzos: a accesibilidade destas paradas está sen verificar.",
  "plan.slopes": "Pediches evitar costas: non temos datos verificados de pendentes neste percorrido a pé.",
  "plan.relaxed": "Para ir con calma, podes quedar con menos paradas: o planificador recalcula as horas ao quitar unha.",
  "plan.otherNeeds": "Tamén temos en conta: {needs}; non hai datos verificados destas paradas para iso.",
  "plan.familyStory": "Con nenos, en {place} hai un relato breve pensado para familias: «{title}».",
  "plan.allIn": "Xa tes todas estas paradas na túa viaxe.",
  "plan.useRoute": "Se che encaixa, podes usar esta ruta na túa viaxe: verás o antes e o despois antes de confirmar nada.",
  "need.low-vision": "baixa visión",
  "need.hearing": "xordeira ou hipoacusia",
  "need.quiet": "lugares tranquilos",

  "site.visit": "{place}: visita de unhas {duration}.",
  "site.approximate": "A localización do mapa é aproximada.",
  "site.unsupported": "Non consta nos datos dispoñibles información sobre {topics}; consulta a web oficial.",
  "site.inTrip": "Xa está na túa viaxe.",
  "site.add": "Se queres, podes engadilo á túa viaxe: verás como queda o horario antes de confirmar.",

  "travel.unsupported":
    "Non consta nos datos dispoñibles información sobre {topics}; consulta a web oficial de cada lugar.\n\nO que si podo darche son duracións de visita, {hours} e as rutas {routes}.",
  "travel.unsupportedWithRoute":
    "Non consta nos datos dispoñibles información sobre {topics}; consulta a web oficial de cada lugar.\n\nO que si podo darche son duracións de visita, {hours} e as rutas {routes}, por exemplo «{route}».",
  "travel.hours.verified": "horarios comprobados onde os hai",
  "travel.hours.example": "horarios de exemplo (non verificados)",
  "travel.routes.demo": "de demostración",
  "travel.routes.proposed.one": "proposta",
  "travel.routes.proposed.other": "propostas",
  "pending.mark": "pendente de validación",
  "pending.note": "Parte desta resposta apóiase en fichas pendentes de validación: están sinaladas nas fontes.",
  "travel.option.car": "«{route}» (en coche, unhas {duration})",
  "travel.option.walk": "«{route}» (a pé, unhas {duration})",
  "travel.overview.one":
    "Podo axudarte a organizar a visita cunha ruta {routes}: {options}.\n\nTamén podo dicirche canto dura a visita a cada lugar e os seus {hours}. Dime canto tempo tes ou que che interesa.",
  "travel.overview.other":
    "Podo axudarte a organizar a visita con {count} rutas {routes}: {options}.\n\nTamén podo dicirche canto dura a visita a cada lugar e os seus {hours}. Dime canto tempo tes ou que che interesa.",

  "prompt.stopHours": "Que horarios teñen estas paradas?",

  "day.1": "lun",
  "day.2": "mar",
  "day.3": "mér",
  "day.4": "xov",
  "day.5": "ven",
  "day.6": "sáb",
  "day.7": "dom",
  "hours.windowSeparator": " e ",
  "hours.closed": "pechado",
  "hours.unknown": "Horario: sen verificar. Consulta a web oficial antes de ir.",
  "hours.example": "Horario de exemplo (non verificado)",
  "hours.verified": "Horario verificado",
  "hours.verifiedOn": "Horario verificado o {date}",
  "hours.alwaysOpen": "{prefix}: espazo exterior sen horario fixo; as condicións de acceso están sen verificar.",
  "hours.weekly": "{prefix}: {weekly}.",
  "hours.noWindows": "{prefix}: sen franxas rexistradas.",
  "access.unknown": "Accesibilidade: sen verificar.",
  "access.stepFree": "Acceso sen chanzos (verificado).",
  "access.limited": "Acceso con limitacións (verificado).",
  "access.limitedNote": "Acceso con limitacións (verificado): {note}.",
  "duration.minutes": "{minutes} min",
  "duration.hours": "{hours} h",
  "duration.hoursMinutes": "{hours} h {minutes} min",
};

export default messages;
