import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D
from qutip import Qobj, ket2dm
import numpy as np
import io, base64

def handle_matrix_histogram(params, inputs, request_id):
    state = _deserialize(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    theme = params.get('theme', 'dark')
    bg = '#141418' if theme == 'dark' else '#f0f0f4'
    fg = '#e0e0e0' if theme == 'dark' else '#333333'
    M = np.real(state.full())
    N = M.shape[0]
    fig = plt.figure(figsize=(7, 6), facecolor=bg, dpi=200)
    ax = fig.add_subplot(111, projection='3d')
    ax.set_facecolor(bg)
    xpos, ypos = np.meshgrid(range(N), range(N), indexing='ij')
    xpos = xpos.flatten(); ypos = ypos.flatten()
    zpos = np.zeros_like(xpos)
    dx = dy = 0.8
    dz = M.flatten()
    colors = ['#4a90d9' if v >= 0 else '#d94a4a' for v in dz]
    ax.bar3d(xpos, ypos, zpos, dx, dy, dz, color=colors, alpha=0.8)
    ax.tick_params(colors=fg, labelsize=8)
    buf = io.BytesIO()
    fig.savefig(buf, format='png', bbox_inches='tight', pad_inches=0.15, facecolor=bg)
    plt.close(fig)
    buf.seek(0)
    return {'image': {'base64': base64.b64encode(buf.read()).decode('utf-8'), 'mime': 'image/png'}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
