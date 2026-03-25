from scipy.constants import lambda2nu

def handler(wavelength):
    """
    scipy.constants.lambda2nu - Convert wavelength to frequency
    Params: wavelength
    Returns: frequency
    """
    result = lambda2nu(wavelength)

    return {
        "frequency": float(result)
    }
