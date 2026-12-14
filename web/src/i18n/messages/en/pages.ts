/** Namespace "pages" in English. Mirrors es/pages.ts key for key. */
import type { NamespaceMessages } from "@/i18n/types";

const messages: NamespaceMessages<"pages"> = {
  "site.title": "Ruta Visigoda of Toledo",
  "site.titleTemplate": "%s · Ruta Visigoda",
  "site.description": "Discover the Visigothic route of Toledo and Guadamur, plan a feasible trip and ask your guide, an AI that answers with sources.",

  // Metadata of each page
  "home.title": "Explore · Ruta Visigoda of Toledo",
  "rutas.title": "Routes",
  "rutas.description": "Themed routes through Visigothic Toledo and Guadamur, ready to adapt to your day.",
  "ruta.notFoundTitle": "Route not found",
  "lugar.notFoundTitle": "Place not found",
  "mapa.title": "Map",
  "mapa.description": "Map of the places on the Visigothic route of Toledo and Guadamur.",
  "guardados.title": "Saved",
  "guardados.description": "Places you've saved as ideas for your visit, on this device.",
  "cuenta.title": "Your account",
  "cuenta.description": "Optional account to save your visit and accessibility preferences.",
  "offline.title": "Offline",
  "avisoLegal.title": "Legal notice",
  "avisoLegal.description": "Who provides Ruta Visigoda of Toledo, terms of use and intellectual property.",
  "privacidad.title": "Privacy",
  "privacidad.description": "What data Ruta Visigoda processes, where, why and how to exercise your rights.",
  "cookies.title": "Cookies and storage",
  "cookies.description": "What Ruta Visigoda stores on your device and why it doesn't need a cookie banner.",
  "accesibilidad.title": "Accessibility",
  "accesibilidad.description": "How we make Ruta Visigoda accessible, the limitations we know of and how to tell us.",
  "creditos.title": "Credits",
  "introduccion.title": "Before you start",
  "introduccion.description": "Who the Visigoths were, why Toledo and what you will find on the route.",
  "creditos.description":
    "Who makes Ruta Visigoda of Toledo: team, scientific validation, sources, photographs, narrations and reconstructions.",

  // /rutas
  "routes.eyebrow": "Create my trip",
  "routes.heading": "Choose a route to start",
  "routes.intro":
    "Each route is a starting point. When you adapt it, we work out times with your date and start time, and show you the result before changing anything in your trip.",
  "routes.customTitle": "Prefer it tailor-made?",
  "routes.customText": "Choose themes, days and pace, and we'll suggest an itinerary; then you add where to eat, sleep and hire a car.",
  "routes.onePerOne": "Prefer to choose places one by one? Add them from their page in {link}.",
  "routes.exploreLink": "Explore",

  // /rutas/[slug]
  "route.allRoutes": "All routes",
  "route.eyebrow": "Route · {places}",
  "route.duration": "Estimated duration",
  "route.durationValue": "Approx. {duration}",
  "route.transport": "Transport",
  "route.stops": "Stops",
  "route.stopCount.one": "{count} stop",
  "route.stopCount.other": "{count} stops",
  "route.mapHeading": "The route",
  "route.stopsHeading": "Stops in order",
  "route.estimates": "Duration and journeys are estimates; exact times are worked out when you adapt the route to your day.",
  "route.approximate": "Approximate coordinates, pending verification.",
  "route.stopNumber": "Stop {n}",
  "route.start": "Start",
  "route.leg": "≈ {leg} from the previous one",
  "route.photoCredits": "Author and licence of each photo on the place's page.",
  "route.limitations": "Limitations to bear in mind",
  "route.notFound": "We couldn't find this route",
  "route.notFoundText": "The link may be out of date or the route may no longer be published.",
  "route.notFoundLink": "See all routes",

  // /lugares/[slug]
  "place.back": "Back",
  "place.backToExplore": "Back to Explore",
  "place.notFound": "We couldn't find this place",
  "place.notFoundText": "The link may be out of date or the place may no longer be published.",

  // /mapa
  "map.heading": "Map",
  "map.filter.all": "All",
  "map.filter.visigothic": "Visigothic",
  "map.filter.other": "Other heritage",
  "map.filter.trip": "In my trip",
  "map.filter.saved": "Saved",
  "map.empty.all": "There are no places in the catalogue.",
  "map.empty.visigothic": "There are no Visigothic places in the catalogue.",
  "map.empty.other": "There is no other heritage in the catalogue.",
  "map.empty.trip": "You haven't added any places to your trip yet.",
  "map.empty.saved": "You haven't saved any places yet.",
  "map.filterLabel": "Filter places",
  "map.seeRoutes": "See suggested routes",
  "map.results": "Results",
  "map.count.one": "{count} place",
  "map.count.other": "{count} places",
  "map.approximate": " · some locations are approximate",
  "map.viewToggle": "View places as a map or list",
  "map.legend": "Legend",
  "map.placePanel": "Place details",
  "map.places": "Places",
  "map.mapRegion": "Map of places",
  "map.legendDesktop":
    "Square markers: non-Visigothic heritage. Numbers: stops in your trip. Circles with a number: several places; click them to zoom in.",
  "map.legendMobile":
    "Tap a marker to see its page. Squares: non-Visigothic heritage. Numbers: stops in your trip. Circles with a number: several places together.",

  // /guardados
  "saved.eyebrow": "Your ideas",
  "saved.heading": "Saved",
  "saved.notScheduled": "Saving doesn't schedule it in your trip: use “Add to my trip” to fit it into the timetable.",
  "saved.count.one": "{count} saved place",
  "saved.count.other": "{count} saved places",
  "saved.inTrip.one": "{count} is already in your trip",
  "saved.inTrip.other": "{count} are already in your trip",
  "saved.emptyTitle": "You haven't saved any places yet",
  "saved.emptyText": "Tap “Save” on a place's page to keep it handy while you decide on your visit.",
  "saved.explore": "Explore places",
  "saved.map": "See the map",
  "saved.list": "Saved places",
};

export default messages;
