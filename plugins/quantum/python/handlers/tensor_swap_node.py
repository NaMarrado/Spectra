from qutip import Qobj, tensor_swap
import numpy as np

def handle_tensor_swap(params, inputs, request_id):
    op = _d(inputs.get('operator', {}))
    pairs_str = params.get('pairs', '0,1')
    nums = [int(x.strip()) for x in pairs_str.split(',')]
    pairs = [(nums[i], nums[i+1]) for i in range(0, len(nums)-1, 2)]
    result = tensor_swap(op, *pairs)
    return {'operator': {'type': 'operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
