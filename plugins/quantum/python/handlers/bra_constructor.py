from qutip import Qobj
import numpy as np

def handle_bra_constructor(params, inputs, request_id):
    state_data = inputs.get('state', {})
    real = np.array(state_data.get('data_real', []))
    imag = np.array(state_data.get('data_imag', np.zeros_like(real)))
    ket = Qobj(real + 1j * imag, dims=state_data.get('dims'))
    bra = ket.dag()
    return {'operator': {'type': 'bra', 'dims': bra.dims, 'shape': list(bra.shape), 'data_real': np.real(bra.full()).tolist(), 'data_imag': np.imag(bra.full()).tolist()}}
