# Music streaming dashboard | Prototype

A React and TypeScript interface for exploring stream scenes, overlay design and chat controls with mock data.

Start with [App.tsx](src/App.tsx) for state and navigation, then compare the overlay canvas and dashboard in [components](src/components). Theme presets, initial chat messages and MIDI bindings come from [mockData.ts](src/data/mockData.ts).

Treat the controls as a UI prototype. A visible connection indicator alone does not demonstrate a live broadcast or hardware connection.

## Run locally

From the repository root with Node.js and npm installed, run

```sh
npm install
npm run dev -- --host 127.0.0.1
```

Open the URL Vite prints. Run `npm run build` for the production bundle.
