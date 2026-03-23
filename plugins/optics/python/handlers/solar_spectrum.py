import numpy as np
from solcore.light_source import LightSource


STANDARD_MAP = {
    'AM1.5G': 'AM1.5g',
    'AM1.5D': 'AM1.5d',
    'AM0': 'AM0',
}


def handle_solar_spectrum(params, inputs, request_id):
    wl_min = float(params.get('wavelength_min', 300))
    wl_max = float(params.get('wavelength_max', 2500))
    num_points = int(params.get('num_points', 200))
    standard = params.get('standard', 'AM1.5G')

    wavelengths_nm = np.linspace(wl_min, wl_max, num_points)
    wavelengths_m = wavelengths_nm * 1e-9

    version = STANDARD_MAP.get(standard, 'AM1.5g')
    light = LightSource(source_type='standard', version=version,
                        x=wavelengths_m, output_units='photon_flux_per_m')
    spectrum = light.spectrum(x=wavelengths_m)
    photon_flux = spectrum[1]

    return {
        'spectrum': {
            'wavelengths': wavelengths_nm.tolist(),
            'photon_flux': photon_flux.tolist(),
            'type': standard,
        }
    }
