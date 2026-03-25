import numpy as np
from scipy.signal import place_poles

def handle_place_poles_control(params, inputs, request_id):
    A_data = inputs.get('A', {})
    B_data = inputs.get('B', {})

    A = np.array(A_data.get('data', []))
    B = np.array(B_data.get('data', []))

    poles_json = params.get('poles_json', [])
    poles = np.array(poles_json, dtype=complex)

    if A.ndim == 1:
        A = A.reshape(-1, 1)
    if B.ndim == 1:
        B = B.reshape(-1, 1)

    result = place_poles(A, B, poles)

    return {
        'gain_matrix': result.gain_matrix.tolist(),
        'computed_poles': result.computed_poles.tolist(),
        'rtol': float(result.rtol),
        'nb_iter': int(result.nb_iter)
    }
