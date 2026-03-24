from qutip import Qobj, expand_operator
import numpy as np

def handle_expand_operator(params, inputs, request_id):
    op = _deserialize(inputs.get('operator', {}))
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    targets = int(params.get('targets', 0))
    result = expand_operator(op, dims, targets)
    return {'operator': {'type': 'operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
