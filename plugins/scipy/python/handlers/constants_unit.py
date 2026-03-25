from scipy import constants

def handler(key):
    """
    scipy.constants.unit - Get physical constant unit by key
    Params: key (text, e.g. 'speed of light in vacuum')
    Returns: unit, key
    """
    result = constants.unit(key)

    return {
        "unit": str(result),
        "key": key
    }
