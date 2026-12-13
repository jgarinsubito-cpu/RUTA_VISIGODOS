/**
 * Development only, inlined in <head> by the root layout. A service worker that a production build
 * registered on this address (same port) kept answering the dev server with the pages and code it
 * had cached, so the browser ran older code than the server rendered: hydration errors, «Versión
 * demo» or the colour mode of an older version. This removes it and its page cache (downloaded tours
 * stay), and reloads once if it controlled the page. In the head and not in a component, because the
 * component's own code may be one of the stale copies. Self-contained: it is serialised into the script.
 */
function resetServiceWorker() {
  const sw = navigator.serviceWorker;
  if (!sw) return;
  void (async () => {
    const all = await sw.getRegistrations();
    await Promise.all(all.map((r) => r.unregister()));
    // Every time, not only with a worker: until the reload, the old worker can still open its cache
    // again for a file the page asks for.
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith("rv-shell-")).map((n) => caches.delete(n)));
    if (all.length > 0 && sw.controller) location.reload();
  })();
}

export const DEV_SW_RESET_SCRIPT = `(${resetServiceWorker.toString()})()`;
