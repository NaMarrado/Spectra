import json
import os

DATA_PATH = os.path.join(os.path.dirname(__file__), '..', 'data', 'fmo_hamiltonian.json')


def handle_fmo_complex(params, inputs, request_id):
    with open(DATA_PATH, 'r') as f:
        fmo_data = json.load(f)

    return {
        'transport_network': {
            'type': 'fmo',
            'sites': fmo_data['sites'],
            'energies': fmo_data['energies'],
            'couplings': fmo_data['couplings'],
            'source_site': fmo_data['source_site'],
            'sink_site': fmo_data['sink_site'],
            'reorganization_energy': fmo_data['reorganization_energy_cm'],
            'temperature': fmo_data['bath_temperature_K'],
        }
    }
