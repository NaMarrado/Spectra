import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
import io
import base64


def handle_wigner_plot(params, inputs, request_id):
    wigner_data = inputs.get('wigner', {})
    theme = params.get('theme', 'dark')

    bg = '#141418' if theme == 'dark' else '#f0f0f4'
    fg = '#e0e0e0' if theme == 'dark' else '#333333'

    xvec = np.array(wigner_data['xvec'])
    yvec = np.array(wigner_data['yvec'])
    W = np.array(wigner_data['W'])

    fig, ax = plt.subplots(figsize=(7, 6), facecolor=bg, dpi=200)
    ax.set_facecolor(bg)

    wlim = max(abs(W.min()), abs(W.max()))
    cf = ax.contourf(xvec, yvec, W, 100, cmap='RdBu_r', vmin=-wlim, vmax=wlim)

    cbar = fig.colorbar(cf, ax=ax)
    cbar.ax.yaxis.set_tick_params(color=fg)
    cbar.ax.tick_params(labelcolor=fg, labelsize=9)
    cbar.set_label('W(x, p)', color=fg, fontsize=11)

    ax.set_xlabel('x', color=fg, fontsize=12)
    ax.set_ylabel('p', color=fg, fontsize=12)
    ax.tick_params(colors=fg, labelsize=9)
    for spine in ax.spines.values():
        spine.set_color(fg)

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
