# estree-printer

Pure ESTree-to-JavaScript printer that restores empty lines directly from AST `loc` metadata — no `layout.json` required.

- **Docs:** https://keshavsoft.github.io/estree-printer/
- **GitHub:** https://github.com/keshavsoft/estree-printer

Built on [`astring`](https://github.com/davidbonnet/astring) with support for ES module import attributes (`with { type: "json" }`).

## Why?

When generating JavaScript from stored ESTree JSON templates (`app.js`, `routes.js`, `endpoints.js`, snippets), keeping separate `layout.json` files alongside every AST creates drift and extra boilerplate.

When the ESTree keeps `start`, `end`, and `loc` metadata on its nodes, `estree-printer` computes blank-line gaps directly:

```js
gap = Math.max(0, next.loc.start.line - prev.loc.end.line - 1);
```

One pure input (`ast`) → formatted JavaScript output. No state, no layout files.

## Install

```bash
npm install estree-printer
```

## Usage

### ES Module (Node.js / Bundlers)

```js
import printEstree from "estree-printer";

const code = printEstree(ast);
```

Versioned entry points are also available:

```js
import printEstree from "estree-printer/v3";
```

### Browser Global (`window.ks.estree.printer`)

When loaded in the browser via the built bundle, `estree-printer` registers itself using `registerGlobal` at:

```js
const code = window.ks.estree.printer(ast);
```

## Build

```bash
npm run build
```

Uses `npx @keshavsoft/build-cli` to generate the browser bundle into `docs/dist`.

## Structure

```text
src/
  index.js              # Re-exports latest version (v3)
  v1/                   # Initial CDN-based single-file version
  v2/                   # astring npm dependency, modular helpers
  v3/                   # Current: registerGlobal -> window.ks.estree.printer
    index.js
    customGenerator.js
    getLineGap.js
    registerGlobal/
      meta.js
      index.js
docs/
  index.html            # Project overview page
```

## License

MIT © KeshavSoft
