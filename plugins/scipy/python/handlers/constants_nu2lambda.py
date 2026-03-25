from scipy.constants import nu2lambda

def handler(frequency):
    """
    scipy.constants.nu2lambda - Convert frequency to wavelength
    Params: frequency
    Returns: wavelength
    """
    result = nu2lambda(frequency)

    return {
        "wavelength": float(result)
    }
