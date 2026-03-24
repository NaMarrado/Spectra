import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_lazy_handler

register_lazy_handler('eigenvalues', 'handlers.eigenvalues', 'handle_eigenvalues', domain='numpy')
register_lazy_handler('svd', 'handlers.svd', 'handle_svd', domain='numpy')
register_lazy_handler('matrix_solve', 'handlers.matrix_solve', 'handle_matrix_solve', domain='numpy')
register_lazy_handler('matrix_inverse', 'handlers.matrix_inverse', 'handle_matrix_inverse', domain='numpy')
register_lazy_handler('determinant', 'handlers.determinant', 'handle_determinant', domain='numpy')
register_lazy_handler('norm', 'handlers.norm', 'handle_norm', domain='numpy')
register_lazy_handler('fft', 'handlers.fft', 'handle_fft', domain='numpy')
register_lazy_handler('ifft', 'handlers.ifft', 'handle_ifft', domain='numpy')
register_lazy_handler('statistics', 'handlers.statistics', 'handle_statistics', domain='numpy')
register_lazy_handler('histogram', 'handlers.histogram', 'handle_histogram', domain='numpy')
register_lazy_handler('correlation', 'handlers.correlation', 'handle_correlation', domain='numpy')
register_lazy_handler('polyfit', 'handlers.polyfit', 'handle_polyfit', domain='numpy')
register_lazy_handler('random_generator', 'handlers.random_generator', 'handle_random_generator', domain='numpy')
register_lazy_handler('linspace', 'handlers.linspace', 'handle_linspace', domain='numpy')
register_lazy_handler('matrix_rank', 'handlers.matrix_rank', 'handle_matrix_rank', domain='numpy')
register_lazy_handler('least_squares', 'handlers.least_squares', 'handle_least_squares', domain='numpy')
register_lazy_handler('qr_decomposition', 'handlers.qr_decomposition', 'handle_qr_decomposition', domain='numpy')
register_lazy_handler('cholesky', 'handlers.cholesky', 'handle_cholesky', domain='numpy')
register_lazy_handler('pseudo_inverse', 'handlers.pseudo_inverse', 'handle_pseudo_inverse', domain='numpy')
register_lazy_handler('fft_shift', 'handlers.fft_shift', 'handle_fft_shift', domain='numpy')
register_lazy_handler('convolve', 'handlers.convolve', 'handle_convolve', domain='numpy')
register_lazy_handler('covariance', 'handlers.covariance', 'handle_covariance', domain='numpy')
