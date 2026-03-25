from scipy import constants

def handler(key):
    """
    scipy.constants.precision - Get physical constant precision by key
    Params: key (text, e.g. 'speed of light in vacuum')
    Returns: precision, key
    """
    result = constants.precision(key)

    return {
        "precision": float(result),
        "key": key
    }
