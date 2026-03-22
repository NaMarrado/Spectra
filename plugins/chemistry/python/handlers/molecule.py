import json
import os

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'common_molecules.json')


def handle_molecule(params, inputs, request_id):
    formula = params.get('formula', 'H2O')

    with open(DATA_PATH, 'r') as f:
        molecules = json.load(f)

    if formula in molecules:
        mol = molecules[formula]
        return {'molecule': {**mol}}

    return {'molecule': {'name': formula, 'formula': formula, 'molar_mass': float(params.get('molar_mass', 0)), 'delta_Hf': 0}}
