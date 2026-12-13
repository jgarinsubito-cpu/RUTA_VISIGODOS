/**
 * Shape of a message catalog, derived from the Spanish reference. Type-only module: domain code
 * imports these types without pulling any catalog into the browser bundle.
 */
import type es from "./messages/es";
import type { Translator } from "./translate";

type Reference = typeof es;

export type Namespace = keyof Reference;
export type MessageKey<N extends Namespace> = Extract<keyof Reference[N], string>;

/** One namespace in any locale: exactly the Spanish keys, each a string. */
export type NamespaceMessages<N extends Namespace> = { [K in MessageKey<N>]: string };

/** A whole catalog in any locale. */
export type Messages = { [N in Namespace]: NamespaceMessages<N> };

/** Translator over one namespace (what components and domain functions receive). */
export type T<N extends Namespace> = Translator<MessageKey<N>>;
