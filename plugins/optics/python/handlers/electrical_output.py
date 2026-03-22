import numpy as np

# Constants
q = 1.602e-19       # electron charge (C)
h = 6.626e-34       # Planck constant (J*s)
c = 2.998e8          # speed of light (m/s)
k = 1.381e-23        # Boltzmann constant (J/K)
T = 300              # temperature (K)

# AM1.5G approximate spectral irradiance (W/m2/nm) at key wavelengths
AM15G_DATA = [
    (300, 0.05), (350, 0.5), (400, 1.2), (450, 1.7), (500, 1.6),
    (550, 1.5), (600, 1.5), (650, 1.4), (700, 1.3), (750, 1.15),
    (800, 1.1), (850, 0.95), (900, 0.9), (950, 0.6), (1000, 0.7),
    (1050, 0.6), (1100, 0.5), (1150, 0.2), (1200, 0.4),
]


def handle_electrical_output(params, inputs, request_id):
    absorption_data = inputs.get('absorption', {})
    spectrum_data = absorption_data.get('spectrum', [])

    if not spectrum_data:
        return {'electrical': {'error': 'No absorption data'}}

    bandgap_eV = float(params.get('bandgap_eV', 1.12))
    temperature = float(params.get('temperature', 300))

    wavelengths = np.array([d['wavelength'] for d in spectrum_data])
    absorptance = np.array([d['absorption'] / 100.0 for d in spectrum_data])

    am15g_wl = np.array([d[0] for d in AM15G_DATA])
    am15g_irr = np.array([d[1] for d in AM15G_DATA])
    irradiance = np.interp(wavelengths, am15g_wl, am15g_irr)

    wl_m = wavelengths * 1e-9
    photon_energy = h * c / wl_m

    bandgap_J = bandgap_eV * q
    below_bandgap = photon_energy < bandgap_J
    absorptance_effective = absorptance.copy()
    absorptance_effective[below_bandgap] = 0

    photon_flux = irradiance * 1e9 / photon_energy
    absorbed_flux = photon_flux * absorptance_effective

    dl = np.gradient(wavelengths) * 1e-9
    Jsc = q * np.sum(absorbed_flux * dl)

    J0 = 1e-12 * q
    if Jsc > 0:
        Voc = (k * temperature / q) * np.log(Jsc / J0 + 1)
    else:
        Voc = 0

    voc_norm = q * Voc / (k * temperature)
    if voc_norm > 1:
        FF = (voc_norm - np.log(voc_norm + 0.72)) / (voc_norm + 1)
    else:
        FF = 0.25

    Pmax = Jsc * Voc * FF
    Pin = 1000
    efficiency = (Pmax / Pin) * 100 if Pin > 0 else 0

    power_per_m2 = Pmax
    power_2m2_panel = Pmax * 2

    return {
        'electrical': {
            'Jsc_A_m2': round(float(Jsc), 4),
            'Jsc_mA_cm2': round(float(Jsc) / 10, 2),
            'Voc_V': round(float(Voc), 4),
            'FF': round(float(FF), 4),
            'efficiency_pct': round(float(efficiency), 2),
            'power_W_m2': round(float(power_per_m2), 2),
            'power_2m2_panel_W': round(float(power_2m2_panel), 1),
            'bandgap_eV': bandgap_eV,
            'temperature_K': temperature,
        }
    }
