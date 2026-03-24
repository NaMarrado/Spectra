from qutip import fdestroy
import numpy as np

def handle_fdestroy(params, inputs, request_id):
    n_sites = int(params.get('n_sites', 2))
    site = int(params.get('site', 0))
    op = fdestroy(n_sites, site)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
