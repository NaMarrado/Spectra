from scipy import constants

def handler(sub):
    """
    scipy.constants.find - Find physical constants by substring search
    Params: sub (text, search string)
    Returns: matches (list of matching constant names)
    """
    results = constants.find(sub)

    return {
        "matches": list(results)
    }
