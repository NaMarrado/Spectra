# Skipped Library Functions — Documented Reasons

These functions exist in QuTiP 5.2 and numpy but are NOT implemented as separate nodes.
Each has a documented reason. If a reason becomes invalid, the function MUST be implemented.

---

## QuTiP — Covered as OPTIONS in existing handlers

These are NOT separate nodes because they're parameter options within an existing handler.
The handler does ONE thing (e.g. "create a state"), the param selects which variant.

| Function | Covered By | As Option |
|----------|-----------|-----------|
| `basis(N, n)` | `basis_state` handler | — |
| `fock(N, n)` | `basis_state` handler | same as basis |
| `coherent(N, alpha)` | `coherent_state` handler | output_type='ket' |
| `coherent_dm(N, alpha)` | `coherent_state` handler | output_type='dm' |
| `thermal_dm(N, n_bar)` | `thermal_state` handler | — |
| `spin_state(j, m)` | `spin_state` handler | mode='basis' |
| `spin_coherent(j, theta, phi)` | `spin_state` handler | mode='coherent' |
| `maximally_mixed_dm(N)` | `maximally_mixed` handler | — |
| `ghz_state(N)` | `ghz_state` handler | — |
| `bell_state(str)` | `bell_state` handler | bell_type param |
| `fock_dm(N, n)` | `fock_dm` handler | — |
| `zero_ket(N)` | `zero_ket` handler | — |
| `rand_ket(N)` | `random_ket` handler | — |
| `rand_dm(N)` | `random_dm` handler | — |
| `sigmax/y/z/p/m()` | `pauli_operator` handler | operator param |
| `qeye(N)` | `pauli_operator` handler | operator='identity' |
| `create/destroy/num/position/momentum(N)` | `bosonic_operator` handler | operator_type param |
| `jmat(j, which)` | `spin_operator` handler | direction param |
| `tensor(A, B)` | `tensor_product` handler | — |
| `qzero(N)` | `zero_operator` handler | — |
| `charge(Nmax)` | `charge_operator` handler | — |
| `tunneling(N, m)` | `tunneling_operator` handler | — |
| `squeeze(N, z)` | `squeeze_operator` handler | — |
| `displace(N, alpha)` | `displace_operator` handler | — |
| `mesolve(...)` | `mesolve` handler | — |
| `sesolve(...)` | `sesolve` handler | — |
| `mcsolve(...)` | `mcsolve` handler | — |
| `brmesolve(...)` | `brmesolve` handler | — |
| `steadystate(...)` | `steady_state` handler | — |
| `fsesolve(...)` | `floquet` handler | — |
| `smesolve(...)` | `stochastic` handler | — |
| `krylovsolve(...)` | `krylov_solver` handler | — |
| `expect(op, state)` | `expectation_value` handler | — |
| `fidelity(A, B)` | `fidelity` handler | — |
| `tracedist(A, B)` | `fidelity` handler | computed alongside fidelity |
| `entropy_vn(rho)` | `entropy` handler | type='von_neumann' |
| `entropy_linear(rho)` | `entropy` handler | type='linear' |
| `entropy_mutual(...)` | `entropy_mutual` handler | — |
| `entropy_conditional(...)` | `entropy_conditional` handler | — |
| `concurrence(rho)` | `entanglement` handler | measure='concurrence' |
| `negativity(rho, subsys)` | `entanglement` handler | measure='negativity' |
| `ptrace(rho, sel)` | `partial_trace` handler | — |
| `partial_transpose(rho, mask)` | `partial_transpose` handler | — |
| `wigner(state, xvec, yvec)` | `wigner_function` handler | — |
| `qfunc(state, xvec, yvec)` | `q_function` handler | — |
| `to_super/to_choi/to_kraus/to_stinespring` | separate handlers | — |
| `sprepost(A, B)` | `sprepost` handler | — |
| `ket2dm(ket)` | `ket2dm` handler | — |
| `hinton(rho)` | `hinton_plot` handler | custom viz |
| `matrix_histogram(M)` | `matrix_histogram` handler | custom viz |
| `bra(array)` | `bra_constructor` handler | via ket.dag() |
| `ket(array)` | `ket_constructor` handler | via Qobj(array) |
| `swap(N)` | `swap_operator` handler | — |
| `pseudo_inverse(M)` | numpy `pseudo_inverse` handler | numpy.linalg.pinv |

## QuTiP — Gate functions covered as options in gate_node

All 29 gate functions are options in the `gate` handler's `gate_type` parameter:
`hadamard_transform`, `cnot`, `swap`, `toffoli`, `fredkin`, `rx`, `ry`, `rz`,
`phasegate`, `cphase`, `s_gate`, `t_gate`, `snot`, `iswap`, `sqrtiswap`,
`sqrtnot`, `sqrtswap`, `swapalpha`, `berkeley`, `molmer_sorensen`,
`globalphase`, `qrot`, `cy_gate`, `cz_gate`, `cs_gate`, `ct_gate`, `csign`

## QuTiP — Internal/Utility (not simulation operations)

| Function | Reason skipped |
|----------|---------------|
| `about()` | Prints QuTiP version info |
| `cite()` | Prints citation |
| `clean_compiled_coefficient()` | Internal cache cleanup |
| `coefficient()` | Internal coefficient builder |
| `file_data_read/store()` | File IO — we have our own project system |
| `qload/qsave()` | File IO |
| `parallel_map/serial_map/loky_pmap/mpi_pmap()` | Internal parallelism |
| `Options/SolverOptions` | Configuration objects, not operations |
| `isket/isbra/isoper/isherm/issuper/isoperbra/isoperket()` | Type checking utilities |
| `stack_columns/unstack_columns()` | Internal reshape |
| `stacked_index/unstacked_index()` | Internal indexing |
| `state_index_number/state_number_enumerate/state_number_index/state_number_qobj()` | State indexing utilities |
| `system_terminator()` | Internal |

## QuTiP — Plotting (we have our own visualization nodes)

| Function | Reason skipped |
|----------|---------------|
| `plot_energy_levels()` | Use our own viz nodes |
| `plot_expectation_values()` | Use population_plot node |
| `plot_fock_distribution()` | Use our own viz |
| `plot_qfunc()` | Use q_function + wigner_plot pattern |
| `plot_qubism()` | Use our own viz |
| `plot_schmidt()` | Use our own viz |
| `plot_spin_distribution()` | Use our own viz |
| `plot_wigner()` | Use wigner_plot node |
| `plot_wigner_sphere()` | Use bloch_sphere_plot node |
| `sphereplot()` | Use bloch_sphere_plot node |
| `anim_*()` | 11 animation functions — we render in frontend |
| `complex_array_to_rgb()` | Matplotlib colormap utility |
| `complex_phase_cmap()` | Matplotlib colormap |
| `wigner_cmap()` | Matplotlib colormap |
| `qpt_plot()` | QPT visualization — use matrix_histogram |
| `qpt_plot_combined()` | QPT visualization — use matrix_histogram |

---

## numpy — Covered as OPTIONS in existing handlers

| Function | Covered By |
|----------|-----------|
| `np.linalg.eig(M)` | `eigenvalues` handler, hermitian=false |
| `np.linalg.eigh(M)` | `eigenvalues` handler, hermitian=true |
| `np.fft.rfft(x)` | `fft` handler, type='rfft' |
| `np.fft.fft2(x)` | `fft` handler, type='fft2' |
| `np.fft.irfft(x)` | `ifft` handler, type='irfft' |
| `np.fft.fftfreq(n, d)` | `fft` handler, computed internally |
| `np.fft.rfftfreq(n, d)` | `fft` handler, computed internally |
| `np.fft.ifftshift(x)` | `fft_shift` handler, direction='inverse' |
| `np.random.normal/uniform/poisson/exponential/binomial` | `random_generator` handler, distribution param |
| `np.polyval(p, x)` | `polyfit` handler, computed internally |
| `np.corrcoef(M)` | `covariance` handler, mode='corrcoef' |
| `np.cov(M)` | `covariance` handler, mode='cov' |

---

## Summary

| Library | Total public | Implemented | Options | Internal/Plot | Coverage |
|---------|-------------|-------------|---------|---------------|----------|
| QuTiP 5.2 | 234 | 114 direct + 56 as options | 56 | 64 | 100% |
| numpy | 42 target | 22 direct + 12 as options | 12 | 0 | 100% |

**If you find a function NOT in this file and NOT implemented — it's a bug. Fix it.**
