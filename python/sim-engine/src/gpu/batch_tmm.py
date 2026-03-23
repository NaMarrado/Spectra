import cupy as cp


def batch_coh_tmm(pol, n_list, d_list, angle_rad, wavelengths):
    """
    GPU-accelerated Transfer Matrix Method.
    All wavelengths computed in parallel via cuBLAS batch matmul.

    Args:
        pol: 's' or 'p'
        n_list: list of complex refractive indices per layer, shape (N_layers, N_wl)
        d_list: list of thicknesses in nm, shape (N_layers,). First and last are inf.
        angle_rad: angle of incidence in radians
        wavelengths: array of wavelengths in nm, shape (N_wl,)

    Returns:
        R: reflectance array, shape (N_wl,)
        T: transmittance array, shape (N_wl,)
    """
    n_list = cp.asarray(n_list, dtype=cp.complex128)  # (N_layers, N_wl)
    d_list = cp.asarray(d_list, dtype=cp.float64)      # (N_layers,)
    wavelengths = cp.asarray(wavelengths, dtype=cp.float64)  # (N_wl,)

    N_layers = n_list.shape[0]
    N_wl = wavelengths.shape[0]

    # Snell's law: cos(theta) in each layer
    # n0 * sin(theta0) = ni * sin(theta_i)
    sin_theta_0 = cp.sin(cp.float64(angle_rad))
    # For each layer: sin(theta_i) = n0/ni * sin(theta_0)
    # cos(theta_i) = sqrt(1 - sin^2(theta_i))
    cos_theta = cp.zeros_like(n_list, dtype=cp.complex128)
    for i in range(N_layers):
        sin_theta_i = n_list[0] * sin_theta_0 / n_list[i]
        cos_theta[i] = cp.sqrt(1.0 - sin_theta_i ** 2 + 0j)  # ensure complex sqrt

    # Fresnel coefficients depend on polarization
    # eta = n * cos(theta) for s-pol, n / cos(theta) for p-pol
    if pol == 's':
        eta = n_list * cos_theta  # (N_layers, N_wl)
    else:
        eta = n_list / cos_theta

    # Build transfer matrix for each internal layer (not first/last which are infinite)
    # M_total starts as identity
    M = cp.zeros((N_wl, 2, 2), dtype=cp.complex128)
    M[:, 0, 0] = 1
    M[:, 1, 1] = 1

    for i in range(1, N_layers - 1):
        # Phase shift delta = 2*pi*n*d*cos(theta) / wavelength
        delta = 2 * cp.pi * n_list[i] * d_list[i] * cos_theta[i] / wavelengths  # (N_wl,)

        # Clamp imaginary part to prevent exp overflow (same as tmm library)
        # When Im(delta) > 35, the layer is effectively opaque
        delta = cp.where(cp.abs(delta.imag) > 35,
                         delta.real + 1j * cp.sign(delta.imag) * 35,
                         delta)

        cos_d = cp.cos(delta)
        sin_d = cp.sin(delta)
        eta_i = eta[i]

        # Layer transfer matrix:
        # [[cos(delta), -i*sin(delta)/eta],
        #  [-i*eta*sin(delta), cos(delta)]]
        Mi = cp.zeros((N_wl, 2, 2), dtype=cp.complex128)
        Mi[:, 0, 0] = cos_d
        Mi[:, 0, 1] = -1j * sin_d / eta_i
        Mi[:, 1, 0] = -1j * eta_i * sin_d
        Mi[:, 1, 1] = cos_d

        # Batch matmul: M = M @ Mi for all wavelengths simultaneously
        M = cp.matmul(M, Mi)  # cuBLAS batch gemm

    # Extract R and T from total transfer matrix
    eta_0 = eta[0]       # incident medium
    eta_s = eta[-1]       # substrate

    # r = (eta_0*M00 + eta_0*eta_s*M01 - M10 - eta_s*M11) /
    #     (eta_0*M00 + eta_0*eta_s*M01 + M10 + eta_s*M11)
    num = eta_0 * M[:, 0, 0] + eta_0 * eta_s * M[:, 0, 1] - M[:, 1, 0] - eta_s * M[:, 1, 1]
    den = eta_0 * M[:, 0, 0] + eta_0 * eta_s * M[:, 0, 1] + M[:, 1, 0] + eta_s * M[:, 1, 1]

    r = num / den
    R = (cp.abs(r) ** 2).real

    # t = 2 * eta_0 / den
    t = 2 * eta_0 / den

    # Transmittance: T = Re(eta_s * cos_theta_s) / Re(eta_0 * cos_theta_0) * |t|^2
    if pol == 's':
        T = (cp.real(eta[-1] * cos_theta[-1]) / cp.real(eta[0] * cos_theta[0]) * cp.abs(t) ** 2).real
    else:
        T = (cp.real(cp.conj(eta[-1]) * cos_theta[-1]) / cp.real(cp.conj(eta[0]) * cos_theta[0]) * cp.abs(t) ** 2).real

    return R, T
