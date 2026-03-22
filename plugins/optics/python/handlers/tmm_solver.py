import numpy as np
from tmm import coh_tmm


def interpolate_nk(n_data, k_data, wavelengths):
    wl_n = np.array([p[0] for p in n_data])
    val_n = np.array([p[1] for p in n_data])
    wl_k = np.array([p[0] for p in k_data])
    val_k = np.array([p[1] for p in k_data])

    n_interp = np.interp(wavelengths, wl_n, val_n)
    k_interp = np.interp(wavelengths, wl_k, val_k)

    return n_interp + 1j * k_interp


def handle_tmm_solver(params, inputs, request_id):
    spectrum_data = inputs.get('spectrum', {})
    stack_data = inputs.get('stack', {})

    wavelengths = np.array(spectrum_data.get('wavelengths', np.linspace(300, 2500, 200).tolist()))
    layers = stack_data.get('layers', [])
    angle_deg = float(params.get('angle', 0))
    polarization = params.get('polarization', 'unpolarized')

    angle_rad = np.deg2rad(angle_deg)

    absorption_list = []
    reflection_list = []

    for wl in wavelengths:
        d_list = [np.inf]
        n_list = [1.0]

        for layer in layers:
            mat = layer.get('material', {})
            n_data = mat.get('n_data', [[300, 1.5], [2500, 1.5]])
            k_data = mat.get('k_data', [[300, 0.0], [2500, 0.0]])

            nk = interpolate_nk(n_data, k_data, [wl])[0]
            n_list.append(nk)
            d_list.append(layer.get('thickness_nm', 100))

        n_list.append(1.0)
        d_list.append(np.inf)

        if polarization == 'unpolarized':
            res_s = coh_tmm('s', n_list, d_list, angle_rad, wl)
            res_p = coh_tmm('p', n_list, d_list, angle_rad, wl)
            R = (res_s['R'] + res_p['R']) / 2
            T = (res_s['T'] + res_p['T']) / 2
        else:
            pol = 's' if polarization == 's' else 'p'
            res = coh_tmm(pol, n_list, d_list, angle_rad, wl)
            R = res['R']
            T = res['T']

        A = 1 - R - T
        absorption_list.append(max(0, A))
        reflection_list.append(max(0, R))

    result_data = []
    for i, wl in enumerate(wavelengths):
        result_data.append({
            'wavelength': round(float(wl), 1),
            'absorption': round(float(absorption_list[i]) * 100, 2),
            'reflection': round(float(reflection_list[i]) * 100, 2),
        })

    return {
        'absorption': {
            'wavelengths': wavelengths.tolist(),
            'values': absorption_list,
            'spectrum': result_data,
        },
        'reflection': {
            'wavelengths': wavelengths.tolist(),
            'values': reflection_list,
        },
    }
