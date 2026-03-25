import numpy as np
from scipy.special import airye


def handle_special_airye(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    aie, aipe, bie, bipe = airye(x)
    return {'result': {'Aie': float(aie), 'Aipe': float(aipe), 'Bie': float(bie), 'Bipe': float(bipe)}}
