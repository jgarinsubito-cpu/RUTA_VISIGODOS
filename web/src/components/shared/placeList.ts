/**
 * Lists of default place cards (SiteCard), inside an element with `@container/list`: rows divided by
 * a thin line while the list is narrower than 36rem, then a grid of cards. No "use client": server
 * pages (a route's stops) use it too. grid-cols-1 is minmax(0, 1fr): a truncated line never widens
 * the column (problem 24).
 */
export const PLACE_LIST =
  "grid grid-cols-1 divide-y divide-stone @xl/list:grid-cols-2 @xl/list:gap-x-6 @xl/list:gap-y-10 @xl/list:divide-y-0 @3xl/list:grid-cols-3 @5xl/list:grid-cols-4";
export const PLACE_ITEM = "py-4 first:pt-0 @xl/list:py-0";
