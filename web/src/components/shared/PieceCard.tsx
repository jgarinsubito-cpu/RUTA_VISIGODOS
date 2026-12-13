"use client";
/**
 * A museum piece: what it is, where it was found and where it is now — the bridge between a
 * place of the route and the museum that keeps what came out of it. Its claims show with their
 * evidence level and source like any other; photos show only with the museum's permission.
 */
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useT } from "@/components/shell/I18nProvider";
import { getSite, publishedClaims } from "@/data/content";
import type { Piece } from "@/domain/types";
import { ClaimBody } from "./Claim";
import { Zoomable } from "./Lightbox";
import type { LightboxImage } from "./lightbox-image";
import { splitMessage } from "./splitMessage";

export function PieceCard({ piece, from, headingLevel = 3 }: { piece: Piece; from: "origin" | "museum" | "stop"; headingLevel?: 3 | 4 }) {
  const t = useT("shared");
  const Heading = headingLevel === 3 ? "h3" : "h4";
  const images = piece.images.filter((im) => im.permission === "granted");
  const enlarged: LightboxImage[] = images.map((im) => ({ src: im.src, width: im.width, height: im.height, alt: im.alt, credit: im.credit }));
  const claimIds = new Set(piece.claimIds);
  const claims = publishedClaims().filter((c) => claimIds.has(c.id));
  const museumSite = piece.museum.siteId ? getSite(piece.museum.siteId) : undefined;
  const originSite = piece.originSiteId ? getSite(piece.originSiteId) : undefined;
  const where = `${piece.museum.name}${piece.museum.room ? `, ${piece.museum.room}` : ""}`;
  const [foundBefore, foundAfter] = splitMessage(t("piece.foundHere"), "museum");

  return (
    <article className="flex flex-col gap-3 rounded-card border border-stone bg-surface p-4">
      {images.length > 0 && (
        <div className={`grid gap-2 ${images.length > 1 ? "grid-cols-2" : ""}`}>
          {images.map((im, i) => (
            <figure key={im.src} className="flex flex-col gap-1">
              {/* The piece whole, never cropped: centred on piedra, an upright one no taller than max-h-96. */}
              <Zoomable images={enlarged} index={i}>
                <div className="flex justify-center overflow-hidden rounded-card bg-surface-muted">
                  <Image
                    src={im.src}
                    width={im.width}
                    height={im.height}
                    alt={im.alt}
                    sizes="(min-width: 768px) 24rem, 90vw"
                    className="h-auto max-h-96 w-auto max-w-full object-contain"
                  />
                </div>
              </Zoomable>
              <figcaption className="text-2xs text-ink-muted">{im.credit}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-1">
        <Heading className="font-display text-title leading-snug text-ink">{piece.name}</Heading>
        <p className="text-caption text-ink-muted">
          {[piece.material, piece.date].filter(Boolean).join(" · ")}
          {piece.inventory ? ` · ${piece.inventory}` : ""}
          {piece.owner ? ` · ${piece.owner}` : ""}
        </p>
      </div>
      <p className="notice text-body">
        {from === "museum" ? (
          <>
            <span className="font-semibold">{t("piece.provenance")}</span>{" "}
            {originSite ? (
              <Link href={`/lugares/${originSite.slug}`} className="underline underline-offset-4">
                {piece.provenance}
              </Link>
            ) : (
              piece.provenance
            )}
          </>
        ) : (
          <>
            <span className="font-semibold">{foundBefore}</span>
            {museumSite ? (
              <Link href={`/lugares/${museumSite.slug}`} className="underline underline-offset-4">
                {where}
              </Link>
            ) : (
              where
            )}
            {foundAfter}
          </>
        )}
      </p>
      <p className="text-body leading-relaxed text-ink">{piece.description}</p>
      {claims.length > 0 && (
        <ul className="flex flex-col gap-2 border-l-2 border-stone pl-3" aria-label={t("piece.claims", { name: piece.name })}>
          {claims.map((c) => (
            <li key={c.id} className="flex flex-col gap-1">
              <ClaimBody claim={c} />
            </li>
          ))}
        </ul>
      )}
      {piece.labelText && (
        <details className="border-y border-stone">
          <summary className="flex min-h-target cursor-pointer items-center text-body font-semibold text-ink underline underline-offset-4">{t("piece.label")}</summary>
          <p className="whitespace-pre-line pb-3 text-caption text-ink-muted">{piece.labelText}</p>
        </details>
      )}
    </article>
  );
}

export function PiecesSection({
  title,
  intro,
  items,
  from,
  headingId,
  level = 2,
}: {
  title: string;
  intro?: string;
  items: readonly Piece[];
  from: "origin" | "museum" | "stop";
  headingId: string;
  /** Heading level of the section (the cards go one below). */
  level?: 2 | 3;
}) {
  if (items.length === 0) return null;
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <Heading id={headingId} className="font-display text-title text-ink">
        {title}
      </Heading>
      {intro && <p className="text-caption text-ink-muted">{intro}</p>}
      <ul className="flex flex-col gap-3">
        {items.map((p) => (
          <li key={p.id}>
            <PieceCard piece={p} from={from} headingLevel={level === 2 ? 3 : 4} />
          </li>
        ))}
      </ul>
    </section>
  );
}
