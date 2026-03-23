import numpy as np
from solcore.solar_cell import SolarCell
from solcore.solar_cell_solver import solar_cell_solver
from solcore.structure import Junction
from solcore.light_source import LightSource


def handle_electrical_output(params, inputs, request_id):
    absorption_data = inputs.get('absorption', {})
    spectrum_data = absorption_data.get('spectrum', [])

    if not spectrum_data:
        raise ValueError('No absorption spectrum data provided')

    bandgap_eV = float(params.get('bandgap_eV', 1.12))

    temperature = float(params.get('temperature', 300))

    wavelengths_nm = np.array([d['wavelength'] for d in spectrum_data])
    absorptance = np.array([d['absorption'] / 100.0 for d in spectrum_data])
    wavelengths_m = wavelengths_nm * 1e-9

    light = LightSource(source_type='standard', version='AM1.5g',
                        x=wavelengths_m, output_units='photon_flux_per_m')

    junction = Junction(kind='DB', Eg=bandgap_eV, A=1, R=0, n=1)
    cell = SolarCell([junction])

    from solcore.interpolate import interp1d
    junction.eqe = interp1d(wavelengths_m, absorptance, bounds_error=False, fill_value=0)

    voltages = np.linspace(0, bandgap_eV * 0.95, 300)

    solar_cell_solver(cell, 'iv',
        user_options={
            'light_source': light,
            'wavelength': wavelengths_m,
            'T_ambient': temperature,
            'T': temperature,
            'db_mode': 'boltzmann',
            'voltages': voltages,
            'internal_voltages': voltages,
            'light_iv': light,
        })

    iv_curve = cell[0].iv(voltages)
    current = -iv_curve
    power = voltages * current

    Jsc = float(current[0])
    max_power_idx = int(np.argmax(power))
    Pmax = float(power[max_power_idx])
    Vmpp = float(voltages[max_power_idx])

    positive_current = current > 0
    if np.any(positive_current) and not np.all(positive_current):
        sign_changes = np.where(np.diff(np.sign(iv_curve)))[0]
        if len(sign_changes) > 0:
            idx = sign_changes[0]
            Voc = float(np.interp(0, [float(iv_curve[idx+1]), float(iv_curve[idx])],
                                     [float(voltages[idx+1]), float(voltages[idx])]))
        else:
            Voc = float(voltages[np.argmin(np.abs(iv_curve))])
    else:
        Voc = float(voltages[np.argmin(np.abs(iv_curve))])

    FF = Pmax / (Jsc * Voc) if Jsc > 0 and Voc > 0 else 0
    efficiency = Pmax / 1000.0 * 100

    return {
        'electrical': {
            'Jsc_A_m2': round(Jsc, 4),
            'Jsc_mA_cm2': round(Jsc / 10, 2),
            'Voc_V': round(Voc, 4),
            'FF': round(FF, 4),
            'efficiency_pct': round(efficiency, 2),
            'power_W_m2': round(Pmax, 2),
            'power_2m2_panel_W': round(Pmax * 2, 1),
            'bandgap_eV': bandgap_eV,
            'temperature_K': temperature,
        }
    }
