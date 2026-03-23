import numpy as np
import cupy as cp
from src.gpu.batch_tmm import batch_coh_tmm
from tmm import coh_tmm

# GPU is faster above this threshold, CPU below (measured on RTX 4060)
GPU_THRESHOLD = 200


def handle_tmm_solver(params, inputs, request_id):
    spectrum_data = inputs.get('spectrum', {})
    stack_data = inputs.get('stack', {})

    wavelengths = np.array(spectrum_data.get('wavelengths', np.linspace(300, 2500, 200).tolist()))
    layers = stack_data.get('layers', [])
    angle_deg = float(params.get('angle', 0))
    polarization = params.get('polarization', 'unpolarized')

    angle_rad = float(np.deg2rad(angle_deg))
    N_wl = len(wavelengths)

    # Build n_list and d_list for all layers + air boundaries
    # n_list shape: (N_layers, N_wl) complex
    # d_list shape: (N_layers,) float
    d_list = [np.inf]
    n_layers = [np.ones(N_wl, dtype=complex)]  # air top

    for layer in layers:
        mat = layer.get('material', {})
        n_data = mat.get('n_data', [])
        k_data = mat.get('k_data', [])

        wl_n = np.array([p[0] for p in n_data])
        val_n = np.array([p[1] for p in n_data])
        wl_k = np.array([p[0] for p in k_data])
        val_k = np.array([p[1] for p in k_data])

        n_interp = np.interp(wavelengths, wl_n, val_n)
        k_interp = np.interp(wavelengths, wl_k, val_k)
        nk = n_interp + 1j * k_interp

        n_layers.append(nk)
        d_list.append(layer.get('thickness_nm', 100))

    n_layers.append(np.ones(N_wl, dtype=complex))  # air bottom
    d_list.append(np.inf)

    n_array = np.stack(n_layers)  # (N_layers, N_wl)
    d_array = np.array(d_list)

    if N_wl >= GPU_THRESHOLD:
        # GPU path — batch all wavelengths via cuBLAS
        wl_gpu = cp.asarray(wavelengths)
        if polarization == 'unpolarized':
            R_s, T_s = batch_coh_tmm('s', n_array, d_array, angle_rad, wl_gpu)
            R_p, T_p = batch_coh_tmm('p', n_array, d_array, angle_rad, wl_gpu)
            R = cp.asnumpy((R_s + R_p) / 2)
            T = cp.asnumpy((T_s + T_p) / 2)
        else:
            pol = 's' if polarization == 's' else 'p'
            R_gpu, T_gpu = batch_coh_tmm(pol, n_array, d_array, angle_rad, wl_gpu)
            R = cp.asnumpy(R_gpu)
            T = cp.asnumpy(T_gpu)
    else:
        # CPU path — tmm library, faster for small N
        R = np.zeros(N_wl)
        T = np.zeros(N_wl)
        for i, wl in enumerate(wavelengths):
            n_list_cpu = [complex(n_array[j, i]) for j in range(n_array.shape[0])]
            if polarization == 'unpolarized':
                res_s = coh_tmm('s', n_list_cpu, d_array.tolist(), angle_rad, wl)
                res_p = coh_tmm('p', n_list_cpu, d_array.tolist(), angle_rad, wl)
                R[i] = (res_s['R'] + res_p['R']) / 2
                T[i] = (res_s['T'] + res_p['T']) / 2
            else:
                pol = 's' if polarization == 's' else 'p'
                res = coh_tmm(pol, n_list_cpu, d_array.tolist(), angle_rad, wl)
                R[i] = res['R']
                T[i] = res['T']

    A = 1 - R - T

    result_data = []
    for i, wl in enumerate(wavelengths):
        result_data.append({
            'wavelength': round(float(wl), 1),
            'absorption': round(float(A[i]) * 100, 2),
            'reflection': round(float(R[i]) * 100, 2),
        })

    return {
        'absorption': {
            'wavelengths': wavelengths.tolist(),
            'values': A.tolist(),
            'spectrum': result_data,
        },
        'reflection': {
            'wavelengths': wavelengths.tolist(),
            'values': R.tolist(),
        },
    }
