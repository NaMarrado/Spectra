from qutip import charge
import numpy as np

def handle_charge_operator(params, inputs, request_id):
    Nmax = int(params.get('nmax', 5))
    Nmin = params.get('nmin', None)
    if Nmin is not None:
        Nmin = int(Nmin)
    op = charge(Nmax, Nmin)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
