import numpy as np
from scipy.signal import step, TransferFunction

def handle_step_response(params, inputs, request_id):
    num_data = inputs.get('system_num', {})
    den_data = inputs.get('system_den', {})

    num = np.array(num_data.get('data', []))
    den = np.array(den_data.get('data', []))

    t_end = params.get('t_end', 1)
    num_points = params.get('num_points', 200)

    t = np.linspace(0, t_end, num_points)
    system = TransferFunction(num, den)

    t_out, y = step(system, T=t)

    return {
        't': t_out.tolist(),
        'response': y.tolist()
    }
