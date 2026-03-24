from qutip import Qobj, destroy, num, sigmam, sigmap, sigmaz, qeye
import numpy as np


def handle_collapse_operators(params, inputs, request_id):
    op_data = inputs.get('operator', {})
    rate = float(params.get('rate', 1.0))
    collapse_type = params.get('type', 'custom')

    if collapse_type == 'custom':
        op = _deserialize_qobj(op_data)
        c_op = np.sqrt(rate) * op
    elif collapse_type == 'decay':
        N = int(params.get('dimensions', 20))
        c_op = np.sqrt(rate) * destroy(N)
    elif collapse_type == 'dephasing':
        N = int(params.get('dimensions', 2))
        if N == 2:
            c_op = np.sqrt(rate) * sigmaz()
        else:
            c_op = np.sqrt(rate) * num(N)
    elif collapse_type == 'thermal_excitation':
        N = int(params.get('dimensions', 20))
        n_th = float(params.get('thermal_photons', 0.1))
        c_op = np.sqrt(rate * n_th) * destroy(N).dag()
    elif collapse_type == 'thermal_relaxation':
        N = int(params.get('dimensions', 20))
        n_th = float(params.get('thermal_photons', 0.1))
        c_op = np.sqrt(rate * (1 + n_th)) * destroy(N)
    else:
        raise ValueError(f'Unknown collapse type: {collapse_type}')

    return {
        'collapse_op': {
            'type': 'operator',
            'dims': c_op.dims,
            'shape': list(c_op.shape),
            'data_real': np.real(c_op.full()).tolist(),
            'data_imag': np.imag(c_op.full()).tolist(),
            'collapse_type': collapse_type,
            'rate': rate,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
