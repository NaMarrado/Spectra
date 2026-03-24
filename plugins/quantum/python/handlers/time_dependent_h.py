from qutip import Qobj
import numpy as np


def handle_time_dependent_h(params, inputs, request_id):
    h0_data = inputs.get('H0', {})
    h1_data = inputs.get('H1', {})

    drive_type = params.get('drive_type', 'sinusoidal')
    frequency = float(params.get('frequency', 1.0))
    amplitude = float(params.get('amplitude', 1.0))

    H0 = _deserialize_qobj(h0_data)
    H1 = _deserialize_qobj(h1_data)

    if drive_type == 'sinusoidal':
        coeff_str = f'{amplitude}*sin({frequency}*t)'
    elif drive_type == 'gaussian_pulse':
        duration = float(params.get('duration', 1.0))
        center = duration / 2
        sigma = duration / 6
        coeff_str = f'{amplitude}*exp(-((t-{center})**2)/(2*{sigma}**2))'
    elif drive_type == 'linear_ramp':
        duration = float(params.get('duration', 1.0))
        coeff_str = f'{amplitude}*t/{duration}'
    elif drive_type == 'step':
        t_on = float(params.get('duration', 0.5))
        coeff_str = f'{amplitude}*(t>{t_on})'
    else:
        raise ValueError(f'Unknown drive type: {drive_type}')

    return {
        'system': {
            'hamiltonian_dims': H0.dims,
            'hamiltonian_shape': list(H0.shape),
            'hamiltonian_real': np.real(H0.full()).tolist(),
            'hamiltonian_imag': np.imag(H0.full()).tolist(),
            'H1_real': np.real(H1.full()).tolist(),
            'H1_imag': np.imag(H1.full()).tolist(),
            'H1_dims': H1.dims,
            'time_dependent': True,
            'coeff_str': coeff_str,
            'drive_type': drive_type,
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
