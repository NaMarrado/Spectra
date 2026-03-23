import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_handler
from .solar_spectrum import handle_solar_spectrum
from .material import handle_material
from .thin_film_layer import handle_thin_film_layer
from .layer_stack import handle_layer_stack
from .tmm_solver import handle_tmm_solver
from .spectrum_plot import handle_spectrum_plot
from .electrical_output import handle_electrical_output
from .revenue_stream import handle_revenue_stream
from .cost_item import handle_cost_item
from .profitability import handle_profitability
from .dssc_dye import handle_dssc_dye
from .dssc_solver import handle_dssc_solver
from .layer_visualizer import handle_layer_visualizer
from .output_collector import handle_output_collector
from .math_node import handle_math
from .scale_node import handle_scale

register_handler('solar_spectrum', handle_solar_spectrum)
register_handler('material', handle_material)
register_handler('thin_film_layer', handle_thin_film_layer)
register_handler('layer_stack', handle_layer_stack)
register_handler('tmm_solver', handle_tmm_solver)
register_handler('spectrum_plot', handle_spectrum_plot)
register_handler('electrical_output', handle_electrical_output)
register_handler('revenue_stream', handle_revenue_stream)
register_handler('cost_item', handle_cost_item)
register_handler('profitability', handle_profitability)
register_handler('dssc_dye', handle_dssc_dye)
register_handler('dssc_solver', handle_dssc_solver)
register_handler('layer_visualizer', handle_layer_visualizer)
register_handler('output_collector', handle_output_collector)
register_handler('math_node', handle_math)
register_handler('scale_node', handle_scale)
