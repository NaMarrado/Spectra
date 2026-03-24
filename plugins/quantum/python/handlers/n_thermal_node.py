from qutip import n_thermal

def handle_n_thermal(params, inputs, request_id):
    w = float(params.get('frequency', 1.0))
    w_th = float(params.get('thermal_frequency', 1.0))
    val = n_thermal(w, w_th)
    return {'value': {'n_thermal': float(val)}}
