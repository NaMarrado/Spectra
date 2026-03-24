from qutip import destroy, create, num, sigmax, sigmay, sigmaz, sigmap, sigmam, qeye, tensor, jmat
import numpy as np


def handle_hamiltonian_preset(params, inputs, request_id):
    preset = params.get('preset', 'harmonic_oscillator')
    N = int(params.get('dimensions', 20))
    omega = float(params.get('omega', 1.0))

    if preset == 'harmonic_oscillator':
        a = destroy(N)
        H = omega * a.dag() * a

    elif preset == 'jaynes_cummings':
        g = float(params.get('coupling_g', 0.1))
        omega_a = float(params.get('omega_atom', 1.0))
        a = destroy(N)
        sm = sigmam()
        H = omega * tensor(a.dag() * a, qeye(2)) + omega_a / 2 * tensor(qeye(N), sigmaz()) + g * (tensor(a.dag(), sm) + tensor(a, sm.dag()))

    elif preset == 'spin_chain':
        chain_length = int(params.get('chain_length', 5))
        J = float(params.get('coupling_g', 1.0))
        H_list = []
        for i in range(chain_length - 1):
            ops_x = [qeye(2)] * chain_length
            ops_y = [qeye(2)] * chain_length
            ops_z = [qeye(2)] * chain_length
            ops_x[i] = sigmax(); ops_x[i + 1] = sigmax()
            ops_y[i] = sigmay(); ops_y[i + 1] = sigmay()
            ops_z[i] = sigmaz(); ops_z[i + 1] = sigmaz()
            H_list.append(J * (tensor(*ops_x) + tensor(*ops_y) + tensor(*ops_z)))
        H = sum(H_list)

    elif preset == 'driven_qubit':
        drive = float(params.get('drive_amplitude', 0.5))
        H = omega / 2 * sigmaz() + drive * sigmax()

    else:
        raise ValueError(f'Unknown preset: {preset}')

    return {
        'hamiltonian': {
            'type': 'operator',
            'dims': H.dims,
            'shape': list(H.shape),
            'data_real': np.real(H.full()).tolist(),
            'data_imag': np.imag(H.full()).tolist(),
            'preset': preset,
        },
        'system': {
            'hamiltonian_dims': H.dims,
            'hamiltonian_shape': list(H.shape),
            'hamiltonian_real': np.real(H.full()).tolist(),
            'hamiltonian_imag': np.imag(H.full()).tolist(),
            'preset': preset,
        }
    }
