import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from qutip import Qobj, ket2dm
import numpy as np
import io
import base64


def handle_hinton_plot(params, inputs, request_id):
    state_data = inputs.get('state', {})
    theme = params.get('theme', 'dark')

    bg = '#141418' if theme == 'dark' else '#f0f0f4'

    state = _deserialize_qobj(state_data)
    if state.isket:
        state = ket2dm(state)

    fig, ax = plt.subplots(figsize=(7, 6), facecolor=bg, dpi=200)
    ax.set_facecolor(bg)

    matrix = state.full()
    N = matrix.shape[0]
    max_val = np.max(np.abs(matrix))

    for i in range(N):
        for j in range(N):
            val = np.real(matrix[i, j])
            size = abs(val) / max_val if max_val > 0 else 0
            color = '#4a90d9' if val >= 0 else '#d94a4a'
            rect = plt.Rectangle((j - size / 2, N - 1 - i - size / 2), size, size, facecolor=color, edgecolor='none')
            ax.add_patch(rect)

    ax.set_xlim(-0.5, N - 0.5)
    ax.set_ylim(-0.5, N - 0.5)
    ax.set_aspect('equal')
    ax.tick_params(colors='#888', labelsize=9)

    buf = io.BytesIO()
    fig.savefig(buf, format='png', bbox_inches='tight', pad_inches=0.15, facecolor=bg)
    plt.close(fig)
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
