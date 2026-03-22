import json
import os
import numpy as np


DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'materials.json')


def handle_material(params, inputs, request_id):
    material_id = params.get('material_id', 'SiO2')

    with open(DATA_PATH, 'r') as f:
        materials = json.load(f)

    mat_data = materials.get(material_id, materials['SiO2'])

    return {
        'material': {
            'id': material_id,
            'name': mat_data['name'],
            'n_data': mat_data['n_data'],
            'k_data': mat_data['k_data'],
        }
    }
