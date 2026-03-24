from qutip import Qobj, subsystem_apply
import numpy as np

def handle_subsystem_apply(params, inputs, request_id):
    state = _d(inputs.get('state', {}))
    channel = _d(inputs.get('channel', {}))
    mask_str = params.get('mask', '1,0')
    mask = [bool(int(x.strip())) for x in mask_str.split(',')]
    result = subsystem_apply(state, channel, mask)
    return {'state': {'type': 'dm', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
