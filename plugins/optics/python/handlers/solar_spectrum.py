import numpy as np


def handle_solar_spectrum(params, inputs, request_id):
    wl_min = float(params.get('wavelength_min', 300))
    wl_max = float(params.get('wavelength_max', 2500))
    num_points = int(params.get('num_points', 200))

    wavelengths = np.linspace(wl_min, wl_max, num_points)

    return {
        'spectrum': {
            'wavelengths': wavelengths.tolist(),
            'type': params.get('standard', 'AM1.5G'),
        }
    }
