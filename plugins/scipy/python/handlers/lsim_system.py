import numpy as np
from scipy.signal import lsim, TransferFunction

def handle_lsim_system(params, inputs, request_id):
    num_data = inputs.get('system_num', {})
    den_data = inputs.get('system_den', {})
    u_data = inputs.get('u', {})

    num = np.array(num_data.get('data', []))
    den = np.array(den_data.get('data', []))
    u = np.array(u_data.get('data', []))

    t_end = params.get('t_end', 1)
    num_points = params.get('num_points', 200)

    t = np.linspace(0, t_end, num_points)
    system = TransferFunction(num, den)

    tout, yout, xout = lsim(system, u, t)

    return {
        'tout': tout.tolist(),
        'yout': yout.tolist(),
        'xout': xout.tolist()
    }
