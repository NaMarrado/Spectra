# Library Coverage

What's implemented, what's skipped, what's missing. For every library we use.

**Rule (CLAUDE.md #13):** Every public function MUST have a handler OR be documented here as skipped.

---

## Coverage Summary

| Library       | Total public | Implemented                    | Skipped (documented)           | Status |
|---------------|--------------|--------------------------------|--------------------------------|--------|
| QuTiP 5.2     | 234          | 170 (114 direct + 56 options)  | 64 (internal/plot)             | 100%   |
| numpy         | 42 target    | 34 (22 direct + 12 options)    | 0                              | 100%   |
| scipy         | ~1573        | ~870 handlers + 39 manual      | ~700 (legacy/internal/class)   | ~100%  |
| Solcore       | ~50 public   | ~6                             | ~44                            | ~12%   |
| tmm           | 2            | 1                              | 0                              | 100%   |
| S4 (RCWA)     | ~20          | 0                              | 0                              | 0%     |
| pymatgen      | ~100+        | 0                              | 0                              | 0%     |
| PubChemPy     | ~10          | 2                              | 0                              | ~20%   |
| periodictable | ~10          | 1                              | 0                              | ~10%   |

---

## QuTiP — Skipped Functions

### Covered as OPTIONS in existing handlers

These are NOT separate nodes — they're param options within an existing handler.

| Function                                     | Covered by handler  | As option           |
|----------------------------------------------|---------------------|---------------------|
| `basis(N, n)` / `fock(N, n)`                 | `basis_state`       | —                   |
| `coherent(N, alpha)` / `coherent_dm()`       | `coherent_state`    | output_type param   |
| `thermal_dm(N, n_bar)`                       | `thermal_state`     | —                   |
| `spin_state(j, m)` / `spin_coherent()`       | `spin_state`        | mode param          |
| `sigmax/y/z/p/m()` / `qeye()`               | `pauli_operator`    | operator param      |
| `create/destroy/num/position/momentum()`     | `bosonic_operator`  | operator_type param |
| `jmat(j, which)`                             | `spin_operator`     | direction param     |
| `entropy_vn()` / `entropy_linear()`          | `entropy`           | type param          |
| `concurrence()` / `negativity()`             | `entanglement`      | measure param       |
| 29 gate functions                            | `gate` handler      | gate_type param     |

### Internal/utility (not simulation operations)

`about`, `cite`, `clean_compiled_coefficient`, `coefficient`, `file_data_read/store`, `qload/qsave`, `parallel_map/serial_map/loky_pmap/mpi_pmap`, `Options/SolverOptions`, `isket/isbra/isoper/isherm/issuper`, `stack_columns/unstack_columns`, `state_index_*`, `system_terminator`

### Plotting (we render in frontend)

`plot_energy_levels`, `plot_expectation_values`, `plot_fock_distribution`, `plot_qfunc`, `plot_qubism`, `plot_schmidt`, `plot_spin_distribution`, `plot_wigner`, `plot_wigner_sphere`, `sphereplot`, 11 `anim_*` functions, `complex_array_to_rgb`, `complex_phase_cmap`, `wigner_cmap`, `qpt_plot`, `qpt_plot_combined`

---

## numpy — Skipped Functions

### Covered as OPTIONS

| Function                                       | Covered by                                  |
|------------------------------------------------|---------------------------------------------|
| `eig` / `eigh`                                 | `eigenvalues` handler (hermitian param)     |
| `rfft` / `fft2`                                | `fft` handler (type param)                  |
| `irfft`                                        | `ifft` handler (type param)                 |
| `ifftshift`                                    | `fft_shift` handler (direction param)       |
| `normal/uniform/poisson/exponential/binomial`  | `random_generator` handler (distribution)   |
| `corrcoef` / `cov`                             | `covariance` handler (mode param)           |

---

## scipy — Skip Categories

scipy has ~1573 public functions across all modules. Most skips fall into these categories:

### LEGACY — old API replaced by modern function
Example: `fmin` -> `minimize(method='Nelder-Mead')`, `fsolve` -> `root(method='hybr')`
These are deprecated wrappers. We implement the modern API.

### CLASS — data classes, exceptions, config objects
Example: `OptimizeResult`, `Bounds`, `LinearConstraint`, `BadCoefficients`
Not computations. Users don't call these directly.

### INTERNAL — scipy calls internally, user never calls
Example: `buttap` (analog prototype), `bilinear` (transform), filter init state functions

### PLOT/TEST
Example: `rosen` (test function), `show_options`, `test`

### scipy module breakdown

| Module      | Total | Implemented | Legacy | Internal | Class | Notes                            |
|-------------|-------|-------------|--------|----------|-------|----------------------------------|
| optimize    | 72    | 21          | 22     | 4        | 10    | Global optimizers, root finders  |
| signal      | 158   | 62          | 5      | 28       | 5     | Filters, spectral, waveforms     |
| interpolate | 58    | 17          | 5      | 0        | 19    | Splines, griddata, RBF           |
| stats       | 304   | 43          | 0      | 0        | ~200  | Tests, distributions             |
| linalg      | 89    | 40          | 5      | 10       | 0     | Decompositions, solvers          |
| special     | 400+  | 350+        | 0      | ~50      | 0     | Bessel, gamma, elliptic          |
| integrate   | 25    | 12          | 3      | 0        | 2     | Quadrature, ODE solvers          |
| sparse      | 45    | 15          | 5      | 5        | 10    | Sparse matrix ops                |
| ndimage     | 55    | 30          | 0      | 5        | 0     | Image filters, morphology        |
| spatial     | 40    | 20          | 0      | 5        | 10    | Distance, KD-tree, Voronoi       |
| cluster     | 15    | 8           | 0      | 0        | 2     | Hierarchical, k-means, VQ        |
| fft         | 30    | 15          | 0      | 5        | 0     | DCT, DST, Hankel                 |
| constants   | 50    | 20          | 0      | 0        | 0     | Physical constants               |

---

## Solcore — What's NOT implemented yet

| Feature                          | Status          |
|----------------------------------|-----------------|
| Multi-junction solar cells       | NOT IMPLEMENTED |
| Quantum Well solver              | NOT IMPLEMENTED |
| PDD solver (Poisson-Drift-Diff)  | NOT IMPLEMENTED |
| Ray tracing (textured surfaces)  | NOT IMPLEMENTED |
| Tunnel junctions                 | NOT IMPLEMENTED |
| Full material parameter database | NOT IMPLEMENTED |

---

## S4 (RCWA) — Nothing implemented yet

Compiled and installed but 0 handlers. Needs: `periodic_structure`, `rcwa_solver`, field map viewer, band diagram viewer.

---

## pymatgen — Nothing implemented yet

Installed but 0 handlers. Needs: crystal structure, band structure, phase diagram, Pourbaix, diffraction, surface slab generation.

---

## Libraries NOT YET INSTALLED

See `docs/LIBRARIES.md` for the full list of libraries to install per domain (Cantera, MEEP, FEniCSx, PySpice, RDKit, etc.)

---

**If you find a function NOT in this file and NOT implemented — it's a bug. Fix it.**
