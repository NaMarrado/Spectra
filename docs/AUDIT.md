# Spectra Full Audit

## Why this audit exists

Spectra is a **simulation engine**. Not a toy, not a prototype — a real simulation engine where results must be **physically correct**. Users will make real-world decisions based on what our nodes compute. A wrong Bessel function value, a silently swallowed error, a hand-typed constant instead of a library call — any of these can produce results that look plausible but are wrong. That's worse than crashing.

Every computation in Spectra MUST come from a real, peer-reviewed, battle-tested library (scipy, numpy, QuTiP, Solcore, RDKit). We don't approximate. We don't write our own formulas. We don't fall back to "good enough" when a library call fails. The library authors are domain experts — physicists, mathematicians, chemists — who have spent years getting the edge cases right. Our job is to call their code correctly, pass the right parameters, and return the results faithfully.

**If a node produces a wrong result, it's a bug. If a node silently falls back to an approximation, it's a critical bug. If a node uses hand-typed constants instead of a library, it's a critical bug.**

This audit checks every single handler and node definition in the engine — ~1150 files — against these principles. We do it now, while the codebase is manageable, not later when there are 20,000 files.

---

## How to audit

### 1. Code review (Read)

Read each file with the Read tool. NO scripts, NO grep pipelines, NO automated checks.
Read Python handler + matching TS definition side by side, check every rule below.
Fix bugs immediately when found — don't collect them for later.

Work in batches of ~20 handlers per round. After each batch, update progress below.

### 2. Runtime tests (Run)

Every Python handler MUST be tested by actually running it. Code review catches structural bugs (wrong imports, missing keys), but only running the function proves it produces correct results.

**This is done manually.** Read the handler, understand what it does, write a test by hand. No auto-generated test scripts, no "run all handlers in a loop". Each test is crafted for the specific handler with inputs that make scientific sense.

For each handler, write a test that:
1. **Calls the handler** with realistic inputs/params matching what the TS definition sends
2. **Checks the result** — the function must return without error and produce a result that makes physical/mathematical sense
3. **Validates output format** — result must be JSON-serializable (no raw numpy arrays, no Python objects), correct keys, correct structure

### 3. Known-answer verification

Where possible, verify handler results against **known correct values** from:
- **Library documentation** — scipy/numpy/qutip docs often show expected outputs for example inputs
- **Wolfram Alpha** — for special functions, integrals, transforms (e.g. `gamma(5) = 24`, `erf(1) ≈ 0.8427`)
- **Textbooks / reference tables** — Bessel zeros, physical constants, standard test cases
- **The library itself** — call the scipy/numpy function directly in the test and compare against our handler's output. If they differ, our handler is wrong.

Example: testing a Bessel function handler
```python
# Our handler
result = handle_special_jv({'v': 0, 'x': 1}, {}, 'test')
# Known answer: J0(1) = 0.7651976865579666 (scipy docs, Abramowitz & Stegun)
assert abs(result['result']['value'] - 0.7651976865579666) < 1e-10
# Cross-check: call scipy directly
from scipy.special import jv
assert abs(result['result']['value'] - jv(0, 1)) < 1e-15
```

This is the gold standard for a simulation engine. "It runs without crashing" is necessary but not sufficient. **The result must be correct.**

### Execution

Tests run in WSL: `wsl -d Ubuntu-24.04 -u root -- python3 <test_file>`. NEVER run Python on Windows directly.

Test files go in `tests/handlers/<plugin>/` — one test file per batch (e.g. `test_chemistry.py`, `test_numpy_batch1.py`).

A handler passes the audit ONLY when:
- Code review passes (all checklist items green)
- Runtime test passes (handler runs without error)
- Known-answer check passes where applicable (result matches reference value)

---

### 4. Node descriptions (i18n)

Every node MUST have a proper description in both EN and CS. Descriptions go in `packages/i18n/locales/<lang>/features/nodes/<plugin>.json`.

Format: `"node.<plugin>.<node-id>.desc": "Description"`

**How to write a good description:**
- Explain what the node does from a **scientific perspective** — what it computes, what the result means physically
- Say where/why a scientist would use it in practice
- Mention the mathematical notation where it helps (e.g. "Jν(x)")
- Keep it to 1-2 sentences
- Do NOT mention library names, function names, or implementation details — the user doesn't care

**Bad:** "Wrapper around scipy.special.jv" — implementation detail, meaningless to user
**Bad:** "Bessel function from scipy" — too vague, says nothing useful
**Bad:** "Computes Bessel functions. Uses scipy.special.jv()." — the user doesn't care what code we call
**Good:** "Bessel function of the first kind Jν(x) — describes wave propagation in cylindrical geometries, diffraction patterns, and vibrating membranes."
**Good:** "Welch power spectral density estimate — reveals the frequency content of a signal using overlapping windowed segments."

Existing plugins (quantum, optics, numpy, chemistry) already have descriptions — check them during audit, fix if they're bad. Scipy has NO description file yet — create `scipy.json` during audit.

### 5. Additional checks

**Viewers** — for every output port type used by nodes (stats-result, spectrum-result, etc.), verify a viewer exists in the UI that can display it. A node that computes a result nobody can see is useless.

**Duplicate node IDs** — 900+ nodes must all have unique IDs. Two nodes with the same `id` silently overwrite each other in the registry. Verify no duplicates.

**Orphaned handlers** — Python handler file exists but is NOT registered in `__init__.py`. Or: `__init__.py` registers a name but no handler file exists. Both are bugs.

**Orphaned TS definitions** — `python_handler` in a TS NodeTypeDefinition points to a name that doesn't exist in `__init__.py`. Node would appear in palette but crash when run.

**Parameter defaults** — defaults must make scientific sense. A frequency default of 0 Hz is useless. A matrix size default of 0 is wrong. Defaults should be the most common/useful starting point for that parameter.

**No hard caps on inputs** — sliders should have a sensible range for the slider itself (so it's usable), but users MUST be able to type any value they want. No `min`/`max` that prevents the user from entering 9999999 if they want to test something. The slider range guides the UI, it does NOT restrict the value. If the library accepts it, we accept it. Remove all `min`/`max` from param definitions — they restrict what users can enter.

**Complete parameter coverage** — every parameter that the library function accepts should be exposed to the user. Don't hide options. If scipy.signal.butter takes `btype` with 4 options, all 4 must be in the select. If chemistry needs the periodic table, put the full periodic table in there. Don't half-ass it — if we support a function, we support ALL of its parameters.

**CS translations** — every EN description needs a Czech translation. Both files updated in every batch.

**SKIPPED_FUNCTIONS.md** — verify this file exists and is accurate. CLAUDE.md rule #13 says every library function must have a handler OR be documented here as intentionally skipped.

**CUSTOM_CODE_REGISTRY.md** — verify this file exists. CLAUDE.md says any custom code not in this list is a bug.

**Output format consistency** — all handlers returning the same output port type MUST return the same data structure. If two nodes both output `stats-result`, the viewer expects identical keys. Define the contract for each output type and verify every handler follows it. One node returning `{'statistic': x, 'pvalue': y}` and another returning `{'stat': x, 'p': y}` = broken viewer.

**Units in labels** — this is a simulation engine. Wrong units = wrong results. Every parameter label must clearly state the unit where applicable: "Frequency (Hz)", "Angle (rad)", "Thickness (nm)", "Temperature (K)". If the library expects radians and the user enters degrees because the label didn't say, that's our fault.

**Data flow compatibility** — matching port types is not enough. If node A outputs `matrix-data` with key `{'data': [[...]]}` and node B reads `inputs.get('matrix')`, the connection looks valid in the UI but crashes at runtime. Verify that actual data keys match between connected nodes.

**Naming consistency** — similar nodes must be named consistently. Not "Butterworth Filter" in one place and "Butter" in another. Establish naming patterns: all filters end with "Filter", all decompositions end with "Decomposition", all distributions say "Distribution".

**Icon consistency** — groups of related nodes should share icon patterns. All Bessel functions = 'J', all elliptic integrals = 'E', all distributions = their standard symbol. Not random letters.

**Complex number serialization** — JSON doesn't support complex numbers. Many scipy/numpy functions return complex results (FFT, Bessel, eigenvalues, wavefunctions). Every handler that can produce complex output must convert it properly (e.g. separate real/imag arrays, or abs+phase). Raw `complex` objects crash JSON serialization.

**Multiple return values** — many scipy functions return tuples (e.g. `welch` → frequencies + PSD, `ttest` → statistic + pvalue, `qr` → Q + R). Verify the handler captures ALL returned values, not just the first one. Missing outputs = lost data.

**Deprecated API calls** — scipy deprecates functions between versions. Verify we're calling current API, not deprecated wrappers that will break on next library update.

**Handler function signature** — every handler must follow `def handle_xxx(params, inputs, request_id)`. If a handler has a different signature, the engine can't call it.

---

## Python handler checklist

For each `plugins/<plugin>/python/handlers/<name>.py`:

1. **Uses the real library** — calls actual scipy/numpy/qutip/solcore/rdkit function, NOT a manual reimplementation (CLAUDE.md #1, #9, #10)
2. **No fallbacks** — no try/except that swallows errors or provides approximate backup calculations (CLAUDE.md #7)
3. **Correct imports** — imports the actual library module (e.g. `from scipy.signal import butter`, not a custom wrapper)
4. **Correct input extraction** — `inputs.get('key')` keys match what the TS definition sends as input names
5. **Correct param extraction** — `params.get('key', default)` keys match TS param names, defaults are sensible
6. **Correct return format** — returns `{'result': {...}}` with numpy arrays converted via `.tolist()`, not raw numpy objects
7. **One function, one handler** — handler does ONE thing, not multiple operations crammed together (CLAUDE.md #5)
8. **No hardcoded data** — no hand-typed constants, lookup tables, or formulas that a library provides (CLAUDE.md #10)

## TS NodeTypeDefinition checklist

For each node in `packages/node-registry/src/*.ts`:

1. **id format** — `'<plugin>.<kebab-name>'` (e.g. `'scipy.butter-filter'`, `'quantum.bell-state'`)
2. **name** — human-readable, properly capitalized
3. **category** — valid NodeCategory from categories.ts: `sources | materials | structures | solvers | analysis | output | utility | groups | signal-processing | statistics | interpolation | linear-algebra | special-functions | integration | optimization | image-processing | spatial | clustering | transforms`
4. **icon** — single character or max 2-3 chars, NO emojis
5. **inputs** — each: `{ name: string, type: PortDataType, label: string, required: boolean }`
6. **outputs** — each: `{ name: string, type: PortDataType, label: string, required: false }`
7. **params** — each: `{ name: string, label: string, type: ParamType, default: value }` with optional `min/max/step/options`
8. **python_handler** — matches the handler name registered in `__init__.py`
9. **tags** — `string[]` with domains where node is useful. Tags are scientific domains (mathematics, quantum, optics, chemistry), NOT categories. (CLAUDE.md #14)
10. **Port types** — only valid PortDataType values: `spectrum | material | layer | layer-stack | dye | electrical | cost | profitability | image | nanoparticle | transport-network | quantum-state | molecule | reaction | concentration-data | quantum-object | quantum-system | quantum-dynamics | quantum-gate | quantum-circuit | super-operator | q-function-data | floquet-data | correlation-data | spectrum-result | enr-state | wigner-data | bloch-data | matrix-data | fft-result | histogram-data | fit-result | eigenvalue-result | field-map | band-structure | crystal-structure | phase-diagram | xy-data | optimization-result | stats-result | peaks-data | spectrogram-data | number | boolean | string | any`
11. **Param types** — only valid ParamType values: `number | range | select | boolean | text`
12. **No type: 'any'** unless the node is genuinely universal (Output, Scale) (CLAUDE.md #6)

## Cross-check: Python ↔ TS match

1. **python_handler in TS** matches registration name in `__init__.py`
2. **Input names in TS** match `inputs.get('name')` calls in Python handler
3. **Param names in TS** match `params.get('name', default)` calls in Python handler
4. **Output type in TS** makes sense for what Python handler returns

## Categories and tags

See CLAUDE.md "Domains vs Categories" section — that is the source of truth.

---

## Scope

| Plugin      | Python handlers | TS files | Est. batches (@20) |
|-------------|-----------------|----------|---------------------|
| chemistry   | 4               | 1        | 1                   |
| optics      | 18              | 2        | 1                   |
| numpy       | 22              | 1        | 2                   |
| quantum     | 178             | 12       | 9                   |
| scipy       | 920             | 44+1     | 46                  |
| utility     | 0               | 1        | 1                   |
| **Total**   | **1142**        | **62**   | **~60 batches**     |

---

## Progress tracker

### Chemistry (4 handlers)
- [ ] kinetics_solver.py + TS
- [ ] molecule.py + TS
- [ ] reaction.py + TS
- [ ] thermodynamics.py + TS

### Optics (18 handlers)
- [ ] cost_calculator.py + TS
- [ ] cost_item.py + TS
- [ ] custom_costs.py + TS
- [ ] dssc_dye.py + TS
- [ ] dssc_solver.py + TS
- [ ] electrical_output.py + TS
- [ ] layer_stack.py + TS
- [ ] layer_visualizer.py + TS
- [ ] material.py + TS
- [ ] math_node.py + TS
- [ ] output_collector.py + TS
- [ ] profitability.py + TS
- [ ] revenue_stream.py + TS
- [ ] scale_node.py + TS
- [ ] solar_spectrum.py + TS
- [ ] spectrum_plot.py + TS
- [ ] thin_film_layer.py + TS
- [ ] tmm_solver.py + TS

### Numpy (22 handlers)
- [ ] Batch 1 (cholesky → histogram) ~10
- [ ] Batch 2 (ifft → svd) ~12

### Quantum (178 handlers)
- [ ] Batch 1 (avg_gate → bures_dist) ~20
- [ ] Batch 2 (charge → commutator) ~20
- [ ] Batch 3 (composite → cv_covariance) ~20
- [ ] Batch 4 (displace → enr_thermal) ~20
- [ ] Batch 5 (entanglement → floquet_modes_t) ~20
- [ ] Batch 6 (floquet_modes_table → identity) ~20
- [ ] Batch 7 (iterated_fit → mcsolve) ~20
- [ ] Batch 8 (measurement → propagator_ss) ~20
- [ ] Batch 9 (q_function → rand_super) ~20
- [ ] Batch 10 (rand_unitary → spin_jz) ~20
- [ ] Batch 11 (spin_operator → tensor_swap) ~20
- [ ] Batch 12 (thermal_state → zero_operator) ~18

### Scipy (920 handlers)
- [ ] Batch aa (~20)
- [ ] Batch ab (~20)
- [ ] Batch ac (~20)
- [ ] ... through ...
- [ ] Batch br (~10)
Total: 44 batches matching existing TS batch files

---

## Bug log

Track every bug found during audit. Format:
```
[PLUGIN] file.py — ISSUE — FIX
```

### Found bugs
(none yet)

### Fixed bugs
(none yet)
