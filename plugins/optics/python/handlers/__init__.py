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
from .cost_calculator import handle_cost_calculator
from .custom_costs import handle_custom_costs
from .dssc_dye import handle_dssc_dye
from .dssc_solver import handle_dssc_solver
from .layer_visualizer import handle_layer_visualizer

register_handler('solar_spectrum', handle_solar_spectrum)
register_handler('material', handle_material)
register_handler('thin_film_layer', handle_thin_film_layer)
register_handler('layer_stack', handle_layer_stack)
register_handler('tmm_solver', handle_tmm_solver)
register_handler('spectrum_plot', handle_spectrum_plot)
register_handler('electrical_output', handle_electrical_output)
register_handler('cost_calculator', handle_cost_calculator)
register_handler('custom_costs', handle_custom_costs)
register_handler('dssc_dye', handle_dssc_dye)
register_handler('dssc_solver', handle_dssc_solver)
register_handler('layer_visualizer', handle_layer_visualizer)
