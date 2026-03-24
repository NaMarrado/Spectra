from qutip import Qobj, commutator
import numpy as np

def handle_commutator(params, inputs, request_id):
    A = _deserialize(inputs.get('operator_a', {}))
    B = _deserialize(inputs.get('operator_b', {}))
    kind = params.get('kind', 'normal')
    result = commutator(A, B, kind=kind)
    return {'operator': {'type': 'operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
