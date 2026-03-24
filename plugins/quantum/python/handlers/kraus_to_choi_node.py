from qutip import Qobj, kraus_to_choi
import numpy as np

def handle_kraus_to_choi(params, inputs, request_id):
    kraus_data = inputs.get('kraus_operators', {})
    ops_list = kraus_data.get('operators', [])
    kraus_ops = [_d(op) for op in ops_list]
    result = kraus_to_choi(kraus_ops)
    return {'operator': {'type': 'super-operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
