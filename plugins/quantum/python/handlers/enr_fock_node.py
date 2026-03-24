from qutip import enr_fock
import numpy as np

def handle_enr_fock(params, inputs, request_id):
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    excitations = int(params.get('excitations', 2))
    state_str = params.get('state', '1,0')
    state = [int(x.strip()) for x in state_str.split(',')]
    result = enr_fock(dims, excitations, state)
    return {'state': {'type': 'ket', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}
