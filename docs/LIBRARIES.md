# Installed Libraries — Usage Status

All libraries installed in WSL2 Ubuntu 24.04. Status as of 2026-03-23.

---

## Solcore 5.10 — Solar Cell Simulation
**Usage: ~30%**

| Feature | Used | Handler |
|---------|------|---------|
| LightSource (AM1.5G/D/AM0) | YES | `solar_spectrum.py` |
| SOPRA material database (n+ik) | YES | `material.py` — Si, SiO2, TiO2, Au, Ag, Al2O3, PbS, CdSe |
| Detailed balance solar cell solver | YES | `electrical_output.py` — Jsc, Voc, FF, efficiency |
| Junction + SolarCell structure | YES | `electrical_output.py` |
| Multi-junction solar cells | NO | Triple junction GaAs/InGaP/Ge, tandem cells |
| Quantum Well solver | NO | QW absorption, strain calculations |
| PDD solver (Poisson-Drift-Diffusion) | NO | Detailed device physics, carrier transport |
| Ray tracing | NO | Textured surfaces, light trapping |
| Tunnel junctions | NO | Inter-junction connections |
| Material parameter database (Eg, me, mh) | NO | Band gaps, effective masses for all semiconductors |

---

## S4 1.1 (RCWA) — Rigorous Coupled-Wave Analysis
**Usage: 0%** — Compiled from phoebe-p fork, not yet used.

| Feature | Used | Notes |
|---------|------|-------|
| 1D/2D periodic structures | NO | Gratings, photonic crystals |
| Diffraction efficiency calculation | NO | Reflection/transmission per diffraction order |
| Electromagnetic field profiles | NO | E/H field distribution in structure |
| Band structure computation | NO | Photonic band diagrams |
| Multi-layer periodic stacks | NO | Metamaterial design |

**Needed nodes:** `periodic_structure`, `rcwa_solver`
**Needed viewer:** Field Map (2D heatmap), Band Diagram

---

## tmm 0.2 — Transfer Matrix Method
**Usage: 100%**

| Feature | Used | Handler |
|---------|------|---------|
| coh_tmm (coherent) | YES | `tmm_solver.py` — CPU path |
| Absorption/reflection/transmission | YES | Full spectrum calculation |

---

## CuPy 14 + CUDA 12.6 — GPU Computation
**Usage: ~20%**

| Feature | Used | Handler |
|---------|------|---------|
| Batch 2x2 matrix multiply (TMM) | YES | `gpu/batch_tmm.py` — auto switch at 200 wavelengths |
| DSSC absorption (Beer-Lambert) | YES | `dssc_solver.py` — `cp.exp` |
| General matrix operations | NO | Could accelerate any array math |
| FFT | NO | Signal processing, field analysis |
| Sparse matrices | NO | Large system solvers |
| cuBLAS/cuSOLVER | NO | Linear algebra |

---

## nvmath-python 0.8 — NVIDIA Math Library
**Usage: 0%** — Not yet used.

| Feature | Used | Notes |
|---------|------|-------|
| GPU FFT | NO | Faster than CuPy FFT |
| GPU linear algebra | NO | Dense/sparse solvers |
| GPU random number generation | NO | Monte Carlo simulations |

---

## QuTiP 5.2 — Quantum Dynamics
**Usage: 100%**

| Feature | Used | Handler |
|---------|------|---------|
| Qobj (quantum objects) | YES | all quantum handlers |
| basis, fock, coherent, thermal_dm | YES | `basis_state.py`, `coherent_state.py`, `thermal_state.py` |
| spin_state, spin_coherent | YES | `spin_state.py` |
| bell_state, ghz_state, maximally_mixed_dm | YES | `bell_state.py`, `ghz_state.py`, `maximally_mixed.py` |
| sigmax/y/z, sigmap/m | YES | `pauli_operator.py` |
| create, destroy, num, position, momentum | YES | `bosonic_operator.py` |
| jmat (spin operators) | YES | `spin_operator.py` |
| tensor | YES | `tensor_product.py` |
| mesolve (Lindblad master equation) | YES | `mesolve_node.py`, `coherent_transport.py` |
| sesolve (Schr\u00f6dinger) | YES | `sesolve_node.py` |
| mcsolve (Monte Carlo) | YES | `mcsolve_node.py` |
| brmesolve (Bloch-Redfield) | YES | `brmesolve_node.py` |
| steadystate | YES | `steady_state_node.py` |
| fsesolve (Floquet) | YES | `floquet_node.py` |
| smesolve (Stochastic) | YES | `stochastic_node.py` |
| expect | YES | `expectation_value.py` |
| fidelity, tracedist | YES | `fidelity_node.py` |
| entropy_vn, entropy_linear | YES | `entropy_node.py` |
| concurrence, negativity, logneg | YES | `entanglement_node.py` |
| ptrace | YES | `partial_trace_node.py` |
| wigner | YES | `wigner_function.py` |
| Bloch sphere | YES | `bloch_sphere_plot.py` |
| hinton | YES | `hinton_plot.py` |
| Population dynamics | YES | `population_plot.py` |
| Wigner plot | YES | `wigner_plot.py` |
| hadamard, cnot, swap, toffoli, rx/ry/rz, phasegate | YES | `gate_node.py` |
| measurement_statistics | YES | `measurement_node.py` |
| optimize_pulse_unitary (GRAPE) | YES | `grape_node.py` |
| optimize_pulse_unitary (CRAB) | YES | `crab_node.py` |

---

## refidx 1.3 — Refractive Index Database
**Usage: 100%**

| Feature | Used | Handler |
|---------|------|---------|
| refractiveindex.info lookup | YES | `material.py` — ITO, Bi2Te3 |

---

## PubChemPy 1.0 — NIH PubChem API
**Usage: ~30%**

| Feature | Used | Handler |
|---------|------|---------|
| Molecular weight lookup | YES | `molecule.py` |
| Molecular formula | YES | `molecule.py` |
| SMILES notation | NO | Molecular structure representation |
| 3D conformer data | NO | Spatial structure |
| Compound properties (logP, PSA) | NO | Physical/chemical properties |
| Synonyms, IUPAC names | NO | Chemical nomenclature |

---

## pymatgen 2026.3 — Materials Science
**Usage: 0%** — Not yet used.

| Feature | Used | Notes |
|---------|------|-------|
| Crystal structure (CIF/POSCAR) | NO | Load/build crystal structures |
| Electronic band structure | NO | Band diagrams, DOS |
| Phase diagrams | NO | Thermodynamic stability |
| Pourbaix diagrams | NO | Electrochemical stability |
| Molecule builder | NO | 3D molecular structures |
| Symmetry analysis | NO | Space groups, point groups |
| Diffraction patterns | NO | XRD simulation |
| Surface slab generation | NO | Surface science |
| Materials Project API | NO | Online database of 150k+ materials |

**Needed nodes:** `crystal_structure`, `band_structure`, `phase_diagram`
**Needed viewers:** Crystal Viewer (3D), Band Diagram, Phase Diagram

---

## scipy — Scientific Computing
**Usage: ~10%**

| Feature | Used | Handler |
|---------|------|---------|
| solve_ivp (ODE solver) | YES | `kinetics_solver.py` — reaction kinetics |
| scipy.constants (R) | YES | `kinetics_solver.py`, `thermodynamics.py` |
| optimize | NO | Curve fitting, minimization |
| signal processing | NO | Filtering, convolution |
| interpolate | NO | Spline interpolation |
| spatial | NO | KD-trees, Voronoi |
| stats | NO | Statistical distributions |

---

## matplotlib — Plotting
**Usage: 100%** (for image generation)

| Feature | Used | Handler |
|---------|------|---------|
| Figure + Axes | YES | `layer_visualizer.py` — stack/DSSC images |
| patches (FancyBboxPatch) | YES | Layer rectangles |
| PNG export (base64) | YES | Image output to frontend |

---

## numpy — Numerical Computing
**Usage: 100%**

| Feature | Used | Handler |
|---------|------|---------|
| linalg.eig / eigh | YES | `eigenvalues.py` |
| linalg.svd | YES | `svd.py` |
| linalg.solve | YES | `matrix_solve.py` |
| linalg.inv | YES | `matrix_inverse.py` |
| linalg.det | YES | `determinant.py` |
| linalg.norm | YES | `norm.py` |
| fft.fft / rfft / fft2 | YES | `fft.py` |
| fft.ifft / irfft | YES | `ifft.py` |
| mean, std, var, min, max, median, percentile | YES | `statistics.py` |
| histogram | YES | `histogram.py` |
| correlate | YES | `correlation.py` |
| polyfit, polyval | YES | `polyfit.py` |
| random.default_rng (normal, uniform, poisson, exponential, binomial) | YES | `random_generator.py` |
| linspace | YES | `linspace.py` |
| Array operations (everywhere) | YES | all handlers |

---

## Summary

| Library | Usage | Priority to Expand |
|---------|-------|--------------------|
| S4 (RCWA) | 0% | HIGH — metamaterials, photonic crystals |
| pymatgen | 0% | HIGH — crystal structures, band diagrams |
| nvmath-python | 0% | LOW — GPU math optimization |
| Solcore | 30% | HIGH — multi-junction, QW, PDD |
| **QuTiP** | **100%** | DONE |
| CuPy | 20% | MEDIUM — more GPU acceleration |
| PubChemPy | 30% | LOW — SMILES, 3D conformers |
| scipy | 10% | LOW — optimize, interpolate |
| **numpy** | **100%** | DONE |
