/**
 * Split a translated sentence around one placeholder ("{link}") so an element (a link) can sit
 * where the language puts it. The whole sentence stays one message for translators.
 */
export function splitMessage(text: string, name: string): [before: string, after: string] {
  const marker = `{${name}}`;
  const at = text.indexOf(marker);
  if (at < 0) return [text, ""];
  return [text.slice(0, at), text.slice(at + marker.length)];
}
