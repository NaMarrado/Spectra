import json
import os
import pubchempy as pcp

# Formation enthalpies from NIST (kJ/mol) — PubChem doesn't have these
# Source: NIST Chemistry WebBook (https://webbook.nist.gov)
FORMATION_ENTHALPIES = {
    'H2': 0, 'O2': 0, 'N2': 0,
    'H2O': -285.83, 'CO2': -393.51, 'CH4': -74.87,
    'NH3': -45.90, 'C2H5OH': -277.0, 'NaCl': -411.12,
}


def handle_molecule(params, inputs, request_id):
    formula = params.get('formula', 'H2O')

    results = pcp.get_compounds(formula, 'formula')
    if not results:
        raise ValueError(f'Molecule "{formula}" not found in PubChem database')

    compound = results[0]

    return {
        'molecule': {
            'name': compound.iupac_name or formula,
            'formula': formula,
            'molar_mass': float(compound.molecular_weight),
            'delta_Hf': FORMATION_ENTHALPIES.get(formula, 0),
        }
    }
