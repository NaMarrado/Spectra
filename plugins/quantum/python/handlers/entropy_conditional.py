from qutip import Qobj, entropy_conditional, ket2dm
import numpy as np

def handle_entropy_conditional(params, inputs, request_id):
    state = _deserialize(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    sel_b = [int(x.strip()) for x in params.get('subsystem_b', '1').split(',')]
    val = entropy_conditional(state, sel_b)
    return {'entropy': {'value': float(val), 'type': 'conditional'}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
