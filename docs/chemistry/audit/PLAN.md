# Chemistry Audit Plan

Audit = EDIT EXISTING files. No new files except test file and reports.

---

## Files being edited

| File | Who edits | Wave |
|---|---|---|
| `plugins/chemistry/python/handlers/molecule.py` | Agent A1 | 1 |
| `plugins/chemistry/python/handlers/reaction.py` | Agent A2 | 1 |
| `plugins/chemistry/python/handlers/kinetics_solver.py` | Agent A3 | 1 |
| `plugins/chemistry/python/handlers/thermodynamics.py` | Agent A4 | 1 |
| `packages/node-registry/src/chemistry-nodes.ts` | Agent B1 (whole file) | 2 |
| `packages/i18n/locales/en/features/nodes/chemistry.json` | Agent D1 | 4 |
| `packages/i18n/locales/cs/features/nodes/chemistry.json` | Agent D1 | 4 |
| `tests/handlers/chemistry/test_existing.py` | Agent C1 (new file) | 3 |

---

## Important context for ALL agents

### Reference: what a CORRECT handler looks like

Agents should look at these as examples of CORRECT implementations:
- `plugins/quantum/python/handlers/basis_state.py` — clean library call (QuTiP), correct return format
- `plugins/optics/python/handlers/tmm_solver.py` — library call (tmm), correct params, no hardcoded physics

### Known design bugs to fix (agents MUST know these)

1. **molecule.py has FORMATION_ENTHALPIES hardcoded** — a dict with 8 values typed by hand. Violates CLAUDE.md #10. Cantera is NOT installed yet. Fix: REMOVE delta_Hf from output entirely. Better no data than wrong data.

2. **molecule.py formula param is select with 8 options** — must be type 'text'. PubChemPy accepts any formula. Select limits users to 8 molecules.

3. **reaction.py missing products** — only has reactant_1, reactant_2. Thermodynamics needs ΔH = ΣHf(products) - ΣHf(reactants). Fix: ADD product inputs + stoichiometry params.

4. **thermodynamics.py ΔH wrong** — `delta_H = -Hf_reactants` ignores products. Must use products from fixed reaction.py.

5. **All TS params have min/max** — must be removed. No hard caps.

6. **thermodynamics output type is 'cost'** — wrong. Should be 'stats-result'.

### Data flow rule

Read the ACTUAL code — don't trust pre-written contracts:
- Look at what handler RETURNS (dict keys)
- Look at what NEXT handler READS via inputs.get()
- If mismatch → bug
- Chain: molecule → reaction → kinetics_solver / thermodynamics → output

### What to do when library is missing

- REMOVE broken code
- Do NOT replace with different broken code
- Comment: `# TODO: use Cantera for Hf when installed`
- Less data > wrong data

### Core rules (from CLAUDE.md)

1. **Libraries are source of truth** — adapt to library API, never override (CLAUDE.md #1, #9)
2. **Zero custom code when library exists** — exceptions only in CUSTOM_CODE_REGISTRY.md (CLAUDE.md #10)
3. **No fallbacks ever** — library fails → node fails (CLAUDE.md #7)
4. **No lazy implementations** — do it right (CLAUDE.md #8)
5. **Each node does one thing** — maximum granularity (CLAUDE.md #5)
6. **Strict data types** — no 'any' unless universal node (CLAUDE.md #6)
7. **API first** — everything callable by API (CLAUDE.md #11)
8. **I18N on all UI text** — EN + CS, no library names in descriptions (CLAUDE.md #12)
9. **100% library coverage** — every function handled or in SKIPPED (CLAUDE.md #13)
10. **Tags = domains** — chemistry, mathematics, NOT categories like solvers/analysis (CLAUDE.md #14)
11. **Optimize plumbing not physics** — lazy loading, GPU yes; change simulation results no (CLAUDE.md #16)
12. **Prefer optimized variants** — GPU/JAX if IDENTICAL results, only from LIBRARIES.md (CLAUDE.md #17)
13. **Check accuracy/speed tradeoff** — expose select if alternative exists in LIBRARIES.md (CLAUDE.md #18)
14. **Never run Python on Windows** — WSL only (CLAUDE.md #19)

### Per-handler logging (MANDATORY)

15. **Every handler MUST have detailed logging.** Signature: `def handle_xxx(params, inputs, request_id, log=None)`. Log every library call, every result, every skip. See `docs/IMPLEMENTATION_GUIDE.md` Step 6b for full spec.
16. **`if log:` guard** on every log call for backwards compatibility.
17. **Log exact library function names** — `chemicals.MW`, `scipy.integrate.solve_ivp`, not generic "computing".
18. **Log skipped properties as `warn`** — `log.warn(f"chemicals.Hfs('{cas}') — no data")`.
19. **Log computations** — show formula, intermediate values, result. E.g. `log.info(f"ΔH = {Hf_products} - {Hf_reactants} = {delta_H} kJ")`.

### Technical context

20. **CBOR IPC** — numpy arrays serialize natively. `.tolist()` is optional.
16. **CUSTOM_CODE_REGISTRY.md** — READ BEFORE flagging custom code. reaction.py is legitimate connector.
17. **Python is source of truth** — TS adapts to Python, not reverse.
18. **Port types** — only from `packages/graph-engine/src/model/data-types.ts`.
19. **Param types** — only: number, text, select, boolean, range.
20. **No min/max on params** — users type any value.
21. **Complete params** — expose ALL library function parameters.
22. **Units in labels** — "Temperature (K)", "Energy (kJ/mol)".
23. **Naming consistency** — follow patterns from other plugins.
24. **Viewers** — check if output type has viewer, note TODO if not.

---

## Wave 1: Python handler audit (4 sonnet agents, parallel)

### Agent type A — one per handler, SAME prompt, only `{HANDLER_FILE_PATH}` changes

All agents are sonnet model.

**Prompt template:**
```
You are auditing a Python handler for the Spectra simulation engine. You will READ existing files and EDIT them to fix bugs. Do NOT create new files.

READ these files:
1. {HANDLER_FILE_PATH}
2. packages/node-registry/src/chemistry-nodes.ts
3. plugins/chemistry/python/handlers/__init__.py
4. docs/CUSTOM_CODE_REGISTRY.md
5. plugins/quantum/python/handlers/basis_state.py (reference — this is a CORRECT handler)

CHECK every single item below. For EACH item, write your detailed reasoning — explain WHY it passes or fails. Minimum 2-3 sentences per item. Do not skip any item.

CHECKLIST:
1. LIBRARY USAGE — Does the handler call a real external library for every computation? If it does any manual calculation that a library could do (hand-typed constants, formulas, lookup tables), that is a CRITICAL BUG. BUT FIRST check docs/CUSTOM_CODE_REGISTRY.md — if listed there with justification, custom code is allowed. Explain what it computes, what library it uses, whether any computation is custom.

2. NO FALLBACKS — Any try/except catching errors and providing approximate/backup results? CRITICAL BUG if so.

3. IMPORTS — Imports from actual library module? Not custom wrapper? Unused imports?

4. INPUT KEYS — Compare every inputs.get('key') against input port names in TS. List each, state if they match.

5. PARAM KEYS — Compare every params.get('key', default) against param names in TS. List each. Defaults sensible?

6. RETURN FORMAT — What dict key does handler return? Matches TS output port name? Will next node in chain consume it correctly?

7. ONE FUNCTION — Does it do exactly one thing?

8. NO HARDCODED DATA — Any hand-typed data a library provides? Check CUSTOM_CODE_REGISTRY.md first. Name the library that should replace it.

9. NO ROUND — Any round() on outputs? REMOVE if found. Simulation engine preserves full precision.

10. SIGNATURE — Exactly `def handle_xxx(params, inputs, request_id)`?

11. DATA FLOW — Can the NEXT node consume this output? Check keys match what downstream reads via inputs.get(). Chain: molecule → reaction → kinetics_solver / thermodynamics → output.

12. CBOR — numpy arrays serialize natively via CBOR. `.tolist()` is optional (not a bug either way).

13. COMPLETE PARAMS — Does handler expose ALL parameters the library function accepts? Missing params = bug.

14. UNITS — Do TS param labels include units? Note if missing (will be fixed by Type B agent).

15. SCALABILITY — Could this work with arbitrary input sizes? Or hardcoded for specific count?

After your analysis, EDIT the existing handler file to fix ALL bugs found. Rewrite the WHOLE file — do not leave broken code.

AFTER you finish, write a detailed report to docs/chemistry/audit/{REPORT_FILENAME}

Your report MUST contain:

## File audited
What file you audited.

## Checklist results
For EACH of the 15 items:
- PASS or FAIL
- Detailed reasoning (minimum 2-3 sentences)
- If FAIL: what was wrong, what you changed, WHY (reference CLAUDE.md rule number)

## Changes made
For EACH change:
- What it was BEFORE (quote the old code)
- What it is AFTER (quote the new code)
- WHY (detailed argument with CLAUDE.md rule reference)

## Changes NOT made
Things you considered but left as is. WHY.

## Data flow analysis
What this node outputs. What the next node reads. Do keys match?

## Viewer status
Does a viewer exist for this output type? If not: TODO.

## Open questions
Anything unresolved.

RULES:
- NEVER run python3 or pip3 on Windows
- No fallbacks ever
- No round() on outputs
- No min/max (TS agent handles this)
- Check CUSTOM_CODE_REGISTRY.md before flagging custom code
- Every decision argued in detail
```

**Assignments:**
- Agent A1: `{HANDLER_FILE_PATH}` = `plugins/chemistry/python/handlers/molecule.py`, `{REPORT_FILENAME}` = `report-python-molecule.md`
- Agent A2: `{HANDLER_FILE_PATH}` = `plugins/chemistry/python/handlers/reaction.py`, `{REPORT_FILENAME}` = `report-python-reaction.md`
- Agent A3: `{HANDLER_FILE_PATH}` = `plugins/chemistry/python/handlers/kinetics_solver.py`, `{REPORT_FILENAME}` = `report-python-kinetics.md`
- Agent A4: `{HANDLER_FILE_PATH}` = `plugins/chemistry/python/handlers/thermodynamics.py`, `{REPORT_FILENAME}` = `report-python-thermodynamics.md`

---

## Wave 2: TS definition audit (1 sonnet agent, after wave 1)

### Agent B1 — reads ALL fixed Python handlers, rewrites ENTIRE chemistry-nodes.ts

Runs AFTER wave 1 because it needs the fixed Python handlers as source of truth.

**Prompt:**
```
You are auditing TypeScript node definitions for the Spectra simulation engine. You will rewrite the ENTIRE chemistry-nodes.ts file based on the fixed Python handlers.

READ these files:
1. packages/node-registry/src/chemistry-nodes.ts
2. plugins/chemistry/python/handlers/molecule.py (FIXED by previous agent)
3. plugins/chemistry/python/handlers/reaction.py (FIXED)
4. plugins/chemistry/python/handlers/kinetics_solver.py (FIXED)
5. plugins/chemistry/python/handlers/thermodynamics.py (FIXED)
6. plugins/chemistry/python/handlers/__init__.py
7. packages/graph-engine/src/model/data-types.ts (valid port types)
8. docs/CUSTOM_CODE_REGISTRY.md

Python handlers are SOURCE OF TRUTH. TS must reflect what Python does.

For EACH of the 4 nodes, check and argue EVERY item:

1. ID FORMAT — 'chemistry.<kebab-name>'?
2. NAME — Human-readable, capitalized?
3. CATEGORY — Correct? (sources = data provider, solvers = compute, analysis = post-processing, materials = substance)
4. ICON — 1-2 chars, no emojis?
5. INPUTS — Match Python inputs.get() calls? Types exist in data-types.ts?
6. OUTPUTS — Match Python return keys? Type exists in data-types.ts? required: false?
7. PARAMS — Match Python params.get() calls? NO min/max? Valid ParamType? ALL Python params exposed?
8. PYTHON_HANDLER — Matches __init__.py EXACTLY?
9. TAGS — ['chemistry'] (domain), NOT category names?
10. UNITS IN LABELS — "Temperature (K)", "Energy (kJ/mol)", "Concentration (mol/L)"?
11. VIEWER — Output type has viewer? If not, note TODO.
12. SCALABILITY — Dynamic inputs where appropriate (like layer_stack uses in_1, in_2...)?
13. NAMING — Consistent with other plugins?
14. DATA FLOW — Outputs connect correctly to next node's inputs?

Rewrite the ENTIRE chemistry-nodes.ts file with all fixes.

AFTER you finish, write report to: docs/chemistry/audit/report-ts.md

Report format same as Type A — checklist results, changes, reasoning, data flow, viewer status.

RULES:
- NO min/max on params
- Tags = domains, NOT categories
- required: false on ALL outputs
- Only port types from data-types.ts
- Python is source of truth
- Every decision argued
- NEVER run python3 on Windows
```

---

## Wave 3: Testing (1 sonnet agent, after wave 1)

### Agent C1 — reads fixed handlers, searches online for reference values, writes test file

Runs AFTER wave 1 because it needs the fixed Python handlers.

**Prompt:**
```
You are writing runtime tests for chemistry handlers in the Spectra simulation engine.

READ these fixed Python handlers:
1. plugins/chemistry/python/handlers/molecule.py
2. plugins/chemistry/python/handlers/reaction.py
3. plugins/chemistry/python/handlers/kinetics_solver.py
4. plugins/chemistry/python/handlers/thermodynamics.py

For EACH handler, you must:
1. READ the handler code carefully to understand what it does
2. SEARCH ONLINE for known reference values to verify against:
   - Search PubChem for molecular properties (molar mass of common molecules)
   - Search NIST WebBook for thermodynamic data
   - Search Wikipedia for well-known chemistry values
   - Search Wolfram Alpha for computational verification
3. Write a test that calls the handler with realistic inputs and verifies against found values

Write file: tests/handlers/chemistry/test_existing.py

STRUCTURE per handler test:

def test_<handler_name>():
    # Setup
    params = {realistic params matching TS definition}
    inputs = {realistic inputs matching what previous node outputs}

    # Execute
    result = handle_xxx(params, inputs, 'test')

    # Verify structure
    assert 'output_key' in result
    assert required keys exist

    # Verify against known values (CITE YOUR SOURCE)
    # Source: PubChem CID 962 — Water molecular weight = 18.015 g/mol
    assert abs(result['molecule']['molar_mass'] - 18.015) < 0.01

    # Verify scientific sense
    # At t=0, concentration should equal initial value
    assert result['concentration_data'][0]['A'] == params['concentration_1']

For EACH test, write a comment block explaining:
- What reference value you're checking
- WHERE you found it (URL or source name)
- WHY this tolerance (e.g. PubChem rounds to 3 decimals)

Include sys.path setup:
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'plugins', 'chemistry', 'python'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'python', 'sim-engine'))

Also test the FULL CHAIN: molecule → reaction → kinetics → thermodynamics
- Create molecule output, feed to reaction, feed to kinetics and thermo
- Verify data flows correctly through the whole pipeline

IMPORTANT: Do NOT run the test. Just write the file.
NEVER run python3 or pip3 on Windows.

AFTER you finish, write report to: docs/chemistry/audit/report-tests.md
Report: what reference values you found, where, what tolerances, what chain tests.
```

---

## Wave 4: i18n + descriptions (1 sonnet agent, after wave 2)

### Agent D1 — reads fixed .py + fixed .ts, rewrites both i18n JSONs

Runs AFTER wave 2 because it needs the fixed TS definitions to know what ports/params exist.

**Prompt:**
```
You are writing i18n descriptions for chemistry nodes in the Spectra simulation engine.

READ these files (ALL fixed by previous agents):
1. plugins/chemistry/python/handlers/molecule.py
2. plugins/chemistry/python/handlers/reaction.py
3. plugins/chemistry/python/handlers/kinetics_solver.py
4. plugins/chemistry/python/handlers/thermodynamics.py
5. packages/node-registry/src/chemistry-nodes.ts
6. packages/i18n/locales/en/features/nodes/chemistry.json
7. packages/i18n/locales/cs/features/nodes/chemistry.json

For EACH node, write/fix i18n entries.

NODE DESCRIPTION RULES:
- Describe WHAT the node computes from a SCIENTIFIC perspective
- Say WHERE/WHY a scientist would use it
- Mathematical notation where helpful (ΔH, Keq, Cp)
- 1-2 sentences max
- NEVER mention library names, function names, or implementation details
- The user doesn't care what code we call

BAD: "Uses PubChemPy to look up molecule data" — user doesn't care
BAD: "Solves ODE using Runge-Kutta" — too technical
GOOD: "Looks up molecular properties (name, formula, molar mass) for any chemical compound from the PubChem database of 100+ million molecules."
GOOD: "Simulates how reactant and product concentrations evolve over time for a reversible chemical reaction at a given temperature."

ALSO CHECK:
- Entries exist for ALL ports and params of each node (check against TS definition)
- Remove orphaned entries (keys for things that no longer exist after audit)
- Czech translations are natural, not forced English

Rewrite BOTH i18n files completely.

For EACH entry, argue:
- WHY you wrote this description
- WHAT scientific concept it captures
- For Czech: why this translation is natural

AFTER you finish, write report to: docs/chemistry/audit/report-i18n.md

RULES:
- NO library names in descriptions
- Czech must be natural
- Every decision argued
- NEVER run python3 on Windows
```

---

## Execution summary

| Wave | Agent | Model | What | Depends on |
|---|---|---|---|---|
| 1 | A1 | sonnet | Edit molecule.py | — |
| 1 | A2 | sonnet | Edit reaction.py | — |
| 1 | A3 | sonnet | Edit kinetics_solver.py | — |
| 1 | A4 | sonnet | Edit thermodynamics.py | — |
| 2 | B1 | sonnet | Rewrite chemistry-nodes.ts | Wave 1 done |
| 3 | C1 | sonnet | Write test file + online reference search | Wave 1 done |
| 4 | D1 | sonnet | Rewrite both i18n JSONs | Wave 2 done |

Each wave runs AFTER the previous one completes. No parallel waves.

**Total: 7 sonnet agents across 4 sequential waves.**

---

## Agent reports

All reports go to `docs/chemistry/audit/`:
- `report-python-molecule.md` (A1)
- `report-python-reaction.md` (A2)
- `report-python-kinetics.md` (A3)
- `report-python-thermodynamics.md` (A4)
- `report-ts.md` (B1)
- `report-tests.md` (C1)
- `report-i18n.md` (D1)

---

## After all waves complete

1. Read ALL 7 reports — verify reasoning is sound
2. Check A and B agree (Python changes reflected in TS)
3. Check D reflects final state of .py and .ts
4. Run tests: `wsl -d Ubuntu-24.04 -u root -- python3 tests/handlers/chemistry/test_existing.py`
5. Vite build: `cd apps/ui && pnpm exec vite build`
6. Test in app — create molecule → reaction → kinetics pipeline, run it
7. Mark chemistry audit DONE in AUDIT.md
