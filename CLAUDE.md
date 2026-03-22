# Spectra — Project Context

## What is this?

Universal node-based simulation engine. Desktop app (Electron) where users visually build physics simulation pipelines by connecting nodes. Plugin architecture — each simulation domain (optics, thermal, CFD, etc.) is a self-contained plugin.

## Tech Stack

- **Desktop**: Electron (main + preload + renderer)
- **UI**: React + TypeScript + React Flow (node editor) + Zustand + Tailwind CSS
- **Simulation**: Python (child process, stdio NDJSON IPC)
- **Monorepo**: pnpm + Turborepo
- **i18n**: 1:1 folder structure mirroring components, lazy-loaded per feature

## Architecture Rules

1. **Maximum granularity** — every component does ONE thing. Composed like LEGO.
2. **Maximum scalability** — adding a simulation domain = adding a plugin folder. Core never changes.
3. **Plugin-first** — ALL simulation logic lives in plugins. Core is domain-agnostic.
4. **Command bus** — all graph mutations go through command system (undo/redo, shortcuts, palette).
5. **No hardcoded strings** — every user-facing string uses translation keys.
6. **Electron hardened** — contextIsolation, no nodeIntegration, sandbox, allowlisted IPC.

## Current Focus

- Phase 0: Project initialization, architecture setup, UI mockups
- First plugin: Optics & Photonics (tmm, PyMieSim, Solcore)

## Key Files

- `README.md` — full architecture documentation, folder structure, plugin API, roadmap
- `apps/desktop/` — Electron main process
- `apps/ui/` — React renderer
- `packages/` — shared libraries (graph-engine, ipc-bridge, command-bus, i18n, etc.)
- `plugins/` — simulation domain plugins
- `python/sim-engine/` — Python simulation runtime
- `design/` — UI mockups (HTML only)

## Important Decisions

- React Flow over Rete.js/LiteGraph — best UX, commercial-ready
- Python child process over HTTP/gRPC — simpler, no port conflicts, reliable
- DAG execution model — start acyclic, add loop nodes later if needed
- Versioned project schema with migrations from day one
- Crash-safe autosave (journal/WAL pattern)
