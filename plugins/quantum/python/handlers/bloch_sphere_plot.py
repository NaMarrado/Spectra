import matplotlib
matplotlib.use('Agg')
from qutip import Qobj, Bloch, ket2dm, expect, sigmax, sigmay, sigmaz
import numpy as np
import io
import base64


def handle_bloch_sphere_plot(params, inputs, request_id):
    state_data = inputs.get('state', {})
    dynamics_data = inputs.get('dynamics', {})
    theme = params.get('theme', 'dark')

    bg = '#141418' if theme == 'dark' else '#f0f0f4'
    fg = '#e0e0e0' if theme == 'dark' else '#333333'

    b = Bloch()
    b.fig = matplotlib.pyplot.figure(figsize=(6, 6), facecolor=bg)
    b.axes = b.fig.add_subplot(111, projection='3d')
    b.axes.set_facecolor(bg)
    b.font_color = fg
    b.frame_color = fg
    b.frame_alpha = 0.3

    if dynamics_data and 'populations' in dynamics_data:
        pops = dynamics_data['populations']
        if dynamics_data.get('num_states', 0) == 2:
            xs, ys, zs = [], [], []
            for p in pops:
                s0 = p.get('state_0', 0)
                s1 = p.get('state_1', 0)
                zs.append(s0 - s1)
                xs.append(0.0)
                ys.append(0.0)
            b.add_points([xs, ys, zs])
    elif state_data and 'data_real' in state_data:
        state = _deserialize_qobj(state_data)
        if state.isket:
            state = ket2dm(state)
        x = float(np.real(expect(sigmax(), state)))
        y = float(np.real(expect(sigmay(), state)))
        z = float(np.real(expect(sigmaz(), state)))
        b.add_points([[x], [y], [z]])

    buf = io.BytesIO()
    b.fig.savefig(buf, format='png', bbox_inches='tight', pad_inches=0.15, facecolor=bg, dpi=200)
    matplotlib.pyplot.close(b.fig)
    buf.seek(0)

    return {
        'image': {
            'base64': base64.b64encode(buf.read()).decode('utf-8'),
            'mime': 'image/png',
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', []))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
