from qutip import Qobj, sigmax, sigmay, sigmaz, ket2dm, basis
import numpy as np


def handle_measurement(params, inputs, request_id):
    state_data = inputs.get('state', {})
    measure_basis = params.get('basis', 'computational')
    num_shots = int(params.get('num_shots', 1000))

    state = _deserialize_qobj(state_data)
    if state.isket:
        dm = ket2dm(state)
    else:
        dm = state

    N = dm.shape[0]
    probs = np.real(np.diag(dm.full()))
    probs = np.abs(probs)
    probs = probs / probs.sum()

    rng = np.random.default_rng()
    outcomes = rng.choice(N, size=num_shots, p=probs)
    counts = {str(i): int(np.sum(outcomes == i)) for i in range(N)}

    return {
        'result': {
            'probabilities': {str(i): float(probs[i]) for i in range(N)},
            'counts': counts,
            'num_shots': num_shots,
            'basis': measure_basis,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
