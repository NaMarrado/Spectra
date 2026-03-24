import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_handler

from .eigenvalues import handle_eigenvalues
from .svd import handle_svd
from .matrix_solve import handle_matrix_solve
from .matrix_inverse import handle_matrix_inverse
from .determinant import handle_determinant
from .norm import handle_norm
from .fft import handle_fft
from .ifft import handle_ifft
from .statistics import handle_statistics
from .histogram import handle_histogram
from .correlation import handle_correlation
from .polyfit import handle_polyfit
from .random_generator import handle_random_generator
from .linspace import handle_linspace
from .matrix_rank import handle_matrix_rank
from .least_squares import handle_least_squares
from .qr_decomposition import handle_qr_decomposition
from .cholesky import handle_cholesky
from .pseudo_inverse import handle_pseudo_inverse
from .fft_shift import handle_fft_shift
from .convolve import handle_convolve
from .covariance import handle_covariance

register_handler('eigenvalues', handle_eigenvalues)
register_handler('svd', handle_svd)
register_handler('matrix_solve', handle_matrix_solve)
register_handler('matrix_inverse', handle_matrix_inverse)
register_handler('determinant', handle_determinant)
register_handler('norm', handle_norm)
register_handler('fft', handle_fft)
register_handler('ifft', handle_ifft)
register_handler('statistics', handle_statistics)
register_handler('histogram', handle_histogram)
register_handler('correlation', handle_correlation)
register_handler('polyfit', handle_polyfit)
register_handler('random_generator', handle_random_generator)
register_handler('linspace', handle_linspace)
register_handler('matrix_rank', handle_matrix_rank)
register_handler('least_squares', handle_least_squares)
register_handler('qr_decomposition', handle_qr_decomposition)
register_handler('cholesky', handle_cholesky)
register_handler('pseudo_inverse', handle_pseudo_inverse)
register_handler('fft_shift', handle_fft_shift)
register_handler('convolve', handle_convolve)
register_handler('covariance', handle_covariance)
