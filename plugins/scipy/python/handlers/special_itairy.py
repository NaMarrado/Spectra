import numpy as np
from scipy.special import itairy


def handle_special_itairy(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    apt, bpt, ant, bnt = itairy(x)
    return {'result': {'apt': float(apt), 'bpt': float(bpt), 'ant': float(ant), 'bnt': float(bnt)}}
