import numpy as np
from scipy.signal import czt

def handle_czt_signal(params, inputs, request_id):
    data_input = inputs.get('data', {})

    x = np.array(data_input.get('data', []))

    m = params.get('m', None)
    w = params.get('w', None)
    a = params.get('a', None)

    if m == 0 or not m:
        m = None
    if w == 0 or not w:
        w = None
    if a == 0 or not a:
        a = None

    X = czt(x, m=m, w=w, a=a)

    return {
        'data_real': np.real(X).tolist(),
        'data_imag': np.imag(X).tolist(),
        'shape': list(X.shape)
    }
