from qutip import Qobj, to_kraus
import numpy as np

def handle_to_kraus(params, inputs, request_id):
    op = _deserialize(inputs.get('operator', {}))
    kraus_ops = to_kraus(op)
    result = []
    for k in kraus_ops:
        result.append({'dims': k.dims, 'shape': list(k.shape), 'data_real': np.real(k.full()).tolist(), 'data_imag': np.imag(k.full()).tolist()})
    return {'kraus_operators': {'type': 'kraus', 'operators': result, 'num_operators': len(result)}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
