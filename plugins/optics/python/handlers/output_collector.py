DETECTORS = {
    "spectrum": lambda v: isinstance(v, list) and len(v) > 0 and isinstance(v[0], dict) and "wavelength" in v[0],
    "electrical": lambda v: isinstance(v, dict) and "efficiency_pct" in v and "power_W_m2" in v,
    "profitability": lambda v: isinstance(v, dict) and "lifetime_profit" in v and "total_upfront" in v,
    "cost": lambda v: isinstance(v, dict) and "yearly_revenue" in v and "currency" in v and "lifetime_profit" not in v,
    "image": lambda v: isinstance(v, dict) and "base64" in v and "mime" in v,
    "dynamics": lambda v: isinstance(v, dict) and "populations" in v and "num_states" in v,
    "wigner": lambda v: isinstance(v, dict) and "W" in v and "xvec" in v,
    "q_function": lambda v: isinstance(v, dict) and "Q" in v and "xvec" in v,
    "correlation": lambda v: isinstance(v, dict) and "taulist" in v and "real" in v,
    "spectrum_result": lambda v: isinstance(v, dict) and "wlist" in v and "spectrum" in v,
    "histogram": lambda v: isinstance(v, dict) and "counts" in v and "edges" in v,
    "floquet": lambda v: isinstance(v, dict) and "energies" in v and ("modes" in v or "T" in v),
    "fit": lambda v: isinstance(v, dict) and "fitted_data" in v and "r_squared" in v,
    "fft_data": lambda v: isinstance(v, dict) and "frequencies" in v and "magnitudes" in v,
    "matrix_result": lambda v: isinstance(v, dict) and "data" in v and "shape" in v,
    "quantum_state": lambda v: isinstance(v, dict) and "data_real" in v and "dims" in v and "type" in v,
    "concentration": lambda v: isinstance(v, list) and len(v) > 0 and isinstance(v[0], dict) and "time" in v[0],
    "thermodynamics": lambda v: isinstance(v, dict) and "delta_H_kJ" in v and "K_equilibrium" in v,
    "molecule": lambda v: isinstance(v, dict) and "molar_mass" in v and ("formula" in v or "name" in v),
    "reaction": lambda v: isinstance(v, dict) and "reactants" in v and "products" in v,
}


def detect_type(value):
    for name, check in DETECTORS.items():
        try:
            if check(value):
                return name
        except Exception:
            pass
    return None


def handle_output_collector(params, inputs, request_id):
    result = {}

    for input_key, value in inputs.items():
        if value is None:
            continue

        detected = detect_type(value)
        if detected:
            if detected == "spectrum":
                result.setdefault("spectrum", []).extend(value)
            else:
                result[detected] = value
            continue

        if isinstance(value, dict):
            for sub_key, sub_val in value.items():
                sub_detected = detect_type(sub_val)
                if sub_detected:
                    if sub_detected == "spectrum":
                        result.setdefault("spectrum", []).extend(sub_val)
                    else:
                        result[sub_detected] = sub_val

    return result
