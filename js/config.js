// The site is only files on GitHub Pages. Two leak services (LeakCheck and Hudson Rock) do not let a page on
// another site ask them directly, so those questions go through a small relay: see relay/worker.mjs.
// With RELAY empty the site still works, and those parts link to the services instead.
// On your own computer tools/serve.mjs runs the same relay at /relay.
const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
export const RELAY = LOCAL ? '/relay' : 'https://ithinkimahacker.tortisos.workers.dev';

export const REPO = 'https://github.com/ithinkimahacker/ithinkimahacker.github.io';

/** The day tools/links.mjs last opened every link in the list. */
export const CHECKED = '31 December 2026';
