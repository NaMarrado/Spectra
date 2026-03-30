# Simulation Engine Testing Methodology

Testing framework for verifying Spectra simulation handlers, pipelines, and viewers. Domain-agnostic — applies to chemistry, optics, quantum, and all future domains.

## API-First Testing

All testing goes through the Express API at `localhost:3777`:

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/status` | GET | Check Python process is connected |
| `/api/python/exec` | POST | Test individual handlers with `{ handler, params, inputs }` |
| `/api/run` | POST | Test full pipeline graphs with `{ graph: { nodes, edges } }` |
| `/api/results` | GET | Inspect last simulation results |
| `/api/results/:type` | GET | Inspect specific result type |
| `/api/logs` | GET | Inspect handler execution logs |
| `/api/node/:id/logs` | GET | Per-node logs + inputs + outputs |

## Test Phases

### Phase 1: Individual Handler Tests

Test each handler via `POST /api/python/exec` with known inputs. Cover **ALL code paths** in each handler.

Example call:
```bash
curl -s http://localhost:3777/api/python/exec \
  -H "Content-Type: application/json" \
  -d '{"handler": "molecule", "params": {"compound": {"name": "water", "formula": "H2O", "cas": "7732-18-5", "mw": 18.015}}, "inputs": {}}'
```

For each handler, test:
- **Happy path** — typical inputs, verify output structure and values
- **Alternative code paths** — e.g., CAS lookup vs PubChem vs element fallback
- **Edge cases** — missing data, no results, empty inputs
- **Error cases** — invalid inputs should error (NO FALLBACKS rule)

### Phase 2: Pipeline Tests

Build complete graphs via `POST /api/run`.

#### Method A: Graph format (typeId-based)

Send `{ graph: { nodes, edges } }`. The `buildStepsFromGraph()` function in `server.js` derives handler names from `typeId` by taking the last segment after `.` and replacing `-` with `_`:

```
typeId: "chemistry.molecule"      → handler: "molecule"
typeId: "chemistry.species-list"  → handler: "species_list"
typeId: "chemistry.kinetics-solver" → handler: "kinetics_solver"
```

**Important:** The output node has `typeId: "__output__"` which derives to `"__output__"` — NOT the registered handler name `"output_collector"`. Add `"handler": "output_collector"` explicitly on the output node to work around this.

Example:
```bash
curl -s http://localhost:3777/api/run -H "Content-Type: application/json" -d '{
  "graph": {
    "nodes": [
      {"id": "n1", "typeId": "chemistry.molecule", "x": 0, "y": 0, "params": {"compound": {...}}},
      {"id": "n2", "typeId": "__output__, "x": 200, "y": 0, "params": {}, "handler": "output_collector"}
    ],
    "edges": [
      {"source": "n1", "sourcePort": "molecule", "target": "n2", "targetPort": "in_1"}
    ]
  }
}'
```

#### Method B: Steps format (explicit handlers)

Send `{ steps: [...] }` with explicit handler names and inputMappings. This bypasses `buildStepsFromGraph()` and is more reliable for complex branching graphs.

```bash
curl -s http://localhost:3777/api/run -H "Content-Type: application/json" -d '{
  "steps": [
    {"nodeId": "mol1", "handler": "molecule", "params": {...}, "inputMappings": []},
    {"nodeId": "mol2", "handler": "molecule", "params": {...}, "inputMappings": []},
    {"nodeId": "sp1",  "handler": "species_list", "params": {...}, "inputMappings": [
      {"portName": "in_1", "sourceNodeId": "mol1", "sourcePortName": "molecule"},
      {"portName": "in_2", "sourceNodeId": "mol2", "sourcePortName": "molecule"}
    ]},
    {"nodeId": "out", "handler": "output_collector", "params": {}, "inputMappings": [
      {"portName": "in_1", "sourceNodeId": "sp1", "sourcePortName": "species_list"}
    ]}
  ]
}'
```

Use Method B for:
- Branching graphs (one node → multiple consumers)
- Any graph where `typeId` doesn't cleanly map to handler name
- Maximum control over input routing

#### Pipeline variations to test:
- **Linear pipeline** — A → B → C → Output
- **Branching pipeline** — one node feeds multiple consumers (e.g., Reaction → Kinetics AND Thermodynamics via output_collector with multiple inputMappings)
- **Element as reactant** — element_lookup node feeds into species_list
- **Critical property chain** — Molecule → Estimator → Output
- **All valid node combinations** for the domain
- **Output collector detection** — verify it correctly detects and routes each data type

### Phase 3: Numerical Cross-Checks

Verify results against authoritative sources. This is the most critical phase.

**Chemistry reference sources:**
- NIST WebBook — thermodynamic properties (Hf, S, Tc, etc.)
- PubChem — molecular properties, MW, SMILES
- `scipy.constants.R` = 8.314462618 J/(mol·K) — gas constant
- `chemicals` library — all physical/chemical properties

**Physics invariants to verify:**
- Initial condition invariants (ODE: y(t0) = y0 exactly)
- Mass conservation (A+C = A0 for all t)
- Symmetry invariants (A=B when A0=B0)
- Equilibrium conditions (dC/dt → 0 at long time)
- Formula verification (ΔG = ΔH - TΔS, Keq = exp(-ΔG/RT))
- Direction checks (higher T → faster reaction via Arrhenius)

**Tolerance guidelines:**
| Type | Tolerance | Reason |
|------|-----------|--------|
| Pure arithmetic | 1e-6 | Float precision |
| Library-derived with known precision | Library-dependent | e.g., 0.01 g/mol for MW |
| ODE solutions | 1e-4 | Consistent with rtol=1e-3 default |
| Qualitative (sign, direction, existence) | Exact or large | Binary check |

### Phase 4: Output Collector Detection

Verify `plugins/optics/python/handlers/output_collector.py` correctly identifies all data types.

Each domain's detectors must:
- Match the correct data structure (list with specific keys, dict with specific keys)
- Not false-positive on other data types
- Handle wrapped outputs (e.g., `{ concentration_data: [...] }` → detects inner list)

### Phase 5: Viewer Rendering (Playwright)

Use Playwright + Brave browser to verify the UI:

1. **Load graph** via `POST /api/graph` or `POST /api/run`
2. **Check viewer tabs** — correct tabs appear for detected data types
3. **Check viewer content** — data renders correctly (charts, cards, tables, 3D)
4. **Check theme** — dark/light switching, CSS vars applied
5. **Check i18n** — EN/CS label switching
6. **Check interactivity** — zoom/pan on charts, style toggles, selection

### Phase 6: Bug Fixes

Fix issues discovered during testing immediately. No "we'll fix this later".

## Domain-Specific Test Matrix Template

For each new domain, create a test matrix:

### Handler Tests
| # | Handler | Input variation | What to verify | Reference source |
|---|---------|----------------|----------------|------------------|
| 1 | handler_a | typical inputs | Output structure + values | Source |
| 2 | handler_a | alternative path | Different code path | Source |
| ... | ... | ... | ... | ... |

### Pipeline Tests
| # | Pipeline | Nodes | Expected result keys |
|---|----------|-------|---------------------|
| 1 | Linear | A → B → C → Output | `{ data_type: ... }` |
| ... | ... | ... | ... |

### Numerical Cross-Checks
| # | Property | Expected value | Reference | Tolerance |
|---|----------|---------------|-----------|-----------|
| 1 | Some value | 123.45 | Source | 0.01 |
| ... | ... | ... | ... | ... |

### Viewer Tests
| # | Viewer | What to check |
|---|--------|---------------|
| 1 | viewer_a | Renders correctly, correct data |
| ... | ... | ... |

## Key Principle

This is a simulation engine. Accuracy is 100%. 99.999999% is not acceptable. If a handler produces wrong numbers, it's a bug. No fallbacks, no approximations.
