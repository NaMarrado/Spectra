from qutip import Qobj, entropy_relative, ket2dm
import numpy as np

def handle_entropy_relative(params, inputs, request_id):
    rho = _deserialize(inputs.get('state_a', {}))
    sigma = _deserialize(inputs.get('state_b', {}))
    if rho.isket: rho = ket2dm(rho)
    if sigma.isket: sigma = ket2dm(sigma)
    val = entropy_relative(rho, sigma)
    return {'entropy': {'value': float(val), 'type': 'relative'}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
