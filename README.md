# RunTeams SDK

Build employee tools and interactive views for [RunTeams](https://runteams.ai) with JavaScript or TypeScript. Each library includes type declarations and has no external runtime dependencies.

| Library | Use it to |
| --- | --- |
| [runteams-runtime](runtime/) | Access employee data and connected applications through a host provided by RunTeams. |
| [runteams-view](view/) | Read view context, manage drafts and invoke operations through a document bridge. |
| [runteams-ui](ui/) | Build a work panel, switch to a full view and follow the host theme. |

## Try the UI locally

From this checkout, serve the UI example with Python 3.

```sh
python3 -m http.server 8863 --bind 127.0.0.1 --directory ui
```

Open [the module example](http://127.0.0.1:8863/examples/module/), edit an item, expand the panel and return. The example keeps your edits in memory. It runs without an account or a desktop installation.

## Package and test

Use Node.js 24 and npm from the repository root.

```sh
node --test tests/*.test.mjs ui/tests/*.test.mjs
npm pack --ignore-scripts ./runtime ./view ./ui
```

Install the archives you need in your project, for example with `npm install --ignore-scripts /path/to/runteams-ui-0.1.0.tgz`. The packages use `private: true` to prevent accidental registry publication. The source and archives are licensed under [Apache 2.0](LICENSE).

The runtime and view clients require their respective host interfaces. See [the mock host tests](tests/clients.test.mjs) for a minimal example. The desktop host, employee authoring tools and platform services are distributed separately. The UI package includes its portable components and CSS in `ui/dist/`. No platform build step is needed here.
