"use client";
/** Client-only entry point of the stops map: Leaflet touches `window`, so it is never server-rendered. */
import dynamic from "next/dynamic";
import { createElement } from "react";
import { MapLoading } from "@/components/map/MapLoading";
import type { StopsMapProps } from "./StopsMap";

export const StopsMap = dynamic<StopsMapProps>(() => import("./StopsMap").then((m) => m.StopsMap), {
  ssr: false,
  loading: () => createElement(MapLoading, { className: "aspect-[4/3] w-full md:aspect-video" }),
});
