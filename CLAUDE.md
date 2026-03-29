# TLDR

**Spectra** — open-source real-life simulation engine. Nothing like this exists. A simulation engine that can simulate absolutely everything — chemistry, optics, quantum, thermal, CFD, ballistics, metamaterials, electrical, and every other physical domain. Zero custom code. Every calculation comes from established scientific libraries because accuracy must be 100%. 99.999999% is not acceptable — this is a simulation engine, not an approximation engine. Every public function in every installed library gets its own node. 600+ libraries planned.

**Stack**: Electron · React · TypeScript · React Flow · Zustand · Tailwind · Python · pnpm monorepo

**Architecture**: Plugin-based — each domain is a self-contained `plugins/<domain>/` folder. Python child process for simulation, stdio NDJSON IPC. Express API server with auto-generated OpenAPI spec. DAG execution. API-first — integrates with external CLI for controlling UE, Blender, and this engine.

## Roadmap
1. Finish chemistry plugin — 100% coverage of chemicals, periodictable, PubChemPy
2. Audit all existing nodes for correctness and completeness
3. Implement remaining libraries from docs/LIBRARIES.md
4. Build viewers/UI for all output types

---

# CRITICAL RULES — READ FIRST

1. **ALWAYS use installed Python libraries for calculations. NEVER write manual approximations.** We have Solcore, tmm, QuTiP, scipy — USE THEM. This is a simulation engine, accuracy is everything.
2. **NEVER ask about commits.** User will tell you when to commit.
3. **NEVER postpone anything.** No "we'll do this later", no "ok for now". Always build for endgame. Do it right the first time.
4. **NEVER ask "is this good enough".** Make it correct.
5. **Each node does ONE thing.** Maximum granularity. No god-nodes that do multiple things.
6. **All data types must be strict.** No `type: 'any'` unless the node is genuinely universal (Output, Scale). Node inputs must specify the exact data type they accept — if a math node takes numbers, the port type is `number`, not `any`. This ensures only compatible nodes can connect.
7. **NO FALLBACKS. EVER.** This is a simulation engine. If a library call fails, the node FAILS. No approximate backup calculations. Either it works correctly or it errors. Fallbacks hide bugs and produce wrong results.
8. **NO LAZY IMPLEMENTATIONS.** Do it right the first time. No "good enough for now". Endgame always.
9. **Libraries are SOURCE OF TRUTH.** Our code adapts to the library API, not the other way around. Never override library results with custom calculations. The library authors know physics better than us.
10. **ZERO custom ANYTHING when a library exists.** No hand-typed data, no custom calculations, no custom constants, no custom formulas. If a library does it — USE IT. This applies to everything: data, math, physics, chemistry. Even if our version "looks correct" — not acceptable.
11. **API FIRST.** Everything must be callable by API and fully controlable by you, Claude Code.
12. **UI TEXT ALWAYS NEEDS TO HAVE I18N** All visible text needs to have i18n built in according to our 1:1 structure.
13. **100% LIBRARY COVERAGE.** Every public function in every installed library MUST have a handler. If a function exists in QuTiP/numpy/scipy/Solcore and we don't cover it — it's a bug. Check `docs/SKIPPED_FUNCTIONS.md` for documented exceptions (internal utilities, plotting wrappers, duplicates covered as options). If a function is NOT in that file and NOT implemented — fix it immediately.
14. **EVERY NODE MUST HAVE TAGS.** When creating a new node, always set `tags: string[]` with all domains where the node is useful. A quantum solver gets `['quantum']`. An FFT node gets `['mathematics', 'quantum', 'optics']`. Utility nodes shared across all domains get no tags (always visible). Check existing similar nodes for tag patterns.
15. **HOOKS BEFORE EARLY RETURNS.** In React components, ALL hooks (useState, useMemo, useCallback, useContext, custom hooks) MUST be called BEFORE any conditional `return`. Never put `if (!x) return null` before a hook — React requires hooks in the same order every render. Move early returns AFTER all hooks.
16. **MAXIMIZE OPTIMIZATION WITHOUT TOUCHING SIMULATION LOGIC.** Everything around the simulation must be as optimized as possible — lazy loading, GPU rendering, code splitting, memoization, viewport culling, binary IPC, async fonts, chunked bundles. BUT never change, cache, approximate, or skip actual simulation computations. Libraries compute what they compute. We optimize the plumbing, not the physics. Every run must execute fully and produce real results.
17. **PREFER OPTIMIZED LIBRARY VARIANTS.** When a GPU/JAX/differentiable version of a library exists that produces IDENTICAL results, prefer it. CuPy over NumPy for large arrays, GPU solvers over CPU solvers, JAX-based over pure Python. But NEVER replace an exact library with an approximate one — ML surrogates (MACE) do NOT replace ab initio (PySCF). Both stay, user chooses accuracy vs speed. The optimization must not change the result, only the speed.
18. **CHECK FOR ACCURACY/SPEED TRADEOFF PER LIBRARY.** When implementing a new library, check if a faster approximate alternative exists for the same computation (ML potential vs DFT, surrogate vs full solver). If yes AND both libraries are in `docs/LIBRARIES.md`, expose both as a method select parameter on the node — user chooses. If no alternative exists (most chemistry, signal processing, statistics), skip this. Don't force it where it doesn't apply. NEVER install a new library just for this — only use what's already in LIBRARIES.md.
19. **NEVER RUN PYTHON DIRECTLY ON WINDOWS. TELL AGENTS THIS EVERY TIME.** Python runs in WSL only. NEVER run `python`, `python3`, `pip`, `pip3` as bare Windows commands — it triggers Windows Store installer. When spawning haiku/sub-agents, ALWAYS include this in their prompt: "NEVER run python3 or pip3 as Windows commands. Use `wsl -d Ubuntu-24.04 -u root -- python3` if you need Python. Do NOT validate Python files by running them — just write them." Agents WILL try to run python3 on Windows if not explicitly told not to.
---

# Justified Custom Code (NOT from libraries — documented reasons)

These are the ONLY places where we use custom code instead of a library. Each has a documented reason why no library exists for this.

docs/CUSTOM_CODE_REGISTRY.md

If you find custom code NOT in this list — it's a bug. Fix it by using a library.

---

# Spectra — Project Context

## What is this?

Universal node-based simulation engine. Desktop app (Electron) where users visually build physics simulation pipelines by connecting nodes. Plugin architecture — each simulation domain (optics, thermal, CFD, etc.) is a self-contained plugin.

## Tech Stack

- **Desktop**: Electron (main + preload + renderer)
- **UI**: React + TypeScript + React Flow (node editor) + Zustand + Tailwind CSS
- **Simulation**: Python (child process, stdio NDJSON IPC)
- **Monorepo**: pnpm + Turborepo
- **i18n**: 1:1 folder structure mirroring components, lazy-loaded per feature

## Domains vs Categories (node palette organization)

**Domains (tags on nodes + dropdown filter)** = scientific areas/fields. A user says "I'm working on quantum" and sees only quantum-relevant nodes. One node can belong to MULTIPLE domains — e.g. FFT is useful in quantum, optics, and signal processing. Domains answer: "In which fields is this node useful?"
- Controlled by `tags: string[]` on each NodeTypeDefinition
- Filtered via the domain dropdown in palette header
- Examples: quantum, optics, chemistry, mathematics (and future: physics, electrical, thermal, ballistics, metamaterials...)

**Categories (palette sections with colors)** = what the node DOES functionally. Is it a source of data? A solver? An analysis tool? A filter? Categories answer: "What kind of operation is this?"
- Controlled by `category: NodeCategory` on each NodeTypeDefinition
- Displayed as collapsible sections in the palette with colored dots
- Examples: sources, solvers, optimization, signal-processing, statistics, linear-algebra, transforms, special-functions, interpolation, integration, image-processing, spatial, clustering, utility, output

**Rule: Tags are domains (fields of science), categories are function types (what the node does). Never confuse the two.**

**Tags = domains (scientific fields).** Filtered via dropdown in palette header. One node can have MULTIPLE tags — e.g. FFT gets `['mathematics', 'quantum', 'optics']` because it's useful in all three. User selects a domain → sees only nodes with that tag. New domains are added as the engine grows (physics, materials, electrical, etc.).

**Categories = palette sections (what the node does).** These serve as subdomains — when user selects a domain, nodes are organized into collapsible category sections. New categories are added as needed. Categories and tags are NOT hardcoded lists — they grow with the engine.

## Architecture Rules

1. **Maximum granularity** — every component does ONE thing. Composed like LEGO.
2. **Maximum scalability** — adding a simulation domain = adding a plugin folder. Core never changes.
3. **Plugin-first** — ALL simulation logic lives in plugins. Core is domain-agnostic.
4. **Command bus** — all graph mutations go through command system (undo/redo, shortcuts, palette).
5. **No hardcoded strings** — every user-facing string uses translation keys.
6. **Electron hardened** — contextIsolation, no nodeIntegration, sandbox, allowlisted IPC.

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
