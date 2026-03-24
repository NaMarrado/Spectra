from qutip import Qobj, identity, sigmax
from qutip_qtrl.pulseoptim import optimize_pulse_unitary
import numpy as np


def handle_crab(params, inputs, request_id):
    h_drift_data = inputs.get('H_drift', {})
    h_target_data = inputs.get('target_unitary', {})

    H_d = _deserialize_qobj(h_drift_data)
    U_targ = _deserialize_qobj(h_target_data)

    num_coeffs = int(params.get('num_coefficients', 5))
    total_time = float(params.get('total_time', 10.0))
    max_iter = int(params.get('max_iterations', 500))
    time_steps = int(params.get('time_steps', 100))

    H_c = []
    for key, val in sorted(inputs.items()):
        if key.startswith('in_') and val and 'data_real' in val:
            H_c.append(_deserialize_qobj(val))

    if not H_c:
        N = H_d.shape[0]
        H_c = [sigmax()] if N == 2 else [identity(N)]

    N = H_d.shape[0]
    U_0 = identity(N)

    result = optimize_pulse_unitary(
        H_d, H_c, U_0, U_targ,
        num_tslots=time_steps,
        evo_time=total_time,
        max_iter=max_iter,
        alg='CRAB',
        alg_params={'num_coeffs': num_coeffs},
        fid_err_targ=1e-10,
    )

    tlist = np.linspace(0, total_time, time_steps)
    pulses = []
    for t_idx in range(time_steps):
        point = {'time': float(tlist[t_idx])}
        for c_idx in range(len(H_c)):
            point[f'control_{c_idx}'] = float(result.final_amps[t_idx, c_idx]) if c_idx < result.final_amps.shape[1] else 0.0
        pulses.append(point)

    return {
        'control_pulses': {
            'type': 'crab',
            'pulses': pulses,
            'fidelity_error': float(result.fid_err),
            'num_iterations': result.num_iter,
            'num_controls': len(H_c),
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
