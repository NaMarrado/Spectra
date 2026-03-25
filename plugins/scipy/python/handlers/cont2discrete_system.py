import numpy as np
from scipy.signal import cont2discrete

def handle_cont2discrete_system(params, inputs, request_id):
    A_data = inputs.get('system_A', {})
    B_data = inputs.get('system_B', {})
    C_data = inputs.get('system_C', {})
    D_data = inputs.get('system_D', {})

    A = np.array(A_data.get('data', []))
    B = np.array(B_data.get('data', []))
    C = np.array(C_data.get('data', []))
    D = np.array(D_data.get('data', []))

    dt = params.get('dt', 0.01)
    method = params.get('method', 'zoh')

    Ad, Bd, Cd, Dd, _ = cont2discrete((A, B, C, D), dt, method=method)

    return {
        'Ad': Ad.tolist(),
        'Bd': Bd.tolist(),
        'Cd': Cd.tolist(),
        'Dd': Dd.tolist(),
        'dt': float(dt)
    }
