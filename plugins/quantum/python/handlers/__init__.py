import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_handler
from .fmo_complex import handle_fmo_complex
from .coherent_transport import handle_coherent_transport
from .efficiency_calculator import handle_efficiency_calculator

register_handler('fmo_complex', handle_fmo_complex)
register_handler('coherent_transport', handle_coherent_transport)
register_handler('quantum_efficiency', handle_efficiency_calculator)
