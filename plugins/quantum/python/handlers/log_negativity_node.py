from qutip import logarithmic_negativity
import numpy as np

def handle_log_negativity(params, inputs, request_id):
    V = np.array(inputs.get('covariance', {}).get('data', []))
    val = logarithmic_negativity(V)
    return {'value': {'log_negativity': float(val)}}
