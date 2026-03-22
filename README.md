# Spectra

**Universal node-based simulation engine for physics and engineering.**

A desktop application where users visually build simulation pipelines by connecting nodes — like Blender shader nodes or Unreal Blueprints, but for science. Each node represents a discrete physical operation (material, layer, light source, detector, etc.) and the graph executes as a DAG through a Python simulation backend.

---

## Vision

One platform to simulate everything — optics, thermodynamics, electromagnetics, fluid dynamics, structural mechanics, quantum systems, and more. Each simulation domain is a self-contained plugin. The core engine doesn't know or care what physics it's running — it just executes graphs.

---

## Tech Stack

| Component | Technology | Why |
|---|---|---|
| Desktop shell | Electron | Cross-platform, native feel |
| UI framework | React + TypeScript | Type safety, ecosystem, React Flow compatibility |
| Node editor | React Flow | Best UX, custom nodes, minimap, commercial-ready |
| State management | Zustand | Lightweight, perfect with React Flow |
| Styling | Tailwind CSS | Rapid development, consistent design |
| Simulation engine | Python | Vast ecosystem of scientific libraries |
| IPC (Electron-Python) | Child process + stdio NDJSON | No ports, no firewalls, reliable, streamable |
| Monorepo | pnpm + Turborepo | Fast, simple, scalable |
| i18n | Custom (1:1 folder structure) | Maximum granularity, scalable translations |

---

## Architecture Principles

### 1. Maximum Granularity
Every component, every node, every module does **ONE thing**. Composed like LEGO blocks. No god objects, no kitchen-sink modules.

### 2. Maximum Scalability
Architecture must support growing from 1 simulation plugin to 100+ without touching core code. Adding a new simulation domain = adding a new plugin folder.

### 3. Plugin-First
The core engine is domain-agnostic. ALL simulation-specific logic lives in plugins. Core provides: graph execution, IPC, UI shell, state management, persistence.

### 4. Separation of Concerns
- **Editor layer** (React Flow) — visual graph editing, UX
- **Graph engine** — validation, topological sorting, execution planning
- **Simulation runtime** — Python process, actual computation
- **Persistence layer** — save/load, versioning, migrations

---

## Folder Structure

```
spectra/
│
├── apps/
│   ├── desktop/                            # Electron main process + preload
│   │   ├── src/
│   │   │   ├── main/                       # Electron main process
│   │   │   │   ├── app-lifecycle.ts        # App ready, activate, quit handlers
│   │   │   │   ├── app-config.ts           # App-level config (paths, env)
│   │   │   │   ├── app-protocol.ts         # Custom protocol handler (spectra://)
│   │   │   │   ├── windows/
│   │   │   │   │   ├── window-factory.ts   # Create windows with options
│   │   │   │   │   ├── window-state.ts     # Persist window size/position
│   │   │   │   │   └── window-types.ts     # Window config types
│   │   │   │   ├── ipc/
│   │   │   │   │   ├── channel-registry.ts # Allowlisted IPC channels
│   │   │   │   │   ├── file-channels.ts    # File open/save/recent handlers
│   │   │   │   │   ├── python-channels.ts  # Python process IPC forwarding
│   │   │   │   │   ├── app-channels.ts     # App info, theme, settings
│   │   │   │   │   └── dialog-channels.ts  # Native dialog handlers
│   │   │   │   ├── python/
│   │   │   │   │   ├── spawner.ts          # Spawn Python child process
│   │   │   │   │   ├── health-check.ts     # Ping/pong liveness monitor
│   │   │   │   │   ├── restart-strategy.ts # Auto-restart on crash
│   │   │   │   │   └── env-resolver.ts     # Find Python binary, venv
│   │   │   │   ├── updater/
│   │   │   │   │   ├── update-checker.ts   # Check for new versions
│   │   │   │   │   ├── update-installer.ts # Download + install update
│   │   │   │   │   └── update-channels.ts  # Alpha/beta/stable channels
│   │   │   │   └── menu/
│   │   │   │       ├── menu-builder.ts     # Build native menu bar
│   │   │   │       ├── menu-actions.ts     # Menu action handlers
│   │   │   │       └── context-menu.ts     # Right-click context menus
│   │   │   └── preload/
│   │   │       ├── index.ts                # Context bridge entry
│   │   │       ├── api-surface.ts          # Exposed API definition
│   │   │       └── validators.ts           # Input validation before IPC
│   │   ├── electron-builder.yml
│   │   └── package.json
│   │
│   └── ui/                                 # React renderer (ALL visual UI)
│       ├── src/
│       │   ├── app/
│       │   │   ├── app.tsx                 # Root app component
│       │   │   ├── app-providers.tsx        # Context providers wrapper
│       │   │   ├── app-layout.tsx           # Main layout (sidebar, canvas, panels)
│       │   │   ├── app-router.tsx           # Route definitions
│       │   │   └── app-error-boundary.tsx   # Top-level error boundary
│       │   │
│       │   ├── features/
│       │   │   ├── canvas/                 # Node editor canvas
│       │   │   │   ├── components/
│       │   │   │   │   ├── canvas-container.tsx      # React Flow wrapper
│       │   │   │   │   ├── canvas-controls.tsx       # Zoom, fit, lock buttons
│       │   │   │   │   ├── canvas-minimap.tsx         # Minimap overlay
│       │   │   │   │   ├── canvas-background.tsx      # Grid/dots background
│       │   │   │   │   └── canvas-selection-box.tsx   # Multi-select rectangle
│       │   │   │   ├── nodes/
│       │   │   │   │   ├── base-node.tsx              # Base node renderer
│       │   │   │   │   ├── node-header.tsx            # Node title bar
│       │   │   │   │   ├── node-port.tsx              # Input/output port handle
│       │   │   │   │   ├── node-parameter.tsx         # Inline parameter control
│       │   │   │   │   ├── node-status-badge.tsx      # Running/error/done badge
│       │   │   │   │   ├── node-preview.tsx           # Mini result preview
│       │   │   │   │   └── node-context-menu.tsx      # Right-click menu on node
│       │   │   │   ├── edges/
│       │   │   │   │   ├── base-edge.tsx              # Base edge renderer
│       │   │   │   │   ├── edge-label.tsx             # Data type label on edge
│       │   │   │   │   └── edge-animation.tsx         # Flow animation (running)
│       │   │   │   ├── hooks/
│       │   │   │   │   ├── use-canvas-state.ts        # Canvas zoom/pan state
│       │   │   │   │   ├── use-node-drag.ts           # Node drag handlers
│       │   │   │   │   ├── use-connection.ts          # Edge connection logic
│       │   │   │   │   └── use-canvas-shortcuts.ts    # Canvas keyboard shortcuts
│       │   │   │   ├── stores/
│       │   │   │   │   └── canvas-store.ts            # Canvas-specific state
│       │   │   │   ├── types/
│       │   │   │   │   └── canvas-types.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── node-palette/           # Node search & drag palette
│       │   │   │   ├── components/
│       │   │   │   │   ├── palette-container.tsx      # Palette sidebar
│       │   │   │   │   ├── palette-search.tsx         # Fuzzy search input
│       │   │   │   │   ├── palette-category.tsx       # Collapsible category
│       │   │   │   │   ├── palette-item.tsx           # Draggable node item
│       │   │   │   │   ├── palette-favorites.tsx      # Pinned/favorite nodes
│       │   │   │   │   └── palette-recent.tsx         # Recently used nodes
│       │   │   │   ├── hooks/
│       │   │   │   │   ├── use-palette-search.ts
│       │   │   │   │   └── use-palette-drag.ts
│       │   │   │   ├── types/
│       │   │   │   │   └── palette-types.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── properties/             # Selected node property panel
│       │   │   │   ├── components/
│       │   │   │   │   ├── properties-panel.tsx       # Panel container
│       │   │   │   │   ├── property-header.tsx        # Node name, icon, type
│       │   │   │   │   ├── property-group.tsx         # Collapsible param group
│       │   │   │   │   ├── property-row.tsx           # Single param label + control
│       │   │   │   │   └── property-empty.tsx         # "Select a node" placeholder
│       │   │   │   ├── editors/                       # Per-type parameter editors
│       │   │   │   │   ├── number-editor.tsx           # Numeric input + slider
│       │   │   │   │   ├── range-editor.tsx            # Min/max range
│       │   │   │   │   ├── select-editor.tsx           # Dropdown select
│       │   │   │   │   ├── boolean-editor.tsx          # Toggle switch
│       │   │   │   │   ├── text-editor.tsx             # Text input
│       │   │   │   │   ├── color-editor.tsx            # Color picker
│       │   │   │   │   ├── material-editor.tsx         # Material database picker
│       │   │   │   │   └── curve-editor.tsx            # Custom curve/spectrum input
│       │   │   │   ├── hooks/
│       │   │   │   │   └── use-selected-node.ts
│       │   │   │   ├── types/
│       │   │   │   │   └── property-types.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── results/                # Simulation results & visualizations
│       │   │   │   ├── components/
│       │   │   │   │   ├── results-panel.tsx           # Results panel container
│       │   │   │   │   ├── results-tabs.tsx            # Tab per result set
│       │   │   │   │   ├── results-empty.tsx           # "Run simulation" placeholder
│       │   │   │   │   └── results-export.tsx          # Export CSV/PNG/PDF
│       │   │   │   ├── charts/
│       │   │   │   │   ├── spectrum-chart.tsx          # Wavelength vs value plot
│       │   │   │   │   ├── comparison-chart.tsx        # Overlay multiple spectra
│       │   │   │   │   ├── efficiency-gauge.tsx        # Circular efficiency display
│       │   │   │   │   ├── heatmap-chart.tsx           # 2D parameter sweep
│       │   │   │   │   └── table-view.tsx              # Raw data table
│       │   │   │   ├── hooks/
│       │   │   │   │   ├── use-results-data.ts
│       │   │   │   │   └── use-chart-options.ts
│       │   │   │   ├── types/
│       │   │   │   │   └── results-types.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── run-history/             # Simulation run history & comparison
│       │   │   │   ├── components/
│       │   │   │   │   ├── run-history-panel.tsx       # Run history sidebar/panel
│       │   │   │   │   ├── run-list.tsx                # List of all runs (sortable)
│       │   │   │   │   ├── run-list-item.tsx           # Single run entry
│       │   │   │   │   ├── run-detail.tsx              # Full run detail view
│       │   │   │   │   ├── run-timeline.tsx            # Visual timeline of node executions
│       │   │   │   │   ├── run-diff.tsx                # Side-by-side run comparison
│       │   │   │   │   ├── run-parameters.tsx          # All parameters used in run
│       │   │   │   │   ├── run-node-log.tsx            # Per-node execution log
│       │   │   │   │   ├── run-environment.tsx         # System info at run time
│       │   │   │   │   ├── run-export-dialog.tsx       # Export run as ZIP/CSV/JSON
│       │   │   │   │   ├── run-import-dialog.tsx       # Import external run
│       │   │   │   │   ├── run-tags.tsx                # Tag/label management
│       │   │   │   │   └── run-search.tsx              # Search & filter runs
│       │   │   │   ├── hooks/
│       │   │   │   │   ├── use-run-history.ts
│       │   │   │   │   ├── use-run-comparison.ts
│       │   │   │   │   └── use-run-export.ts
│       │   │   │   ├── types/
│       │   │   │   │   └── run-history-types.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── toolbar/                # Top toolbar (run, stop, save, etc.)
│       │   │   │   ├── components/
│       │   │   │   │   ├── toolbar-container.tsx
│       │   │   │   │   ├── toolbar-run-button.tsx      # Run/stop simulation
│       │   │   │   │   ├── toolbar-progress.tsx        # Execution progress bar
│       │   │   │   │   ├── toolbar-undo-redo.tsx       # Undo/redo buttons
│       │   │   │   │   └── toolbar-zoom.tsx            # Zoom controls
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── command-palette/         # Ctrl+K command palette
│       │   │   │   ├── components/
│       │   │   │   │   ├── palette-modal.tsx
│       │   │   │   │   ├── palette-input.tsx
│       │   │   │   │   └── palette-result-item.tsx
│       │   │   │   ├── hooks/
│       │   │   │   │   └── use-command-search.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── project/                # Project management
│       │   │   │   ├── components/
│       │   │   │   │   ├── project-welcome.tsx         # Welcome screen
│       │   │   │   │   ├── project-recent.tsx          # Recent projects list
│       │   │   │   │   ├── project-recovery.tsx        # Crash recovery dialog
│       │   │   │   │   └── project-save-dialog.tsx
│       │   │   │   ├── hooks/
│       │   │   │   │   ├── use-project-file.ts
│       │   │   │   │   └── use-recent-projects.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   ├── settings/               # App settings
│       │   │   │   ├── components/
│       │   │   │   │   ├── settings-modal.tsx
│       │   │   │   │   ├── settings-general.tsx        # Language, theme
│       │   │   │   │   ├── settings-canvas.tsx         # Grid, snap, defaults
│       │   │   │   │   ├── settings-simulation.tsx     # Python path, timeouts
│       │   │   │   │   ├── settings-shortcuts.tsx      # Keybinding editor
│       │   │   │   │   ├── settings-plugins.tsx        # Plugin manager
│       │   │   │   │   └── settings-telemetry.tsx      # Privacy controls
│       │   │   │   ├── hooks/
│       │   │   │   │   └── use-settings.ts
│       │   │   │   └── index.ts
│       │   │   │
│       │   │   └── status-bar/             # Bottom status bar
│       │   │       ├── components/
│       │   │       │   ├── status-bar-container.tsx
│       │   │       │   ├── status-python.tsx           # Python process status
│       │   │       │   ├── status-simulation.tsx       # Current run status
│       │   │       │   └── status-zoom.tsx             # Current zoom level
│       │   │       └── index.ts
│       │   │
│       │   ├── hooks/                      # Shared hooks (app-wide)
│       │   │   ├── use-electron-ipc.ts     # IPC communication hook
│       │   │   ├── use-theme.ts            # Theme provider hook
│       │   │   ├── use-keyboard.ts         # Global keyboard listener
│       │   │   └── use-window-title.ts     # Dynamic window title
│       │   │
│       │   ├── stores/                     # Global Zustand stores
│       │   │   ├── graph-store.ts          # Nodes, edges, graph state
│       │   │   ├── simulation-store.ts     # Run state, jobs, results
│       │   │   ├── ui-store.ts             # Panel visibility, layout
│       │   │   ├── project-store.ts        # Current project metadata
│       │   │   └── plugin-store.ts         # Loaded plugins state
│       │   │
│       │   ├── types/                      # App-wide types
│       │   │   ├── electron.d.ts           # Preload API types
│       │   │   ├── theme.ts                # Theme token types
│       │   │   └── globals.ts              # Global type augmentations
│       │   │
│       │   └── styles/
│       │       ├── tailwind.css            # Tailwind entry
│       │       ├── tokens.css              # Design tokens (CSS variables)
│       │       ├── react-flow.css          # React Flow overrides
│       │       └── animations.css          # Shared animations
│       │
│       ├── index.html
│       └── package.json
│
├── packages/                               # Shared libraries (domain-agnostic)
│   │
│   ├── graph-engine/                       # Core graph model & execution
│   │   ├── src/
│   │   │   ├── model/
│   │   │   │   ├── node.ts                 # NodeInstance type
│   │   │   │   ├── node-type.ts            # NodeType schema
│   │   │   │   ├── edge.ts                 # Edge type (source port → target port)
│   │   │   │   ├── port.ts                 # Port definition (input/output)
│   │   │   │   ├── graph.ts                # Graph container (nodes + edges)
│   │   │   │   ├── graph-version.ts        # Immutable graph snapshot
│   │   │   │   └── data-types.ts           # Port data type registry
│   │   │   ├── validation/
│   │   │   │   ├── type-checker.ts         # Port type compatibility
│   │   │   │   ├── cycle-detector.ts       # Detect cycles in graph
│   │   │   │   ├── completeness-checker.ts # All required inputs connected?
│   │   │   │   ├── validator.ts            # Orchestrates all checks
│   │   │   │   └── validation-error.ts     # Structured validation errors
│   │   │   ├── planner/
│   │   │   │   ├── topological-sort.ts     # DAG ordering
│   │   │   │   ├── execution-plan.ts       # Plan type (ordered node list)
│   │   │   │   ├── parallel-groups.ts      # Find parallelizable branches
│   │   │   │   └── plan-builder.ts         # Build plan from graph
│   │   │   ├── executor/
│   │   │   │   ├── executor.ts             # Execute plan step by step
│   │   │   │   ├── node-runner.ts          # Run single node (via IPC)
│   │   │   │   ├── result-cache.ts         # Input hash → output memoization
│   │   │   │   └── execution-context.ts    # Runtime context (results, logs)
│   │   │   └── index.ts
│   │   ├── tests/
│   │   │   ├── type-checker.test.ts
│   │   │   ├── cycle-detector.test.ts
│   │   │   ├── topological-sort.test.ts
│   │   │   └── executor.test.ts
│   │   └── package.json
│   │
│   ├── node-registry/                      # Plugin discovery & node registration
│   │   ├── src/
│   │   │   ├── registry.ts                 # Central node type registry
│   │   │   ├── loader.ts                   # Plugin loader (dynamic import)
│   │   │   ├── scanner.ts                  # Scan plugins/ folder for manifests
│   │   │   ├── manifest-parser.ts          # Parse manifest.json
│   │   │   ├── manifest-validator.ts       # Validate manifest against schema
│   │   │   ├── dependency-resolver.ts      # Resolve plugin dependencies
│   │   │   ├── version-checker.ts          # Engine compatibility check
│   │   │   └── types.ts                    # NodeDefinition, PluginManifest types
│   │   └── package.json
│   │
│   ├── ipc-bridge/                         # Electron <-> Python communication
│   │   ├── src/
│   │   │   ├── client/
│   │   │   │   ├── ipc-client.ts           # Send commands, receive results
│   │   │   │   ├── request-tracker.ts      # Track pending requests by ID
│   │   │   │   └── timeout-handler.ts      # Request timeout management
│   │   │   ├── protocol/
│   │   │   │   ├── message-types.ts        # All message type definitions
│   │   │   │   ├── serializer.ts           # JSON serialization/deserialization
│   │   │   │   ├── correlation-id.ts       # UUID generation for requests
│   │   │   │   └── message-validator.ts    # Validate incoming messages
│   │   │   ├── process/
│   │   │   │   ├── process-manager.ts      # Python process lifecycle
│   │   │   │   ├── stdio-reader.ts         # NDJSON line reader from stdout
│   │   │   │   ├── stdio-writer.ts         # NDJSON line writer to stdin
│   │   │   │   └── stderr-handler.ts       # Python stderr capture & logging
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   ├── ui-components/                      # Shared UI primitives
│   │   ├── src/
│   │   │   ├── charts/
│   │   │   │   ├── line-chart.tsx          # Generic line chart
│   │   │   │   ├── area-chart.tsx          # Filled area chart
│   │   │   │   ├── bar-chart.tsx           # Bar chart
│   │   │   │   ├── chart-axis.tsx          # Axis component
│   │   │   │   ├── chart-legend.tsx        # Legend component
│   │   │   │   ├── chart-tooltip.tsx       # Hover tooltip
│   │   │   │   └── chart-container.tsx     # Responsive wrapper
│   │   │   ├── controls/
│   │   │   │   ├── slider.tsx              # Numeric slider
│   │   │   │   ├── number-input.tsx        # Numeric input with validation
│   │   │   │   ├── text-input.tsx          # Text input
│   │   │   │   ├── select.tsx              # Dropdown select
│   │   │   │   ├── toggle.tsx              # Boolean toggle
│   │   │   │   ├── color-picker.tsx        # Color picker
│   │   │   │   ├── file-picker.tsx         # File browser
│   │   │   │   └── search-input.tsx        # Search with clear button
│   │   │   ├── layout/
│   │   │   │   ├── panel.tsx               # Resizable panel
│   │   │   │   ├── split-view.tsx          # Horizontal/vertical split
│   │   │   │   ├── tabs.tsx                # Tab container
│   │   │   │   ├── tab-item.tsx            # Single tab
│   │   │   │   ├── modal.tsx               # Modal dialog
│   │   │   │   ├── popover.tsx             # Popover/dropdown
│   │   │   │   ├── collapsible.tsx         # Collapsible section
│   │   │   │   └── scroll-area.tsx         # Custom scrollbar
│   │   │   ├── feedback/
│   │   │   │   ├── spinner.tsx             # Loading spinner
│   │   │   │   ├── progress-bar.tsx        # Determinate progress
│   │   │   │   ├── skeleton.tsx            # Skeleton loader
│   │   │   │   ├── toast.tsx               # Toast notification
│   │   │   │   ├── error-display.tsx       # Error message display
│   │   │   │   └── empty-state.tsx         # Empty state placeholder
│   │   │   ├── data/
│   │   │   │   ├── data-table.tsx          # Sortable data table
│   │   │   │   ├── data-table-header.tsx   # Table header
│   │   │   │   ├── data-table-row.tsx      # Table row
│   │   │   │   └── data-table-cell.tsx     # Table cell
│   │   │   └── icons/
│   │   │       ├── icon.tsx                # Base icon component
│   │   │       └── icon-registry.ts        # Icon name → SVG mapping
│   │   └── package.json
│   │
│   ├── command-bus/                        # Undo/redo + command system
│   │   ├── src/
│   │   │   ├── bus.ts                      # Command dispatch & history stack
│   │   │   ├── history.ts                  # Undo/redo history management
│   │   │   ├── command.ts                  # Base command interface
│   │   │   ├── command-registry.ts         # Register named commands
│   │   │   ├── shortcut-registry.ts        # Key combo → command mapping
│   │   │   ├── shortcut-context.ts         # Scoped shortcuts (canvas, modal, etc.)
│   │   │   ├── commands/
│   │   │   │   ├── add-node.ts
│   │   │   │   ├── remove-node.ts
│   │   │   │   ├── move-node.ts
│   │   │   │   ├── add-edge.ts
│   │   │   │   ├── remove-edge.ts
│   │   │   │   ├── update-parameter.ts
│   │   │   │   ├── group-nodes.ts
│   │   │   │   ├── ungroup-nodes.ts
│   │   │   │   ├── duplicate-selection.ts
│   │   │   │   ├── paste-nodes.ts
│   │   │   │   └── batch-command.ts        # Group multiple commands as one undo
│   │   │   └── types.ts
│   │   └── package.json
│   │
│   ├── persistence/                        # Project save/load + versioning
│   │   ├── src/
│   │   │   ├── serializer/
│   │   │   │   ├── graph-serializer.ts     # Graph → JSON
│   │   │   │   ├── graph-deserializer.ts   # JSON → Graph
│   │   │   │   └── sanitizer.ts            # Strip runtime-only state
│   │   │   ├── migrations/
│   │   │   │   ├── migration-runner.ts     # Execute migrations in sequence
│   │   │   │   ├── migration-registry.ts   # Register version migrations
│   │   │   │   └── v1-to-v2.ts             # Example migration
│   │   │   ├── autosave/
│   │   │   │   ├── autosave-manager.ts     # Timer + dirty check
│   │   │   │   ├── journal-writer.ts       # WAL/journal for crash safety
│   │   │   │   └── recovery-manager.ts     # Detect + restore after crash
│   │   │   ├── project-schema.ts           # Versioned .spectra file schema
│   │   │   ├── recent-projects.ts          # Recent projects list (paths + meta)
│   │   │   └── file-io.ts                  # Atomic file read/write
│   │   └── package.json
│   │
│   ├── run-recorder/                       # Simulation run recording & history
│   │   ├── src/
│   │   │   ├── recorder/
│   │   │   │   ├── run-recorder.ts         # Capture run data as it executes
│   │   │   │   ├── run-record.ts           # RunRecord type definition
│   │   │   │   ├── node-run-record.ts      # Per-node execution record
│   │   │   │   ├── environment-capture.ts  # Capture OS, CPU, RAM, versions
│   │   │   │   ├── graph-snapshot.ts       # Immutable graph snapshot at run time
│   │   │   │   └── input-hasher.ts         # Hash inputs for cache keys
│   │   │   ├── storage/
│   │   │   │   ├── run-store.ts            # Save/load run records to disk
│   │   │   │   ├── run-index.ts            # Index of all runs (fast search)
│   │   │   │   ├── data-store.ts           # Large data files (arrays, spectra)
│   │   │   │   ├── retention-policy.ts     # Auto-cleanup old runs
│   │   │   │   └── storage-paths.ts        # ~/.spectra/runs/ path management
│   │   │   ├── comparison/
│   │   │   │   ├── run-differ.ts           # Diff two runs (params, results)
│   │   │   │   ├── result-overlay.ts       # Overlay results from multiple runs
│   │   │   │   └── parameter-diff.ts       # Show parameter changes between runs
│   │   │   ├── export/
│   │   │   │   ├── run-exporter.ts         # Export run as ZIP bundle
│   │   │   │   ├── csv-exporter.ts         # Export results as CSV
│   │   │   │   ├── json-exporter.ts        # Export as raw JSON
│   │   │   │   └── run-importer.ts         # Import run bundle
│   │   │   └── types.ts
│   │   └── package.json
│   │
│   ├── telemetry/                          # Application logging & diagnostics
│   │   ├── src/
│   │   │   ├── logging/
│   │   │   │   ├── logger.ts               # Structured JSON logger
│   │   │   │   ├── log-levels.ts           # Debug, info, warn, error, fatal
│   │   │   │   ├── log-transport-console.ts # Console transport (dev)
│   │   │   │   ├── log-transport-file.ts   # Rolling file transport
│   │   │   │   ├── log-rotation.ts         # File rotation (50MB, 7 days)
│   │   │   │   └── log-formatter.ts        # Format log entries as JSON
│   │   │   ├── events/
│   │   │   │   ├── event-emitter.ts        # Typed event system
│   │   │   │   ├── event-types.ts          # All loggable event definitions
│   │   │   │   ├── ipc-events.ts           # IPC message events
│   │   │   │   ├── graph-events.ts         # Graph change events
│   │   │   │   ├── execution-events.ts     # Simulation execution events
│   │   │   │   ├── plugin-events.ts        # Plugin lifecycle events
│   │   │   │   ├── python-events.ts        # Python process events
│   │   │   │   ├── file-events.ts          # File operation events
│   │   │   │   └── user-action-events.ts   # User interaction events
│   │   │   ├── metrics/
│   │   │   │   ├── metrics-collector.ts    # Collect perf metrics
│   │   │   │   ├── timer.ts                # Execution timer utility
│   │   │   │   ├── memory-tracker.ts       # Memory usage snapshots
│   │   │   │   ├── ipc-latency.ts          # IPC roundtrip tracker
│   │   │   │   ├── cache-stats.ts          # Cache hit/miss rates
│   │   │   │   └── ui-performance.ts       # Frame rate, render time
│   │   │   ├── crash/
│   │   │   │   ├── crash-reporter.ts       # Capture crash info
│   │   │   │   ├── crash-log-writer.ts     # Write to ~/.spectra/logs/crashes/
│   │   │   │   ├── diagnostics-bundle.ts   # One-click export for support
│   │   │   │   └── error-taxonomy.ts       # Structured error codes
│   │   │   ├── privacy/
│   │   │   │   ├── consent-manager.ts      # Opt-in/out controls
│   │   │   │   ├── data-sanitizer.ts       # Strip PII from telemetry
│   │   │   │   └── path-redactor.ts        # Redact file paths in logs
│   │   │   └── correlation-id.ts           # Trace across renderer/main/python
│   │   └── package.json
│   │
│   └── i18n/                               # Internationalization system
│       ├── src/
│       │   ├── provider.tsx                # I18nProvider React context
│       │   ├── use-translation.ts          # useT() hook
│       │   ├── loader.ts                   # Lazy load locale files
│       │   ├── interpolator.ts             # Variable interpolation in strings
│       │   ├── pluralizer.ts               # Plural rules per language
│       │   ├── locale-detector.ts          # Detect system locale
│       │   └── types.ts                    # TranslationKey, Locale types
│       ├── locales/                         # 1:1 mirror of apps/ui/src structure
│       │   ├── en/
│       │   │   ├── app/
│       │   │   │   ├── shell.json          # App chrome (menus, title)
│       │   │   │   └── error-boundary.json
│       │   │   ├── features/
│       │   │   │   ├── canvas/
│       │   │   │   │   ├── controls.json
│       │   │   │   │   ├── nodes.json
│       │   │   │   │   └── edges.json
│       │   │   │   ├── node-palette/
│       │   │   │   │   ├── search.json
│       │   │   │   │   └── categories.json
│       │   │   │   ├── properties/
│       │   │   │   │   ├── panel.json
│       │   │   │   │   └── editors.json
│       │   │   │   ├── results/
│       │   │   │   │   ├── panel.json
│       │   │   │   │   ├── charts.json
│       │   │   │   │   └── export.json
│       │   │   │   ├── run-history/
│       │   │   │   │   ├── list.json
│       │   │   │   │   ├── detail.json
│       │   │   │   │   ├── comparison.json
│       │   │   │   │   └── export.json
│       │   │   │   ├── toolbar/
│       │   │   │   │   └── actions.json
│       │   │   │   ├── command-palette.json
│       │   │   │   ├── project/
│       │   │   │   │   ├── welcome.json
│       │   │   │   │   ├── recent.json
│       │   │   │   │   └── recovery.json
│       │   │   │   ├── settings/
│       │   │   │   │   ├── general.json
│       │   │   │   │   ├── canvas.json
│       │   │   │   │   ├── simulation.json
│       │   │   │   │   ├── shortcuts.json
│       │   │   │   │   ├── plugins.json
│       │   │   │   │   └── telemetry.json
│       │   │   │   └── status-bar.json
│       │   │   ├── common/
│       │   │   │   ├── actions.json        # OK, Cancel, Save, Delete, etc.
│       │   │   │   ├── errors.json         # Generic error messages
│       │   │   │   ├── units.json          # nm, eV, W/m², etc.
│       │   │   │   └── time.json           # Relative time, durations
│       │   │   └── dialogs.json            # Confirm, alert, prompts
│       │   ├── cs/                          # Czech — exact same structure
│       │   └── ...                          # Any language — exact same structure
│       └── package.json
│
├── plugins/                                # Simulation domain plugins
│   └── optics/                             # FIRST PLUGIN — multi-layer energy harvesting
│       ├── manifest.json
│       │
│       ├── nodes/                          # Node definitions (TypeScript)
│       │   ├── sources/                    # Light & radiation sources
│       │   │   ├── solar-spectrum.ts       # AM1.5G standard solar spectrum
│       │   │   ├── blackbody-source.ts     # Blackbody radiation at temperature T
│       │   │   ├── monochromatic-source.ts # Single wavelength source
│       │   │   ├── thermal-radiation.ts    # Night-time IR thermal emission
│       │   │   └── custom-spectrum.ts      # User-defined spectrum input
│       │   │
│       │   ├── materials/                  # Material definitions
│       │   │   ├── material-database.ts    # Lookup from refractive index database
│       │   │   ├── custom-material.ts      # User-defined n,k values
│       │   │   ├── metal.ts                # Metal properties (Au, Ag, Al, Cu)
│       │   │   ├── dielectric.ts           # Dielectric properties (SiO2, TiO2)
│       │   │   ├── semiconductor.ts        # Semiconductor (Si, GaAs, perovskite)
│       │   │   └── metamaterial.ts         # Effective medium metamaterial
│       │   │
│       │   ├── structures/                 # Physical structures
│       │   │   ├── thin-film-layer.ts      # Single layer (material + thickness)
│       │   │   ├── layer-stack.ts          # Stack multiple layers
│       │   │   ├── nanoparticle.ts         # Single nanoparticle (shape, size, material)
│       │   │   ├── nanoparticle-array.ts   # Array/distribution on surface
│       │   │   ├── quantum-dot.ts          # QD (material, diameter)
│       │   │   ├── quantum-dot-layer.ts    # QD embedded in host matrix
│       │   │   ├── grating.ts              # Periodic surface grating
│       │   │   └── core-shell.ts           # Core-shell nanostructure
│       │   │
│       │   ├── solvers/                    # Simulation solvers
│       │   │   ├── tmm-solver.ts           # Transfer matrix method
│       │   │   ├── mie-solver.ts           # Mie scattering theory
│       │   │   ├── effective-medium.ts     # Maxwell-Garnett / Bruggeman
│       │   │   └── fresnel-solver.ts       # Fresnel equations (single interface)
│       │   │
│       │   ├── analysis/                   # Post-processing & analysis
│       │   │   ├── absorption-spectrum.ts  # Extract absorption vs wavelength
│       │   │   ├── reflection-spectrum.ts  # Extract reflection vs wavelength
│       │   │   ├── transmission-spectrum.ts # Extract transmission vs wavelength
│       │   │   ├── solar-efficiency.ts     # Photovoltaic efficiency (Shockley-Queisser)
│       │   │   ├── integrated-power.ts     # Total absorbed/reflected power (W/m²)
│       │   │   ├── spectral-comparison.ts  # Compare two spectra (A vs B)
│       │   │   ├── parameter-sweep.ts      # Sweep one parameter, plot results
│       │   │   └── multi-exciton.ts        # Multi-exciton generation model
│       │   │
│       │   ├── output/                     # Visualization & export
│       │   │   ├── spectrum-plot.ts        # Plot spectrum (absorption/R/T)
│       │   │   ├── layer-diagram.ts        # Visual layer stack diagram
│       │   │   ├── comparison-plot.ts      # Overlay multiple results
│       │   │   ├── electric-field-plot.ts  # E-field distribution in stack
│       │   │   └── export-data.ts          # Export raw data (CSV, JSON)
│       │   │
│       │   └── utility/                    # Helper nodes
│       │       ├── wavelength-range.ts     # Define wavelength range
│       │       ├── angle-of-incidence.ts   # Set light angle
│       │       ├── polarization.ts         # s-pol, p-pol, unpolarized
│       │       ├── temperature.ts          # Temperature input
│       │       └── unit-converter.ts       # nm↔eV, Hz↔wavelength, etc.
│       │
│       ├── python/                         # Python simulation handlers
│       │   ├── __init__.py
│       │   ├── handlers/
│       │   │   ├── sources/
│       │   │   │   ├── solar_spectrum.py
│       │   │   │   ├── blackbody_source.py
│       │   │   │   └── thermal_radiation.py
│       │   │   ├── materials/
│       │   │   │   ├── material_database.py    # refractiveindex.info data
│       │   │   │   ├── metal_properties.py
│       │   │   │   └── effective_medium.py
│       │   │   ├── solvers/
│       │   │   │   ├── tmm_solver.py           # tmm library wrapper
│       │   │   │   ├── mie_solver.py           # PyMieSim wrapper
│       │   │   │   └── fresnel_solver.py
│       │   │   ├── analysis/
│       │   │   │   ├── efficiency.py           # Solcore efficiency calc
│       │   │   │   ├── integrated_power.py
│       │   │   │   ├── parameter_sweep.py
│       │   │   │   └── multi_exciton.py
│       │   │   └── utility/
│       │   │       └── unit_converter.py
│       │   ├── data/
│       │   │   └── materials/                  # Bundled material data files
│       │   │       ├── metals.json
│       │   │       ├── dielectrics.json
│       │   │       └── semiconductors.json
│       │   └── requirements.txt                # tmm, PyMieSim, solcore, numpy, scipy
│       │
│       ├── locales/
│       │   ├── en/
│       │   │   ├── sources.json
│       │   │   ├── materials.json
│       │   │   ├── structures.json
│       │   │   ├── solvers.json
│       │   │   ├── analysis.json
│       │   │   ├── output.json
│       │   │   └── utility.json
│       │   └── cs/
│       │       ├── sources.json
│       │       ├── materials.json
│       │       ├── structures.json
│       │       ├── solvers.json
│       │       ├── analysis.json
│       │       ├── output.json
│       │       └── utility.json
│       │
│       ├── presets/                         # Pre-built node graph templates
│       │   ├── simple-antireflection.json   # Basic AR coating design
│       │   ├── silicon-solar-cell.json      # Standard Si reference
│       │   ├── multi-layer-harvester.json   # Our 5-layer concept
│       │   └── plasmonic-enhanced.json      # Plasmonic nanoparticle on Si
│       │
│       └── README.md
│
├── python/                                 # Python simulation runtime
│   └── sim-engine/
│       ├── src/
│       │   ├── __main__.py                 # Entrypoint (stdin/stdout NDJSON loop)
│       │   ├── ipc/
│       │   │   ├── message_parser.py       # Parse incoming NDJSON
│       │   │   ├── message_builder.py      # Build outgoing messages
│       │   │   ├── stdin_reader.py         # Async stdin line reader
│       │   │   └── stdout_writer.py        # Thread-safe stdout writer
│       │   ├── execution/
│       │   │   ├── dispatcher.py           # Route to plugin handlers
│       │   │   ├── worker.py               # Execute handler with timeout
│       │   │   ├── cancellation.py         # Cancellation token support
│       │   │   └── result_cache.py         # Input hash → cached output
│       │   ├── plugins/
│       │   │   ├── registry.py             # Discover plugin Python packages
│       │   │   ├── loader.py               # Import plugin handlers
│       │   │   └── validator.py            # Validate handler signatures
│       │   └── utils/
│       │       ├── correlation_id.py       # UUID generation
│       │       ├── error_handler.py        # Structured error formatting
│       │       └── timer.py                # Execution timing
│       ├── tests/
│       │   ├── test_message_parser.py
│       │   ├── test_dispatcher.py
│       │   └── test_worker.py
│       ├── pyproject.toml
│       └── requirements.txt
│
├── design/                                 # UI mockups (HTML only, no functionality)
│   ├── pages/
│   │   ├── main-editor.html                # Full editor layout
│   │   ├── welcome-screen.html             # Project start screen
│   │   └── settings.html                   # Settings modal
│   ├── components/
│   │   ├── node-palette.html               # Side palette
│   │   ├── properties-panel.html           # Property editor
│   │   ├── results-panel.html              # Results & charts
│   │   ├── toolbar.html                    # Top toolbar
│   │   ├── status-bar.html                 # Bottom status
│   │   └── command-palette.html            # Ctrl+K palette
│   ├── nodes/
│   │   ├── node-default.html               # Default node look
│   │   ├── node-source.html                # Source node (green)
│   │   ├── node-solver.html                # Solver node (blue)
│   │   ├── node-output.html                # Output node (purple)
│   │   └── node-states.html                # Idle, running, done, error
│   └── themes/
│       ├── dark-theme.html                 # Dark theme showcase
│       └── light-theme.html                # Light theme showcase
│
├── docs/
│   ├── architecture/
│   │   ├── overview.md                     # High-level architecture
│   │   ├── execution-model.md              # DAG execution semantics
│   │   ├── ipc-protocol.md                 # Message format spec
│   │   └── security.md                     # Electron hardening details
│   ├── plugins/
│   │   ├── plugin-guide.md                 # How to create a plugin
│   │   ├── node-api.md                     # Node definition reference
│   │   └── python-handler-api.md           # Python handler reference
│   └── research/
│       └── multi-layer-harvester.md        # Our energy harvesting concept
│
├── .github/
│   └── workflows/
│       ├── ci.yml                          # Lint + type-check + test
│       ├── build.yml                       # Cross-platform Electron build
│       ├── release.yml                     # Staged rollout
│       └── python-test.yml                 # Python test suite
│
├── package.json                            # Root workspace config
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
├── .gitignore
├── .env.example
├── LICENSE
├── CLAUDE.md
└── README.md
```

---

## Core Concepts

### Node Definition (Plugin API)

Every node in the system follows this interface:

```typescript
interface NodeDefinition {
  id: string                    // Unique ID: "domain.node-name" (e.g., "optics.tmm-solver")
  name: string                  // Display name (translation key)
  description: string           // Tooltip (translation key)
  category: string              // For palette grouping
  icon: string                  // Icon identifier

  inputs: PortDefinition[]      // Input ports
  outputs: PortDefinition[]     // Output ports
  parameters: ParamDefinition[] // User-configurable parameters

  python_handler: string        // Python handler path: "optics.handlers.tmm_solver"
}

interface PortDefinition {
  name: string                  // Port identifier
  type: string                  // Type for validation: "Spectrum", "Layer", "number", etc.
  description: string           // Translation key
  required: boolean
  default?: unknown
}
```

### Plugin Manifest

```json
{
  "id": "spectra-plugin-optics",
  "name": "Optics & Photonics",
  "version": "1.0.0",
  "spectra_engine": ">=1.0.0",
  "description": "Optical simulation nodes: TMM, Mie scattering, solar cells",
  "author": "Spectra Team",
  "nodes": [
    "nodes/light-source",
    "nodes/material",
    "nodes/layer",
    "nodes/layer-stack",
    "nodes/tmm-solver",
    "nodes/mie-solver",
    "nodes/spectrum-plot",
    "nodes/efficiency"
  ],
  "python": {
    "package": "python/",
    "requirements": "python/requirements.txt"
  },
  "permissions": ["filesystem.read"]
}
```

### IPC Protocol (Electron <-> Python)

NDJSON over stdio. Every message has:

```json
{
  "id": "uuid-correlation-id",
  "type": "execute_node | cancel | ping | result | progress | error",
  "payload": { ... },
  "timestamp": "ISO-8601"
}
```

Message types:
- `execute_node` — run a specific node handler with inputs
- `cancel` — cancel a running job by correlation ID
- `ping` / `pong` — liveness check
- `progress` — streaming progress updates (percentage, partial results)
- `result` — final node output
- `error` — structured error with code, message, traceback

---

## Command System (Undo/Redo)

All graph mutations go through the command bus:

```typescript
interface Command {
  id: string
  name: string               // For display in Edit menu
  execute(): void
  undo(): void
  merge?(other: Command): Command | null  // Coalesce (e.g., slider drags)
}
```

Powers: undo/redo, keyboard shortcuts, command palette, menu items, toolbar actions. One system, one source of truth.

---

## i18n Strategy

**1:1 folder structure** mirroring UI components:

```
locales/
  en/
    features/
      canvas.json          ← translations for features/canvas/
      node-palette.json    ← translations for features/node-palette/
      properties.json      ← translations for features/properties/
    common.json            ← shared keys (OK, Cancel, Save, Error...)
  cs/
    features/
      canvas.json
      ...
```

Rules:
- Every user-facing string uses a translation key, NEVER hardcoded text
- Keys are namespaced by feature: `canvas.zoom_in`, `palette.search_placeholder`
- Translations lazy-loaded per feature (not one giant bundle)
- Plugins provide their own `locales/` folder with the same structure
- Adding a language = copying the `en/` folder and translating

---

## Execution Model

1. User builds a graph in the editor (React Flow)
2. Graph Engine validates the graph (type checking, completeness, cycle detection)
3. Execution Planner creates a DAG execution plan (topological sort)
4. IPC Bridge sends node execution requests to Python Worker sequentially (respecting dependencies)
5. Python Worker dispatches to the appropriate plugin handler
6. Results stream back via progress events
7. UI updates charts/visualizations in real time

### Job Lifecycle

```
QUEUED → RUNNING → COMPLETED
                  → FAILED (with structured error)
                  → CANCELLED (user-initiated)
```

Every job gets: correlation ID, start/end timestamps, input hash (for caching), full execution log.

---

## Persistence & Recovery

- **Project files**: `.spectra` extension, versioned JSON schema
- **Schema migrations**: automatic on load (v1→v2→v3...)
- **Autosave**: journal/WAL pattern, crash-safe
- **Recovery**: "Recover unsaved project?" dialog after crash
- **Missing plugins**: graceful degradation (placeholder nodes, not crash)
- **Run artifacts**: stored separately from project files (avoid bloat)

---

## Security (Electron Hardening)

- `contextIsolation: true` — always
- `nodeIntegration: false` — always
- `sandbox: true` — renderer processes
- Strict preload bridge — allowlisted IPC channels only
- Code signing + notarization for distribution
- Signed auto-update artifacts
- Plugin permission model (filesystem, network, GPU access)

---

## Logging, Recording & Observability

Tohle je simulační platforma — **logujeme VŠECHNO**. Každý run musí být plně reprodukovatelný, každý výsledek musí být zpětně dohledatelný, každá akce zaznamenatelná.

### Simulation Run Recording (nejdůležitější)

Každý simulation run generuje kompletní **Run Record** — neměnný záznam obsahující:

```
RunRecord {
  id: UUID
  timestamp_start: ISO-8601
  timestamp_end: ISO-8601
  duration_ms: number

  // VSTUP — co přesně se počítalo
  graph_snapshot: GraphVersion       // Kompletní snapshot grafu v momentě spuštění
  parameters: {                      // Každý parametr každého nodu
    [nodeId]: {
      [paramName]: value
    }
  }

  // EXECUTION — jak to proběhlo
  execution_plan: NodeId[]           // Pořadí vykonávání
  node_runs: [                       // Detail KAŽDÉHO nodu
    {
      node_id: string
      node_type: string
      status: "completed" | "failed" | "skipped" | "cached"
      started_at: ISO-8601
      finished_at: ISO-8601
      duration_ms: number
      memory_peak_mb: number
      inputs: { [port]: value }      // Co přišlo na vstup
      outputs: { [port]: value }     // Co vyšlo na výstup
      cached: boolean                // Byl výsledek z cache?
      cache_key: string              // Input hash
      warnings: string[]
      error?: StructuredError
      python_stdout?: string         // Raw Python output
      python_stderr?: string         // Raw Python errors
    }
  ]

  // VÝSTUP — výsledky
  results: {
    [outputNodeId]: any              // Finální výsledky (spektra, účinnosti, grafy)
  }

  // PROSTŘEDÍ — na čem to běželo
  environment: {
    os: string
    cpu: string
    ram_total_gb: number
    gpu?: string
    python_version: string
    node_version: string
    spectra_version: string
    plugin_versions: { [id]: string }
    library_versions: {              // Verze simulačních knihoven
      tmm: string
      PyMieSim: string
      solcore: string
      numpy: string
      scipy: string
    }
  }

  // META
  tags: string[]                     // User-defined labels
  notes: string                      // User notes
  parent_run_id?: string             // If this was a re-run or parameter sweep child
}
```

**Pravidla:**
- Run Record se NIKDY nemodifikuje po dokončení — je immutable
- Ukládá se jako JSON do `~/.spectra/runs/{run-id}.json`
- Velké datové výstupy (numpy arrays, spektra) se ukládají jako separate files v `~/.spectra/runs/{run-id}/data/`
- Run Records se dají exportovat jako ZIP bundle (data + metadata + graph)
- Run Records se dají importovat — kdokoliv může reprodukovat tvůj experiment

### Run History & Comparison

- **Timeline** všech běhů — filtruj, hledej, taguj
- **Diff dvou runů** — ukaž co se změnilo v parametrech a jak to ovlivnilo výsledky
- **Overlay výsledků** — překryj spektra z různých runů do jednoho grafu
- **Parameter sweep log** — sweep generuje child runy, parent drží přehled
- **Favorites** — označ důležité runy aby se neztratily
- **Export** — CSV, JSON, ZIP bundle, clipboard

### Application Logging

Strukturované JSON logy pro všechno co se děje v aplikaci:

```
{
  "timestamp": "ISO-8601",
  "level": "debug | info | warn | error | fatal",
  "correlation_id": "uuid",          // Trace across renderer → main → Python
  "source": "renderer | main | python | plugin",
  "category": "ipc | graph | execution | plugin | ui | file | system",
  "event": "node.added | simulation.started | python.crashed | ...",
  "data": { ... },                    // Event-specific payload
  "duration_ms": number               // For timed operations
}
```

**Co logujeme:**
- **IPC**: každá zpráva mezi Electron a Python (direction, type, size, latency)
- **Graph changes**: každá editace grafu (add/remove/move node, add/remove edge, parameter change)
- **Execution**: start/stop/progress/complete/fail pro každý node a celý run
- **Plugin lifecycle**: load, init, error, unload
- **Python process**: spawn, ready, crash, restart, health check results
- **File operations**: open, save, autosave, export, import
- **User actions**: click, shortcut, command palette, menu action
- **Errors**: full stack trace, context, correlation ID
- **Performance**: frame rate, render time, IPC roundtrip, memory snapshots

**Log levels:**
- `debug` — development only, verbose (IPC messages, state changes)
- `info` — normal operations (run started, file saved, plugin loaded)
- `warn` — something unexpected but recoverable (slow node, high memory)
- `error` — something failed (node error, Python crash, file corruption)
- `fatal` — app cannot continue (unrecoverable state)

**Log destinations:**
- Console (dev only)
- Rolling log files (`~/.spectra/logs/spectra-{date}.log`)
- Max 50MB per file, rotate after 7 days
- Crash logs stored separately (`~/.spectra/logs/crashes/`)

### Performance Profiling

- **Per-node execution time** — which node is the bottleneck?
- **Memory watermark** — peak memory per node and per run
- **IPC latency** — roundtrip time for each message
- **Cache hit rate** — how often are results reused?
- **Graph complexity** — node count, edge count, max depth
- **Python process health** — CPU usage, memory, response time
- **UI performance** — frame rate, render time, interaction latency

### Diagnostics Bundle

One-click "Export diagnostics" pro support/debugging:
- Last N log files
- Last run record (sanitized)
- System info (OS, CPU, RAM, GPU, Python version)
- Plugin list with versions
- App config (sanitized — no paths, no secrets)
- Screenshot of current state (opt-in)

### Telemetry (opt-in, privacy-first)

- Feature usage (which nodes, which plugins, how often)
- Performance baselines (typical run times, memory usage)
- Error rates and types
- ALL telemetry is opt-in with clear explanation
- Data sanitized — no PII, no file paths, no project data
- Can be fully disabled

---

## Phase 1 Goal: Multi-Layer Energy Harvesting System

Our first use case is designing and simulating a **revolutionary multi-layer nanophotonic solar energy harvesting device**. The concept combines multiple physical principles — each as a separate layer — to capture energy from the full electromagnetic spectrum (UV through thermal IR), potentially operating 24/7 including nighttime.

### The 5-Layer Concept

```
┌─────────────────────────────────────────────────────┐
│  LAYER 1: Metamaterial Broadband Absorber           │
│  Engineered nanostructure that captures 99.9% of    │
│  all wavelengths: UV, visible, IR, thermal.         │
│  → Python: MEEP, tmm, custom effective medium       │
├─────────────────────────────────────────────────────┤
│  LAYER 2: Plasmonic Nanoparticle Concentrators      │
│  Au/Ag nanospheres, nanorods, core-shell particles  │
│  that concentrate EM energy into sub-wavelength      │
│  hot spots via surface plasmon resonance.            │
│  → Python: PyMieSim, pyGDM                          │
├─────────────────────────────────────────────────────┤
│  LAYER 3: Quantum Dots with Multi-Exciton Gen.      │
│  QDs (CdSe, PbS, InAs) tuned so one high-energy    │
│  photon generates 2-3 electron-hole pairs instead   │
│  of losing excess energy as heat. Breaks the        │
│  Shockley-Queisser single-junction limit.           │
│  → Python: Solcore (QD modeling, MEG)               │
├─────────────────────────────────────────────────────┤
│  LAYER 4: Quantum Coherent Transport Network        │
│  Bio-inspired energy routing (based on FMO complex  │
│  in green sulfur bacteria photosynthesis). Energy    │
│  finds the most efficient path via quantum           │
│  coherence — near-lossless transfer.                │
│  → Python: QuTiP (quantum dynamics), custom model   │
├─────────────────────────────────────────────────────┤
│  LAYER 5: Thermoelectric Capture                    │
│  Anything that falls through as heat gets captured   │
│  by thermoelectric generators. Nothing is wasted.   │
│  → Python: custom Seebeck/ZT model, CoolProp        │
└─────────────────────────────────────────────────────┘
```

### Additional Concepts to Simulate

- **Photon upconversion**: Two weak IR photons combine into one strong visible photon (captures nighttime thermal IR)
- **Slow light metamaterials**: Dramatically slow light in a medium to increase interaction time with conversion layers
- **Night-time operation**: Device captures thermal IR radiation (~30 THz) emitted by surrounding environment — lower frequency means more feasible rectification
- **Anti-solar panel mode**: Generate electricity from radiative cooling differential at night (Stanford research)
- **Parameter optimization**: Sweep layer thicknesses, QD sizes, nanoparticle geometries to find optimal design
- **Comparison baseline**: Always compare against standard silicon solar cell (~22% efficiency) to quantify improvement

### What We Want to Answer

1. What is the **theoretical maximum absorption** across the full spectrum (250nm - 25μm)?
2. How much more energy does our 5-layer design capture vs. bare silicon?
3. What is the **theoretical conversion efficiency** of each layer?
4. What is the **combined system efficiency**?
5. Which layer parameters have the biggest impact? (sensitivity analysis)
6. Is night-time thermal IR capture physically meaningful in terms of power output?

---

## Available Simulation Domains (Plugin Roadmap)

Each domain has existing free Python libraries:

### Phase 1 (MVP) — Optics & Energy Harvesting
| Domain | Libraries | Description |
|---|---|---|
| **Optics & Photonics** | tmm, PyMieSim, Solcore, pyGDM | Thin films, nanoparticles, solar cells, scattering |

### Phase 2
| Domain | Libraries | Description |
|---|---|---|
| **Electromagnetics** | MEEP, openEMS, scikit-rf, PyFEMM | FDTD, antenna design, RF circuits, magnetics |
| **Thermal** | FEniCS, SfePy, CoolProp, Cantera | Heat transfer, FEA, thermodynamic properties |
| **Structural Mechanics** | FEniCS, SfePy, SolidsPy, PyMAPDL | Stress, strain, deformation, FEA |

### Phase 3
| Domain | Libraries | Description |
|---|---|---|
| **Fluid Dynamics (CFD)** | OpenFOAM (PyFoam), Firedrake, Devito | Flow simulation, turbulence, multiphase |
| **Quantum Mechanics** | QuTiP, PySCF, Qiskit, Pennylane | Quantum systems, chemistry, computing |
| **Acoustics** | pyroomacoustics, Acoular, BEM++ | Room acoustics, sound propagation, beamforming |
| **Electronics & Circuits** | PySpice, lcapy, scikit-rf, Ahkab | Circuit simulation, SPICE, RF analysis |

### Phase 4+
| Domain | Libraries | Description |
|---|---|---|
| **Chemistry** | RDKit, ASE, Cantera, OpenMM | Molecular modeling, reactions, dynamics |
| **Signal Processing** | SciPy.signal, PyWavelets, librosa | Filters, FFT, spectral analysis |
| **Control Systems** | python-control, harold, GEKKO | PID, state space, model predictive control |
| **Materials Science** | pymatgen, ASE, AFLOW, matminer | Crystal structures, phase diagrams, ML properties |
| **Geophysics** | ObsPy, SimPEG, Fatiando, PyGMT | Seismic, gravity, magnetic surveys |
| **Nuclear** | OpenMC, PyNE, Serpent tools | Neutron transport, reactor physics |
| **Plasma Physics** | PlasmaPy, BOUT++, Dedalus | Plasma dynamics, fusion research |
| **Biology / Bioinformatics** | Biopython, COPASI, PySB | Systems biology, kinetic modeling, gene networks |
| **Orbital Mechanics** | poliastro, Astropy, SpiceyPy | Satellite orbits, mission planning |
| **Climate & Weather** | Climt, xarray, MetPy | Atmospheric modeling, weather data |

---

## Development Setup

### Prerequisites

- Node.js >= 20
- pnpm >= 9
- Python >= 3.11
- uv (Python package manager)

### Installation

```bash
# Clone
git clone https://github.com/your-username/spectra.git
cd spectra

# Install JS dependencies
pnpm install

# Install Python dependencies
cd python/sim-engine
uv sync
cd ../..

# Install first plugin Python deps
cd plugins/optics/python
uv pip install -r requirements.txt
cd ../../..

# Run development
pnpm dev
```

---

## Contributing

See [docs/plugin-guide.md](docs/plugin-guide.md) for how to create new simulation plugins.

---

## License

Proprietary. All rights reserved.
