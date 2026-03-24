# Library Implementation Rules

When adding a new library to the engine, follow these steps IN ORDER. No skipping.

---

## Step 1: List EVERYTHING

Run `dir()` on the library in WSL. Get every public function, class, constant. Write it all down. No guessing — the library is source of truth.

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

Save the full output. This is the master list.

---

## Step 2: Categorize into IMPLEMENT vs SKIP

Go through EVERY item and put it in one of two buckets:

### IMPLEMENT — must have a handler
- Any function that performs a simulation, calculation, or transformation
- Any function that creates states, operators, or data structures users would need
- Any function that analyzes or measures results
- Any solver, converter, or generator
- Visualization helpers that produce images

### SKIP — documented reason required
Each skipped item MUST have a documented reason in `docs/SKIPPED_FUNCTIONS.md`. Valid reasons:

| Reason | Example |
|--------|---------|
| **Internal utility** | Type checking (`is_ket()`), caching, config objects |
| **Plotting wrapper** | We have our own viz nodes, don't need library's matplotlib wrappers |
| **File I/O** | We have our own project/save system |
| **Parallelism** | Internal threading/multiprocessing utilities |
| **Covered as option** | Function is a param option in existing handler (e.g. `sigmax()` is option in `pauli_operator`) |
| **Duplicate** | Same physics already covered by another library we use |
| **OOP wrapper** | Class-based API when we use the function API (e.g. `MESolver` class vs `mesolve()` function) |

**NOT valid reasons:**
- "Niche" — we're a simulation engine, everything is niche
- "Not needed yet" — rule #3, no postponing
- "Too complex" — rule #8, no lazy implementations
- "Edge case" — if the library has it, we implement it

---

## Step 3: Check for CONFLICTS with existing engine

Before implementing, check:

1. **Duplicate functions** — does another library already do this? (e.g. numpy `pinv` vs QuTiP `pseudo_inverse`)
   - Keep BOTH if they operate on different data types
   - If truly identical, skip the duplicate and document in SKIPPED_FUNCTIONS.md

2. **Naming conflicts** — does a handler name already exist?
   - Use domain prefix: `solcore_material` vs `optics_material`

3. **Data type conflicts** — does the library output something that doesn't fit our port types?
   - Add new port types to `data-types.ts` if needed

4. **Tag conflicts** — what domain tags should new nodes get?
   - Follow rule #14: every node must have explicit tags

---

## Step 4: Verify function signatures

Before writing ANY handler, check the ACTUAL signature:

```bash
wsl -d Ubuntu-24.04 -u root -- python3 -c "
from library import function_name
import inspect
print(inspect.signature(function_name))
help(function_name)
"
```

The library is source of truth (rule #9). Never guess parameter names or order.

---

## Step 5: Implement

For each function in IMPLEMENT list:

1. **Python handler** — `plugins/{domain}/python/handlers/{name}.py`
   - One handler per function (rule #5)
   - Direct library call, zero custom code (rule #10)
   - No fallbacks (rule #7)

2. **Register** — add to `plugins/{domain}/python/handlers/__init__.py`

3. **TS node definition** — in appropriate `packages/node-registry/src/{domain}-*.ts` file
   - Strict port types (rule #6)
   - Explicit tags (rule #14)
   - Under 200 lines per file — split if needed

4. **i18n** — EN + CS translations in `packages/i18n/locales/{en,cs}/features/nodes/{domain}.json`
   - Node name, description, all params, all options (rule #12)

5. **Provider** — if new i18n file created, add import to `packages/i18n/src/provider.tsx`

6. **Register in main** — if new TS file created, export from `index.ts` and call in `main.tsx`

---

## Step 6: Audit

After implementation:

1. **Count check** — `python3 scripts/check_coverage.py` or equivalent for the library
2. **Build check** — `npx vite build` must pass
3. **Load check** — verify handler count in WSL:
   ```bash
   wsl python3 -c "...discover_plugins...print(len(_handlers))"
   ```
4. **Agent audit** — send haiku agents with explicit file lists to verify each handler calls the library correctly
5. **API test** — restart app and test key handlers via curl

---

## Step 7: Update docs

1. `docs/LIBRARIES.md` — update coverage percentage and feature table
2. `docs/SKIPPED_FUNCTIONS.md` — add all skipped items with reasons
3. `docs/CUSTOM_CODE_REGISTRY.md` — update library table

---

## Checklist template

When starting a new library, copy this:

```
Library: _______________
Version: _______________
Domain:  _______________

[ ] Step 1: Listed all public functions (count: ___)
[ ] Step 2: Categorized IMPLEMENT (___)  vs SKIP (___)
[ ] Step 3: Checked conflicts with existing engine
[ ] Step 4: Verified all function signatures
[ ] Step 5: Implemented all handlers
    [ ] Python handlers created
    [ ] __init__.py updated
    [ ] TS node definitions created
    [ ] i18n EN + CS added
    [ ] index.ts + main.tsx updated
[ ] Step 6: Audited
    [ ] Handler count verified
    [ ] Build passes
    [ ] Agent audit clean
    [ ] API tests pass
[ ] Step 7: Docs updated
    [ ] LIBRARIES.md
    [ ] SKIPPED_FUNCTIONS.md
    [ ] CUSTOM_CODE_REGISTRY.md
```
