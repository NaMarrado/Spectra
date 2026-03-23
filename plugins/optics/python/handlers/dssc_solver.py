import cupy as cp
import numpy as np


def handle_dssc_solver(params, inputs, request_id):
    dye = inputs.get('dye', {})
    dye_absorption = dye.get('absorption_data', [])

    tio2_thickness_um = float(params.get('tio2_thickness_um', 10))
    injection_efficiency = float(params.get('injection_efficiency', 0.85))
    alpha_per_um = float(params.get('alpha_per_um', 0.35))
    thickness_factor = float(1 - cp.exp(cp.float64(-alpha_per_um * tio2_thickness_um)))

    wavelengths_np = np.arange(300, 801, 5)

    if dye_absorption:
        dye_wl = np.array([d[0] for d in dye_absorption])
        dye_abs = np.array([d[1] for d in dye_absorption])
        abs_np = np.interp(wavelengths_np, dye_wl, dye_abs)

        # GPU: multiply absorption by factors
        abs_gpu = cp.asarray(abs_np) * thickness_factor * injection_efficiency
        absorption = cp.asnumpy(abs_gpu)
    else:
        absorption = np.zeros_like(wavelengths_np)

    spectrum_data = []
    for i, wl in enumerate(wavelengths_np):
        spectrum_data.append({
            'wavelength': float(wl),
            'absorption': round(float(absorption[i]) * 100, 2),
            'reflection': round(float((1 - absorption[i]) * 100), 2),
        })

    return {
        'absorption': {
            'spectrum': spectrum_data,
            'wavelengths': wavelengths_np.tolist(),
            'values': absorption.tolist(),
        },
    }
