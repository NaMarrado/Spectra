import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np
import io
import base64

MATERIAL_COLORS = {
    'Air': '#87CEEB', 'Si': '#4a4a6a', 'SiO2': '#c8d8e8', 'TiO2': '#e8e8f0',
    'Au': '#FFD700', 'Ag': '#C0C0C0', 'PbS': '#2d2d3d', 'CdSe': '#cc5500',
    'Bi2Te3': '#556B7A', 'Al2O3': '#f0e8d8', 'ITO': '#b8d8b8',
}

THEMES = {
    'dark': {'bg': '#141418', 'border': '#444450', 'air_bg': '#2a4a5a', 'air_text': '#a0d0e8', 'label': '#888'},
    'light': {'bg': '#f0f0f4', 'border': '#c0c0cc', 'air_bg': '#d0e8f0', 'air_text': '#3a6a7a', 'label': '#666'},
}

MATERIAL_NAMES_CS = {
    'Silicon': 'Křemík', 'Silicon Dioxide': 'Oxid křemičitý', 'Titanium Dioxide': 'Oxid titaničitý',
    'Gold': 'Zlato', 'Silver': 'Stříbro', 'Aluminium Oxide': 'Oxid hlinitý',
    'Lead Sulfide': 'Sulfid olovnatý', 'Cadmium Selenide': 'Selenid kademnatý',
    'Indium Tin Oxide': 'ITO', 'Bismuth Telluride': 'Telurid bismutitý', 'Air': 'Vzduch',
}

DSSC_NAMES_CS = {
    'Glass + ITO': 'Sklo + ITO', 'TiO2 nanoparticles': 'TiO2 nanočástice',
    'Carbon electrode': 'Uhlíková elektroda', 'Glass': 'Sklo',
    'soaked in TiO2': 'napuštěno v TiO2', 'liquid': 'kapalina',
    'graphite pencil': 'grafitová tužka', 'bottom substrate': 'spodní substrát',
}


def handle_layer_visualizer(params, inputs, request_id):
    stack_data = inputs.get('stack', {})
    dssc_data = inputs.get('dssc', {})
    theme_id = params.get('theme', 'dark')
    locale = params.get('locale', 'en')
    theme = THEMES.get(theme_id, THEMES['dark'])

    if stack_data and stack_data.get('layers'):
        return generate_stack_image(stack_data, theme, locale)
    elif dssc_data:
        return generate_dssc_image(dssc_data, theme, locale)
    else:
        return {'image': {'base64': '', 'error': 'No data. Connect a Layer Stack or DSSC Solver.'}}


def translate_name(name, locale):
    if locale == 'cs':
        return MATERIAL_NAMES_CS.get(name, name)
    return name


def generate_stack_image(stack_data, theme, locale='en'):
    layers = stack_data.get('layers', [])
    bg, border = theme['bg'], theme['border']

    layer_info = []
    for layer in layers:
        mat = layer.get('material', {})
        name = translate_name(mat.get('name', '?'), locale)
        layer_info.append({'id': mat.get('id', '?'), 'name': name, 'thickness_nm': layer.get('thickness_nm', 100)})

    n = len(layer_info)
    layer_h = 1.2
    air_h = 0.5
    fig_h = max(8, (air_h + n * layer_h + air_h + 0.3) * 0.9)

    fig, ax = plt.subplots(1, 1, figsize=(7, fig_h), facecolor=bg, dpi=200)
    ax.set_facecolor(bg)

    y = 0.2
    air_label = 'Vzduch' if locale == 'cs' else 'Air'
    draw_air(ax, y, air_h, theme, air_label)
    y += air_h

    for layer in layer_info:
        color = MATERIAL_COLORS.get(layer['id'], '#888')
        tc = text_color(color)
        short_name = layer['name'] if len(layer['name']) <= 22 else layer['name'][:20] + '..'
        rect = patches.FancyBboxPatch((0.3, y), 6.4, layer_h, boxstyle="round,pad=0.03", facecolor=color, edgecolor=border, linewidth=1)
        ax.add_patch(rect)
        ax.text(0.6, y + layer_h / 2, short_name, ha='left', va='center', fontsize=12, color=tc, fontweight='bold')
        ax.text(6.4, y + layer_h / 2, fmt_thick(layer['thickness_nm']), ha='right', va='center', fontsize=11, color=tc, fontfamily='monospace')
        y += layer_h

    draw_air(ax, y, air_h, theme, air_label)
    y += air_h

    ax.set_xlim(0, 7)
    ax.set_ylim(0, y + 0.2)
    ax.axis('off')
    ax.invert_yaxis()

    return {'image': render(fig, bg)}


def generate_dssc_image(dssc_data, theme, locale='en'):
    bg, border = theme['bg'], theme['border']
    dye_name = dssc_data.get('dye_name', 'Natural Dye')
    tio2_um = dssc_data.get('tio2_thickness_um', 10)
    electrolyte = dssc_data.get('electrolyte', 'iodide')
    area = dssc_data.get('cell_area_cm2', 25)
    side = np.sqrt(area)
    eff = dssc_data.get('efficiency_pct', 0)

    def dl(en_name, en_detail):
        if locale == 'cs':
            return DSSC_NAMES_CS.get(en_name, en_name), DSSC_NAMES_CS.get(en_detail, en_detail)
        return en_name, en_detail

    n1, d1 = dl('Glass + ITO', f'{side:.0f}\u00d7{side:.0f} cm')
    n2, d2 = dl('TiO2 nanoparticles', f'{tio2_um} \u03BCm')
    n3, d3 = dye_name, (DSSC_NAMES_CS.get('soaked in TiO2', 'soaked in TiO2') if locale == 'cs' else 'soaked in TiO2')
    n4, d4 = dl(f'Electrolyte ({electrolyte})', 'liquid')
    n5, d5 = dl('Carbon electrode', 'graphite pencil')
    n6, d6 = dl('Glass', 'bottom substrate')

    layers = [
        (n1, d1 if d1 != n1 else f'{side:.0f}\u00d7{side:.0f} cm', '#8ab89a', 0.7),
        (n2, d2 if d2 != n2 else f'{tio2_um} \u03BCm', '#e0e0ee', 1.0),
        (n3, d3, '#4B0082', 0.8),
        (n4, d4, '#7a5230', 0.7),
        (n5, d5, '#2a2a2a', 0.6),
        (n6, d6, '#8ab89a', 0.7),
    ]

    total_h = sum(h for _, _, _, h in layers)
    fig_h = max(6, total_h + 2)
    fig, ax = plt.subplots(1, 1, figsize=(7, fig_h), facecolor=bg, dpi=200)
    ax.set_facecolor(bg)

    y = 0.3
    for name, detail, color, h in layers:
        tc = text_color(color)
        short_name = name if len(name) <= 22 else name[:20] + '..'
        rect = patches.FancyBboxPatch((0.3, y), 6.4, h, boxstyle="round,pad=0.03", facecolor=color, edgecolor=border, linewidth=1)
        ax.add_patch(rect)
        ax.text(0.6, y + h / 2, short_name, ha='left', va='center', fontsize=12, color=tc, fontweight='bold')
        ax.text(6.4, y + h / 2, detail, ha='right', va='center', fontsize=10, color=tc, fontfamily='monospace', alpha=0.8)
        y += h

    ax.text(3.5, y + 0.4, f'DSSC Cell  |  {side:.0f}\u00d7{side:.0f} cm  |  ~2mm  |  {eff}%', ha='center', va='center',
            fontsize=11, color=theme['label'], fontfamily='monospace')

    ax.set_xlim(0, 7)
    ax.set_ylim(0, y + 0.8)
    ax.axis('off')
    ax.invert_yaxis()

    return {'image': render(fig, bg)}


def draw_air(ax, y, h, theme, label='Air'):
    rect = patches.FancyBboxPatch((0.3, y), 6.4, h, boxstyle="round,pad=0.05", facecolor=theme['air_bg'], edgecolor=theme['border'], linewidth=0.5)
    ax.add_patch(rect)
    ax.text(3.5, y + h / 2, label, ha='center', va='center', fontsize=11, color=theme['air_text'], fontweight='bold')


def text_color(hex_c):
    r, g, b = int(hex_c[1:3], 16), int(hex_c[3:5], 16), int(hex_c[5:7], 16)
    return '#111' if (r * 299 + g * 587 + b * 114) / 1000 > 140 else '#f0f0f0'


def fmt_thick(nm):
    if nm >= 1e6: return f'{nm / 1e6:.1f} mm'
    if nm >= 1e3: return f'{nm / 1e3:.1f} \u03BCm'
    return f'{nm} nm'


def render(fig, bg):
    buf = io.BytesIO()
    fig.savefig(buf, format='png', bbox_inches='tight', pad_inches=0.15, facecolor=bg)
    plt.close(fig)
    buf.seek(0)
    return {'base64': base64.b64encode(buf.read()).decode('utf-8'), 'mime': 'image/png'}
