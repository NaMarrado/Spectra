import json
import os
import numpy as np

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'dyes.json')


def handle_dssc_dye(params, inputs, request_id):
    dye_id = params.get('dye_id', 'chlorophyll_a')

    with open(DATA_PATH, 'r') as f:
        dyes = json.load(f)

    dye = dyes.get(dye_id, dyes['chlorophyll_a'])

    return {
        'dye': {
            'id': dye_id,
            'name': dye['name'],
            'source': dye['source'],
            'color': dye['color'],
            'cost_czk_per_liter': dye['cost_czk_per_liter'],
            'peaks_nm': dye['peaks_nm'],
            'absorption_data': dye['absorption'],
        }
    }
