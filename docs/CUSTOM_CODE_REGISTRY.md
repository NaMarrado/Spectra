# Custom Code Registry

Every piece of custom code in Spectra that is NOT from an external library is listed here with justification. If you find custom code not in this list — it's a bug. Fix it by using a library.

**Rule: If a library exists for something, we use it. No exceptions.**

---

## Utility Nodes (no physics — pure logic)

### Output Collector (`plugins/optics/python/handlers/output_collector.py`)
- **What:** Aggregates data from multiple inputs, auto-detects data types (spectrum, electrical, cost, etc.)
- **Why custom:** This is our node routing architecture. No library does graph-based data aggregation.
- **Physics:** None. Pure data routing.

### Math Node (`plugins/optics/python/handlers/math_node.py`)
- **What:** Basic arithmetic (+, -, ×, ÷) on dynamic number of inputs.
- **Why custom:** Trivial arithmetic. No library needed for `a + b`.
- **Physics:** None.

### Scale Node (`plugins/optics/python/handlers/scale_node.py`)
- **What:** Multiplies all numeric values in a data structure by a multiplier.
- **Why custom:** Deep-multiply utility. No library does this on arbitrary dicts.
- **Physics:** None.

### Spectrum Plot (`plugins/optics/python/handlers/spectrum_plot.py`)
- **What:** Formats spectrum data for chart display.
- **Why custom:** UI data formatter. Finds spectrum data in various input formats.
- **Physics:** None. Pure data reshaping.

### Reaction (`plugins/chemistry/python/handlers/reaction.py`)
- **What:** Assembles a reaction from reactant list + product list + rate constants + activation energy.
- **Why custom:** Data assembly node. No library assembles arbitrary user-defined reactions from node inputs.
- **Physics:** None. Pure data routing — bundles species lists with kinetic parameters.

### Species List (`plugins/chemistry/python/handlers/species_list.py`)
- **What:** Collects molecules from dynamic inputs, assigns stoichiometric coefficients from comma-separated text param.
- **Why custom:** Data collection node. No library collects graph node outputs into a list.
- **Physics:** None. Pure data routing.

### Kinetics Solver ODE System (`plugins/chemistry/python/handlers/kinetics_solver.py`)
- **What:** Defines the ODE system for bimolecular reversible reaction A + B ⇌ C: `rate = kf*A*B - kr*C`.
- **Why custom:** No library solves arbitrary user-defined reaction ODEs. The ODE system depends on the reaction topology which is user-configured. scipy.integrate.solve_ivp (library) solves the ODE — our custom code only defines the equations.
- **Physics:** Standard chemical kinetics rate law. Not an approximation — this IS the physics.
- **Limitation:** Hardcoded for 2 reactants + 1 product. Will be replaced by Cantera reactor when installed.

---

## Financial Nodes (economics, not physics)

### Cost Calculator (`plugins/optics/python/handlers/cost_calculator.py`)
- **What:** Calculates energy savings, ROI based on electrical output + regional electricity prices.
- **Why custom:** Financial calculations. No physics library does economics.
- **Hardcoded values:**
  - Regional presets (CZ: 6.2 CZK/kWh, DE: 0.35 EUR/kWh, etc.) — approximate 2024-2025 values
  - Panel cost per m² by currency — rough market estimates
- **Source:** User-overridable via params. Presets are convenience defaults, not physics.

### Profitability (`plugins/optics/python/handlers/custom_costs.py`)
- **What:** Lifetime profit, ROI from custom manufacturing/installation costs.
- **Why custom:** Business logic. Pure arithmetic on user-provided costs.
- **Physics:** None.

---

## GPU Acceleration

### GPU/CPU Switching (`plugins/optics/python/handlers/tmm_solver.py`)
- **What:** Automatically routes TMM computation to GPU (≥200 wavelengths) or CPU (<200 wavelengths).
- **Why custom:** Performance optimization. Both paths produce identical results (verified: diff < 1e-16).
- **Threshold:** `GPU_THRESHOLD = 200` — measured on RTX 4060 Laptop GPU. Below 200, CPU `tmm` library is faster due to GPU kernel launch overhead.
- **Physics:** Identical either path. This is NOT a fallback — it's hardware routing.

### GPU Batch TMM (`python/sim-engine/src/gpu/batch_tmm.py`)
- **What:** Transfer Matrix Method implemented as batch 2x2 matrix multiplications via CuPy (cuBLAS).
- **Why custom:** No GPU TMM library exists. The `tmm` library is CPU-only. Our implementation uses the same physics (Transfer Matrix Method) but parallelizes across all wavelengths via `cupy.matmul` which calls NVIDIA cuBLAS internally.
- **Physics:** Identical to `tmm` library. Verified: max diff < 1e-16.
- **Clamp:** `Im(delta) > 35` capped — same behavior as `tmm` library for opaque layers. Without this, `cos(delta)` and `sin(delta)` overflow for strongly absorbing materials (e.g., Si at 300nm with k=4.2).

---

## Data Without Library Alternative

### DSSC Dye Database (`plugins/optics/python/data/dyes.json`)
- **What:** Absorption spectra of natural dyes (chlorophyll, anthocyanin, curcumin, etc.)
- **Why custom:** No Python library or database contains DSSC dye optical absorption data. This is niche research data.
- **Data source:** Approximate absorption profiles based on published UV-Vis spectroscopy literature.
- **TODO:** Add specific paper citations for each dye entry.

### DSSC Absorption Coefficient (`plugins/optics/python/handlers/dssc_solver.py`)
- **Value:** `alpha_per_um = 0.35` μm⁻¹
- **Why custom:** No library computes effective absorption coefficient for dye-sensitized mesoporous TiO2.
- **Derivation:**
  - Typical molar extinction coefficient: ε ≈ 1×10⁴ L/(mol·cm)
  - Dye concentration in TiO2 pores: c ≈ 0.3 mol/L
  - Beer-Lambert: α = ε × c × ln(10) ≈ 6900 cm⁻¹ = 0.69 μm⁻¹
  - Mesoporous TiO2 porosity ~50%: effective α ≈ 0.35 μm⁻¹
- **Reference:** O'Regan & Grätzel, Nature 353, 737-740 (1991)

### FMO Hamiltonian (`plugins/quantum/python/data/fmo_hamiltonian.json`)
- **What:** 7-site Fenna-Matthews-Olson complex Hamiltonian matrix.
- **Why custom:** Standard reference data from quantum biology literature. No library provides this as a function call.
- **Source:** Adolphs & Renger, Biophysical Journal 91, 2778-2797 (2006)
- **Data:** Site energies (cm⁻¹) and inter-site coupling matrix elements.

---

## Visualization

### Layer Visualizer (`plugins/optics/python/handlers/layer_visualizer.py`)
- **What:** Generates PNG images of layer stacks using matplotlib.
- **Why custom:** Visualization layout logic (colors, positions, sizes). Uses matplotlib (library) for rendering.
- **Hardcoded values:** Layer heights, colors, font sizes — all UI/aesthetic, not physics.
- **Physics:** None. Pure visualization.

---

## Unit Conversions (not custom — standard physics)

These appear as "magic numbers" but are standard unit conversions:

| Location | Value | Meaning |
|---|---|---|
| `kinetics_solver.py:17` | `* 1000` | kJ → J conversion (Ea is in kJ/mol, R is in J/(mol·K)) |
| `thermodynamics.py:15` | `* 1000` | kJ → J conversion (ΔG is in kJ/mol) |
| `electrical_output.py:67` | `/ 1000.0` | AM1.5G standard irradiance = 1000 W/m² (IEC 60904) |
| `material.py:66` | `* 1000` | μm → nm conversion (refidx returns wavelengths in μm) |

---

## Libraries Used (source of truth)

| Library | What it provides | Handler(s) | Coverage |
|---|---|---|---|
| Solcore | Solar cell solver, AM1.5G spectrum, material database (SOPRA) | `electrical_output.py`, `solar_spectrum.py`, `material.py` | 30% |
| tmm | Transfer Matrix Method (CPU) | `tmm_solver.py` (CPU path) | 100% |
| CuPy + cuBLAS | GPU matrix operations | `tmm_solver.py` (GPU path), `dssc_solver.py` | 20% |
| QuTiP 5.2 | Full quantum mechanics — 198 handlers covering states, operators, solvers, analysis, gates, optimal control, correlation, spectroscopy, Floquet, ENR, scattering, CV | 198 handlers in `plugins/quantum/python/handlers/` | 100% |
| qutip-qtrl | GRAPE/CRAB optimal control | `grape_node.py`, `crab_node.py` | 100% |
| numpy | Linear algebra, FFT, statistics, random, polynomial | 22 handlers in `plugins/numpy/python/handlers/` | 100% |
| scipy | ODE solver (solve_ivp), physical constants (R) | `kinetics_solver.py`, `thermodynamics.py` | 10% |
| refidx | refractiveindex.info database (ITO, Bi2Te3) | `material.py` | 100% |
| PubChemPy | PubChem molecular data (NIH), autocomplete search | `molecule.py`, `molecule_search.py` | 30% |
| chemicals | NIST thermochemical data (70k+ compounds: MW, Hf, Tb, Tc, Pc, omega) | `molecule.py`, `molecule_search.py` | 10% |
| periodictable | Element properties (118 elements: mass, density, crystal structure, isotopes, X-ray) | `element_lookup.py` | 100% |
| matplotlib | Plot/image generation | `layer_visualizer.py`, `bloch_sphere_plot.py`, `wigner_plot.py`, `hinton_plot.py`, `population_plot.py`, `matrix_histogram.py` | 100% |
| S4 | RCWA solver for periodic nanostructures | Available, not yet used in handlers | 0% |
| pymatgen | Crystal structures, band diagrams | Available, not yet used in handlers | 0% |
| nvmath-python | NVIDIA GPU math library | Available for future optimization | 0% |
