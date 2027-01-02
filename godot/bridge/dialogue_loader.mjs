import { registerHooks } from 'node:module';

const source = path => new URL(`../../src/${path}#godot-dialogue`, import.meta.url).href;
const dialogueURL = source('charla.js');
const inventoryURL = source('investigacionVista07.js');
const emptyRenderer = 'data:text/javascript,export%20%7B%7D';
const peephole = 'data:text/javascript,' + encodeURIComponent('export const exterior = () => () => "";');

// Keep charla.js and the investigation inventory formatter intact. Only these
// exact edges bypass render dependencies. Alternate URLs keep both shimmed
// instances out of the regular module cache entries.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === dialogueURL) {
      if (specifier === './figuras.js') return next(peephole, context);
      if (specifier === './investigacionVista07.js') return next(inventoryURL, context);
    }
    if (context.parentURL === inventoryURL && specifier === 'three') return next(emptyRenderer, context);
    return next(specifier, context);
  },
});

export let charla;
try {
  ({ charla } = await import(dialogueURL));
} finally {
  hooks.deregister();
}
