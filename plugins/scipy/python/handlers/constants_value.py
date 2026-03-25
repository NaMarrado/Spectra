from scipy import constants

def handler(key):
    """
    scipy.constants.value - Get physical constant value by key
    Params: key (text, e.g. 'speed of light in vacuum')
    Returns: value, key
    """
    result = constants.value(key)

    return {
        "value": float(result),
        "key": key
    }
