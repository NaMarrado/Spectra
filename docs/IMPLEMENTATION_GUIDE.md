# Implementation Guide

How to add a new library/domain to Spectra. Follow these steps IN ORDER.

---

## Step 1: List all public functions

```bash
wsl -d Ubuntu-24.04 -u root -- python3 -c "
import library_name, inspect
for name in sorted(dir(library_name)):
    if name.startswith('_'): continue
    obj = getattr(library_name, name)
    if callable(obj):
        sig = str(inspect.signature(obj))
        print(f'{name}{sig}')
"
```

## Step 2: Categorize IMPLEMENT vs SKIP

**IMPLEMENT** — any function that performs a computation, creates data, or transforms data.

**SKIP** — document reason in `docs/COVERAGE.md`. Valid reasons:
- **LEGACY** — old API replaced by modern function (list replacement)
- **CLASS** — data class, exception, config object (not a computation)
- **INTERNAL** — user never calls directly
- **OPTION** — covered as param option in existing handler
- **DUPLICATE** — same computation in another library we use
- **PLOT** — we render in frontend, don't need library's matplotlib wrappers

Invalid reasons: "niche", "not needed yet", "too complex", "edge case"

## Step 3: Check conflicts

1. Does another library already do this? Keep both only if different data types.
2. Handler name conflict? Use domain prefix.
3. New port type needed? Add to `data-types.ts`.

## Step 4: Verify signatures

```bash
wsl -d Ubuntu-24.04 -u root -- python3 -c "
from library import function
import inspect
print(inspect.signature(function))
help(function)
"
```

Library is source of truth (CLAUDE.md #9). Never guess parameter names.

## Step 5: Implement

For each function:

1. **Python handler** — `plugins/{domain}/python/handlers/{name}.py`
   - One handler per function (CLAUDE.md #5)
   - Direct library call, zero custom code (CLAUDE.md #10)
   - No fallbacks (CLAUDE.md #7)
   - Signature: `def handle_xxx(params, inputs, request_id)`

2. **Register** — `plugins/{domain}/python/handlers/__init__.py`
   - `register_lazy_handler('name', 'handlers.module', 'handle_func', domain='xxx')`

3. **TS node definition** — `packages/node-registry/src/{domain}-*.ts`
   - Strict port types (CLAUDE.md #6)
   - Tags = scientific domains, not categories (CLAUDE.md #14)
   - No min/max hard caps on params
   - All library params exposed — complete coverage

4. **i18n** — `packages/i18n/locales/{en,cs}/features/nodes/{domain}.json`
   - `"node.{domain}.{id}.desc"` — scientific description, no library names

5. **Export** — `packages/node-registry/src/index.ts` + `apps/ui/src/main.tsx`

## Step 6: Viewers

Every output port type needs a viewer. Check `apps/ui/src/features/viewers/`.

### Existing viewers

| Viewer          | Port type                   | Domain          |
|-----------------|-----------------------------|-----------------|
| Summary         | universal key-value         | all             |
| Spectrum        | spectrum                    | optics          |
| Image           | image (PNG base64)          | optics, quantum |
| Electrical      | electrical                  | optics          |
| Profitability   | profitability               | utility         |
| Data (raw)      | universal                   | all             |
| Dynamics        | populations array           | quantum         |
| Quantum State   | quantum-object (matrix)     | quantum         |
| Wigner          | wigner-data (2D contour)    | quantum         |
| Q Function      | q-function-data (2D)        | quantum         |
| Correlation     | correlation-data (line)     | quantum         |
| Power Spectrum  | spectrum-result (line)      | quantum, optics |
| Matrix          | matrix-data (table/heatmap) | numpy, scipy    |
| FFT             | fft-result (mag + phase)    | numpy, scipy    |
| Histogram       | histogram-data (bar)        | numpy, scipy    |
| Floquet         | floquet-data (levels)       | quantum         |
| Fit             | fit-result (scatter + line) | numpy, scipy    |

### Viewers needed for new domains

| Domain      | Viewer needed          | What it shows                       |
|-------------|------------------------|-------------------------------------|
| Chemistry   | Concentration plot     | Species concentration vs time       |
| Chemistry   | Thermodynamic summary  | dH, dS, dG, K table                |
| Chemistry   | Phase diagram          | CALPHAD phase boundaries            |
| Materials   | Crystal viewer         | 3D crystal structure                |
| Materials   | Band diagram           | Electronic band structure           |
| Materials   | Phase diagram          | Stability regions                   |
| Electrical  | Circuit schematic      | ngspice circuit topology            |
| Electrical  | Bode plot              | Magnitude + phase vs frequency      |
| FEA         | Field map (3D)         | Stress/temp/displacement on mesh    |
| CFD         | Flow field (3D)        | Velocity/pressure streamlines       |
| Acoustics   | Pressure field         | Sound pressure level map            |
| Ballistics  | Trajectory plot        | 3D flight path                      |
| Orbital     | Orbit viewer           | 3D orbital trajectory               |
| Biology     | Network graph          | Metabolic/neural network            |

### Viewer architecture

- Location: `apps/ui/src/features/viewers/{name}-viewer/components/`
- Registration: `apps/ui/src/features/viewers/types/viewer-types.ts`
- Detection: `detectKey` matching result keys
- Tags: viewers have `tags?: string[]` — only show when relevant domain nodes are in graph
- i18n: `packages/i18n/locales/{en,cs}/features/viewers/viewers.json`

## Step 7: Audit + test

1. Runtime test every handler in WSL
2. Known-answer verification where possible
3. Vite build passes
4. Viewer displays results correctly
5. Update `docs/COVERAGE.md` with implement/skip counts

## Step 8: Update docs

1. `docs/LIBRARIES.md` — mark as installed, update usage
2. `docs/COVERAGE.md` — add skipped functions with reasons

---

## Checklist template

```
Library: _______________
Version: _______________
Domain:  _______________

[ ] Listed all public functions (count: ___)
[ ] Categorized IMPLEMENT (___) vs SKIP (___)
[ ] Checked conflicts
[ ] Verified signatures
[ ] Implemented all handlers
    [ ] Python handlers
    [ ] __init__.py registrations
    [ ] TS node definitions
    [ ] i18n EN + CS
    [ ] index.ts + main.tsx
[ ] Viewers for all output types
[ ] Audited + tested
[ ] Docs updated
```
