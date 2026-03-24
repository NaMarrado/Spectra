from qutip import rand_kraus_map
import numpy as np

def handle_rand_kraus_map(params, inputs, request_id):
    N = int(params.get('dimensions', 2))
    seed = params.get('seed', None)
    kraus_ops = rand_kraus_map(N, seed=int(seed) if seed is not None else None)
    result = []
    for k in kraus_ops:
        result.append({'dims': k.dims, 'shape': list(k.shape), 'data_real': np.real(k.full()).tolist(), 'data_imag': np.imag(k.full()).tolist()})
    return {'kraus_operators': {'type': 'kraus', 'operators': result, 'num_operators': len(result)}}
