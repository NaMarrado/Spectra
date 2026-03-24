from qutip import Qobj, operator_to_vector
import numpy as np

def handle_op_to_vector(params, inputs, request_id):
    op = _d(inputs.get('operator', {}))
    result = operator_to_vector(op)
    return {'state': {'type': 'ket', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
