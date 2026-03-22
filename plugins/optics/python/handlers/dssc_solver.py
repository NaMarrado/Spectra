import numpy as np

# Constants
q = 1.602e-19       # C
h = 6.626e-34        # J*s
c = 2.998e8          # m/s
k = 1.381e-23        # J/K

# AM1.5G spectral irradiance (W/m2/nm)
AM15G = [
    (300, 0.05), (350, 0.5), (400, 1.2), (450, 1.7), (500, 1.6),
    (550, 1.5), (600, 1.5), (650, 1.4), (700, 1.3), (750, 1.15),
    (800, 1.1), (850, 0.95), (900, 0.9), (950, 0.6), (1000, 0.7),
]


def handle_dssc_solver(params, inputs, request_id):
    dye = inputs.get('dye', {})
    dye_absorption = dye.get('absorption_data', [])

    tio2_thickness_um = float(params.get('tio2_thickness_um', 10))
    injection_efficiency = float(params.get('injection_efficiency', 0.85))
    electrolyte_type = params.get('electrolyte', 'iodide')
    temperature = float(params.get('temperature', 298))
    cell_area_cm2 = float(params.get('cell_area_cm2', 25))

    # Electrolyte redox potential determines Voc
    redox_potentials = {
        'iodide': 0.35,       # I-/I3- standard
        'cobalt': 0.56,       # Co2+/Co3+ higher Voc
        'copper': 0.62,       # Cu+/Cu2+ newer
    }
    E_redox = redox_potentials.get(electrolyte_type, 0.35)

    # TiO2 conduction band ~-0.5V vs NHE
    E_cb = -0.5
    Voc_max = abs(E_cb - E_redox)

    # Beer-Lambert: effective absorption increases with TiO2 thickness
    thickness_factor = 1 - np.exp(-0.3 * tio2_thickness_um)

    # Wavelength range
    wavelengths = np.arange(300, 801, 5)

    # Interpolate dye absorption
    if dye_absorption:
        dye_wl = np.array([d[0] for d in dye_absorption])
        dye_abs = np.array([d[1] for d in dye_absorption])
        absorption = np.interp(wavelengths, dye_wl, dye_abs) * thickness_factor * injection_efficiency
    else:
        absorption = np.zeros_like(wavelengths)

    # AM1.5G interpolation
    am_wl = np.array([d[0] for d in AM15G])
    am_irr = np.array([d[1] for d in AM15G])
    irradiance = np.interp(wavelengths, am_wl, am_irr)

    # Photocurrent calculation
    wl_m = wavelengths * 1e-9
    photon_energy = h * c / wl_m
    photon_flux = irradiance * 1e9 / photon_energy  # photons/m2/s/nm
    absorbed_flux = photon_flux * absorption
    dl = 5e-9  # 5nm steps

    Jsc = q * np.sum(absorbed_flux * dl)  # A/m2

    # DSSC specific: recombination losses
    recombination_factor = 0.75  # typical for DSSC
    Jsc *= recombination_factor

    # Dark saturation current for DSSC (~1e-8 A/m2, much higher than Si)
    J0 = 1e-8 * q * 1e4  # A/m2
    if Jsc > 0:
        Voc = min(Voc_max, (k * temperature / q) * np.log(Jsc / J0 + 1))
    else:
        Voc = 0

    # DSSC fill factor (lower than Si, typically 0.55-0.72)
    if Voc > 0:
        voc_norm = q * Voc / (k * temperature)
        FF = (voc_norm - np.log(voc_norm + 0.72)) / (voc_norm + 1) * 0.85
        FF = max(0.4, min(FF, 0.75))
    else:
        FF = 0.5

    Pin = 1000  # W/m2
    Pmax = Jsc * Voc * FF
    efficiency = Pmax / Pin * 100

    cell_area_m2 = cell_area_cm2 / 10000
    cell_power_mW = Pmax * cell_area_m2 * 1000

    # Cost estimation
    dye_cost = dye.get('cost_czk_per_liter', 10)
    tio2_cost = 5  # CZK per gram, need ~1g per cell
    glass_cost = 20  # CZK per piece (2 microscope slides)
    electrolyte_cost = 15  # CZK
    total_cost = dye_cost + tio2_cost + glass_cost + electrolyte_cost

    # Spectrum data for chart
    spectrum_data = []
    for i, wl in enumerate(wavelengths):
        spectrum_data.append({
            'wavelength': float(wl),
            'absorption': round(float(absorption[i]) * 100, 2),
            'reflection': round(float((1 - absorption[i]) * 100), 2),
        })

    return {
        'dssc': {
            'Jsc_mA_cm2': round(float(Jsc) / 10, 3),
            'Voc_V': round(float(Voc), 4),
            'FF': round(float(FF), 3),
            'efficiency_pct': round(float(efficiency), 2),
            'power_mW_per_cell': round(float(cell_power_mW), 2),
            'power_W_m2': round(float(Pmax), 2),
            'cell_area_cm2': cell_area_cm2,
            'tio2_thickness_um': tio2_thickness_um,
            'electrolyte': electrolyte_type,
            'dye_name': dye.get('name', ''),
            'total_cost_czk': total_cost,
            'cost_per_watt_czk': round(total_cost / max(cell_power_mW / 1000, 0.001), 1),
        },
        'spectrum': spectrum_data[::2],  # every other point for chart
        'electrical': {
            'Jsc_mA_cm2': round(float(Jsc) / 10, 3),
            'Voc_V': round(float(Voc), 4),
            'FF': round(float(FF), 3),
            'efficiency_pct': round(float(efficiency), 2),
            'power_W_m2': round(float(Pmax), 2),
            'power_2m2_panel_W': round(float(Pmax * 2), 1),
        },
    }
