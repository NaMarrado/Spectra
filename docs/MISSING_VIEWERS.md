# Missing Viewers

Viewers that need to be implemented for existing data types.
Each viewer = React component in `apps/ui/src/features/viewers/` + entry in `viewer-types.ts`.

---

## Existing viewers (working)

| Viewer | Data key | Domain |
|--------|----------|--------|
| summary | universal | all |
| spectrum | `spectrum` | optics |
| layers (image) | `image` | optics, quantum (PNG output) |
| electrical | `electrical` | optics |
| profitability | `profitability` | utility |
| data (raw JSON) | universal | all |

---

## Missing viewers

### Quantum Dynamics Viewer
- **Data key:** `quantum_dynamics` or results with `populations` array
- **What:** Recharts line chart — state populations vs time
- **Inputs:** `{ populations: [{time, state_0, state_1, ...}], num_states, t_max }`
- **Features:** Toggleable state lines, time axis, legend
- **Used by:** mesolve, sesolve, mcsolve, brmesolve, floquet, stochastic, krylov, ssesolve, fmmesolve, nm_mcsolve

### Quantum State Viewer
- **Data key:** `quantum_object` or results with `data_real`/`data_imag`/`dims`
- **What:** Matrix heatmap for density matrix, vector display for kets
- **Features:** Real/imaginary toggle, magnitude view, dims info
- **Used by:** All state/operator creating nodes

### Wigner Viewer
- **Data key:** `wigner_data` or results with `W`/`xvec`/`yvec`
- **What:** 2D contour heatmap (like wigner_plot but interactive in React)
- **Features:** Color scale, axis labels, min/max display
- **Used by:** wigner_function, spin_wigner

### Q Function Viewer
- **Data key:** `q_function_data` or results with `Q`/`xvec`/`yvec`
- **What:** 2D contour heatmap (same as Wigner but for Husimi Q)
- **Used by:** q_function, spin_q_function

### Correlation Viewer
- **Data key:** `correlation_data` or results with `taulist`/`real`/`imag`
- **What:** Line chart — real + imaginary parts vs tau
- **Features:** Real/imag toggle, magnitude view
- **Used by:** correlation_2op_1t/2t, correlation_3op/1t/2t, coherence_g1/g2

### Power Spectrum Viewer
- **Data key:** `spectrum_result` or results with `wlist`/`spectrum`
- **What:** Line chart — S(ω) vs ω
- **Used by:** spectrum, spectrum_fft

### Matrix Data Viewer
- **Data key:** `matrix_data` or results with `data` array
- **What:** Table/grid for numerical arrays, heatmap for 2D
- **Features:** Sortable, searchable, export
- **Used by:** All numpy linalg nodes (eigenvalues, svd, qr, etc.)

### FFT Viewer
- **Data key:** `fft_result` or results with `frequencies`/`magnitudes`/`phases`
- **What:** Dual chart — magnitude spectrum + phase spectrum
- **Used by:** fft, ifft

### Histogram Viewer
- **Data key:** `histogram_data` or results with `counts`/`edges`
- **What:** Bar chart
- **Used by:** histogram

### Floquet Viewer
- **Data key:** `floquet_data` or results with `modes`/`energies`
- **What:** Quasienergy level diagram + mode visualization
- **Used by:** floquet_modes, floquet_states, floquet_decomposition

### Fit Viewer
- **Data key:** `fit_result` or results with `coefficients`/`fitted_data`/`residuals`
- **What:** Scatter plot (data) + line (fit) + residual subplot
- **Used by:** polyfit, iterated_fit

---

## Implementation notes

- Each viewer needs entry in `apps/ui/src/features/viewers/types/viewer-types.ts`
- Detection via `detectKey` matching result keys
- Viewer component in `apps/ui/src/features/viewers/{name}-viewer/components/`
- i18n keys in `packages/i18n/locales/{en,cs}/features/viewers/viewers.json`
- Use Recharts for charts (already installed)
- Dark/light theme support via CSS variables

## Viewer tagging

`ViewDefinition` must be extended with `tags?: string[]` — same system as nodes.
A viewer shows up in the navbar ONLY when:
1. Its `detectKey` matches a key in the simulation results AND
2. The graph contains at least one node with a matching tag (OR viewer is `universal`)

This prevents quantum-only viewers (Bloch, Wigner) from cluttering the navbar when user is building an optics pipeline.

```typescript
// viewer-types.ts — planned update
export interface ViewDefinition {
  id: string
  labelKey: string
  detectKey?: string
  universal?: boolean
  tags?: string[]  // e.g. ['quantum'] — only show when quantum nodes are in graph
}
```

Tag assignments for new viewers:
- Quantum Dynamics Viewer → `tags: ['quantum']`
- Quantum State Viewer → `tags: ['quantum']`
- Wigner Viewer → `tags: ['quantum']`
- Q Function Viewer → `tags: ['quantum']`
- Correlation Viewer → `tags: ['quantum']`
- Power Spectrum Viewer → `tags: ['quantum', 'optics']`
- Matrix Data Viewer → `tags: ['numpy', 'quantum']`
- FFT Viewer → `tags: ['numpy', 'quantum', 'optics']`
- Histogram Viewer → `tags: ['numpy']`
- Floquet Viewer → `tags: ['quantum']`
- Fit Viewer → `tags: ['numpy']`
