import numpy as np
from solcore import material as solcore_material
import refidx as ri

SOLCORE_MATERIALS = {'Si', 'SiO2', 'TiO2', 'Au', 'Ag', 'Al2O3', 'PbS', 'CdSe'}

REFIDX_MATERIALS = {
    'ITO': ['other', 'mixed crystals', 'In2O3-SnO2', 'Konig'],
    'Bi2Te3': ['main', 'Bi2Te3', 'Ermolaev'],
}

MATERIAL_NAMES = {
    'Si': 'Silicon', 'SiO2': 'Silicon Dioxide', 'TiO2': 'Titanium Dioxide',
    'Au': 'Gold', 'Ag': 'Silver', 'Al2O3': 'Aluminium Oxide',
    'PbS': 'Lead Sulfide', 'CdSe': 'Cadmium Selenide',
    'ITO': 'Indium Tin Oxide', 'Bi2Te3': 'Bismuth Telluride', 'Air': 'Air',
}

WL_POINTS = np.linspace(300, 2500, 100) * 1e-9

_refidx_db = None


def get_refidx_db():
    global _refidx_db
    if _refidx_db is None:
        _refidx_db = ri.DataBase()
    return _refidx_db


def handle_material(params, inputs, request_id):
    material_id = params.get('material_id', 'SiO2')

    if material_id == 'Air':
        wl_nm = (WL_POINTS * 1e9).tolist()
        return {
            'material': {
                'id': 'Air',
                'name': 'Air',
                'n_data': [[wl, 1.0] for wl in wl_nm],
                'k_data': [[wl, 0.0] for wl in wl_nm],
            }
        }

    if material_id in SOLCORE_MATERIALS:
        mat = solcore_material(material_id)()
        n_vals = mat.n(WL_POINTS)
        k_vals = mat.k(WL_POINTS)
        wl_nm = (WL_POINTS * 1e9).tolist()

        return {
            'material': {
                'id': material_id,
                'name': MATERIAL_NAMES.get(material_id, material_id),
                'n_data': [[wl_nm[i], float(n_vals[i])] for i in range(len(wl_nm))],
                'k_data': [[wl_nm[i], float(k_vals[i])] for i in range(len(wl_nm))],
            }
        }

    if material_id in REFIDX_MATERIALS:
        db = get_refidx_db()
        mat = db.get_item(REFIDX_MATERIALS[material_id])
        wl_range = mat.wavelength_range
        wl_um = np.linspace(wl_range[0] + 0.001, wl_range[1] - 0.001, 100)
        nk = mat.get_index(wl_um)
        wl_nm = (wl_um * 1000).tolist()

        return {
            'material': {
                'id': material_id,
                'name': MATERIAL_NAMES.get(material_id, material_id),
                'n_data': [[wl_nm[i], float(nk.real[i])] for i in range(len(wl_nm))],
                'k_data': [[wl_nm[i], float(nk.imag[i])] for i in range(len(wl_nm))],
            }
        }

    raise ValueError(f'Material "{material_id}" not found in Solcore or refractiveindex.info')
