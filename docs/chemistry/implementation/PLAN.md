# Chemistry Implementation Plan

After audit complete + libraries installed. Full coverage of each chemistry library.

---

## Agent types (generic — same prompt for ANY library, only variables change)

### Type F: Function lister

**Prompt template:**
```
List all public callable functions in {LIBRARY_NAME}.

Run ONLY in WSL:
wsl -d Ubuntu-24.04 -u root -- python3 -c "
import {LIBRARY_IMPORT}, inspect
for name in sorted(dir({LIBRARY_MODULE})):
    if name.startswith('_'): continue
    obj = getattr({LIBRARY_MODULE}, name)
    if callable(obj):
        try:
            sig = str(inspect.signature(obj))
            print(f'{name}{sig}')
        except: pass
"

Save COMPLETE output to: docs/chemistry/implementation/{LIBRARY_NAME}_functions.txt
Do not filter or summarize. EVERYTHING.
NEVER run python3 on Windows.
```

---

### Type G: Categorizer

**Prompt template:**
```
Categorize functions from {LIBRARY_NAME} for the Spectra simulation engine.

READ: docs/chemistry/implementation/{LIBRARY_NAME}_functions.txt

For EVERY function, decide IMPLEMENT or SKIP. Argue EACH decision in detail.

SKIP allowed ONLY for:
- LEGACY — replaced by newer function. Name it.
- CLASS — data class/exception/config. Explain.
- INTERNAL — user never calls. Explain why.
- OPTION — covered as param in existing handler. Name it.
- DUPLICATE — another library does exact same thing. Name it.
- PLOT — matplotlib wrapper. We render in frontend.

NOT valid: "niche", "not needed yet", "too complex", "edge case"

For each IMPLEMENT: assign category + tags. Argue why.

Output:
## IMPLEMENT
1. func(sig) — category: <cat>, tags: [<tags>]
   WHY: <argument>

## SKIP
1. func — reason: <TYPE> — WHY: <argument>

Save: docs/chemistry/implementation/{LIBRARY_NAME}_categorized.md
```

---

### Type H: Python handler writer

One agent per batch of ~20 functions. All get SAME prompt, only `{FUNCTION_LIST}` changes.

**Prompt template:**
```
Write Python handlers for the Spectra simulation engine.

IMPLEMENT these functions from {LIBRARY_NAME}:
{FUNCTION_LIST}

For EACH function, create ONE file.

RULES (CLAUDE.md — follow ALL):
1. ONE file per function, ONE function per handler
2. Call library DIRECTLY — zero custom code
3. NO fallbacks — errors propagate
4. NO try/except swallowing errors
5. NO round() on outputs
6. NO hardcoded data if library provides it
7. Signature: def handle_xxx(params, inputs, request_id, log=None)
8. Return: {'result': {data}} — numpy arrays .tolist()
9. params.get('name', default) for params
10. inputs.get('name', {}) for inputs
11. MUST LOG every library call — see docs/IMPLEMENTATION_GUIDE.md Step 6b
12. Use `if log:` guard before every log call
13. Log exact library function name + args + return value
14. Log skips as log.warn(), computations as log.info()
15. Example:
    val = library.function(arg)
    if log:
        log.info(f"library.function({arg}) = {val}")

For EACH handler, argue:
- What library function you call and why
- What params you expose and why (ALL library params)
- Return structure and why

File: plugins/chemistry/python/handlers/{LIBRARY_NAME}_{function}.py
NEVER run python3 on Windows.
```

---

### Type I: TS + i18n + registration (per node)

One agent per node. Handles TS definition + i18n (EN+CS) + __init__.py registration for ONE node.

**Prompt template:**
```
Create a complete node for the Spectra simulation engine.

READ the Python handler: {HANDLER_FILE_PATH}

Write THREE things for this ONE node:

=== 1. TS NodeTypeDefinition ===
One-line format:
const varName: NodeTypeDefinition = { id: 'chemistry.<kebab-name>', name: 'Human Name', category: '<cat>', icon: '<1-2ch>', inputs: [...], outputs: [...], params: [...], python_handler: '<name>', tags: ['chemistry'] }

RULES:
- id: chemistry.<kebab-case>
- python_handler: matches __init__.py registration EXACTLY
- Read inputs from handler's inputs.get() calls
- Read params from handler's params.get() calls — expose ALL
- NO min/max on params
- required: false on ALL outputs
- Tags: ['chemistry'] or cross-domain

ALLOWED PORT TYPES: molecule, reaction, concentration-data, matrix-data, xy-data, number, stats-result, optimization-result, spectrum-result, any, boolean, string
ALLOWED PARAM TYPES: number, text, select, boolean

=== 2. i18n entries (EN + CS) ===
"node.chemistry.<id>": "Human Name"
"node.chemistry.<id>.desc": "Scientific description — WHAT it computes, WHY a scientist uses it. NO library names."

Czech: natural translation, not forced English.

=== 3. __init__.py registration line ===
register_lazy_handler('<name>', 'handlers.<module>', 'handle_<name>', domain='chemistry')

For EACH decision, argue in detail:
- Why this category?
- Why these port types?
- Why this description?

NEVER run python3 on Windows.
```

---

## Execution per library

| Wave | Agents | Type | Input |
|---|---|---|---|
| 1 | 1 | F (list) | library installed |
| 2 | 1 | G (categorize) | function list from wave 1 |
| 3 | N parallel | H (Python handlers) | categorized list from wave 2, batches of ~20 |
| 4 | N parallel | I (TS+i18n+reg per node) | handler files from wave 3, 1 agent per node |
| 5 | 1 | wire index.ts + main.tsx | TS files from wave 4 |
| 6 | N parallel | L (tests) | handler files from wave 3 |

---

## Library queue

| # | Library | Import | Module | Est. handlers |
|---|---|---|---|---|
| 1 | Cantera | `import cantera` | `cantera` | ~80 |
| 2 | chemicals | `import chemicals` | `chemicals` | ~50 |
| 3 | CoolProp | `import CoolProp.CoolProp as CP` | `CoolProp.CoolProp` | ~15 |
| 4 | thermo | `import thermo` | `thermo` | ~40 |
| 5 | RDKit | `from rdkit import Chem` | `Chem` | ~100 |
| 6 | pycalphad | `import pycalphad` | `pycalphad` | ~10 |
| 7 | Reaktoro | `import reaktoro` | `reaktoro` | ~20 |
| 8 | PubChemPy | `import pubchempy` | `pubchempy` | ~5 |
| 9 | periodictable | `import periodictable` | `periodictable` | ~5 |
