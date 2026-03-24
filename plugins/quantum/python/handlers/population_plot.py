import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np
import io
import base64

COLORS = ['#4a90d9', '#d94a4a', '#4ad97a', '#d9d94a', '#d94ad9', '#4ad9d9', '#d9904a', '#904ad9']


def handle_population_plot(params, inputs, request_id):
    dynamics_data = inputs.get('dynamics', {})
    theme = params.get('theme', 'dark')

    bg = '#141418' if theme == 'dark' else '#f0f0f4'
    fg = '#e0e0e0' if theme == 'dark' else '#333333'

    populations = dynamics_data.get('populations', [])
    num_states = dynamics_data.get('num_states', 0)

    times = [p['time'] for p in populations]

    fig, ax = plt.subplots(figsize=(8, 5), facecolor=bg, dpi=200)
    ax.set_facecolor(bg)

    for i in range(num_states):
        key = f'state_{i}'
        values = [p.get(key, 0) for p in populations]
        color = COLORS[i % len(COLORS)]
        ax.plot(times, values, color=color, linewidth=1.5, label=f'|{i}⟩')

    ax.set_xlabel('Time', color=fg, fontsize=12)
    ax.set_ylabel('Population', color=fg, fontsize=12)
    ax.tick_params(colors=fg, labelsize=9)
    ax.legend(facecolor=bg, edgecolor='#444', labelcolor=fg, fontsize=9)
    for spine in ax.spines.values():
        spine.set_color('#444')
    ax.grid(True, alpha=0.2, color=fg)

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
