import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_lazy_handler

register_lazy_handler('solar_spectrum', 'handlers.solar_spectrum', 'handle_solar_spectrum', domain='optics')
register_lazy_handler('material', 'handlers.material', 'handle_material', domain='optics')
register_lazy_handler('thin_film_layer', 'handlers.thin_film_layer', 'handle_thin_film_layer', domain='optics')
register_lazy_handler('layer_stack', 'handlers.layer_stack', 'handle_layer_stack', domain='optics')
register_lazy_handler('tmm_solver', 'handlers.tmm_solver', 'handle_tmm_solver', domain='optics')
register_lazy_handler('spectrum_plot', 'handlers.spectrum_plot', 'handle_spectrum_plot', domain='optics')
register_lazy_handler('electrical_output', 'handlers.electrical_output', 'handle_electrical_output', domain='optics')
register_lazy_handler('revenue_stream', 'handlers.revenue_stream', 'handle_revenue_stream', domain='optics')
register_lazy_handler('cost_item', 'handlers.cost_item', 'handle_cost_item', domain='optics')
register_lazy_handler('profitability', 'handlers.profitability', 'handle_profitability', domain='optics')
register_lazy_handler('dssc_dye', 'handlers.dssc_dye', 'handle_dssc_dye', domain='optics')
register_lazy_handler('dssc_solver', 'handlers.dssc_solver', 'handle_dssc_solver', domain='optics')
register_lazy_handler('layer_visualizer', 'handlers.layer_visualizer', 'handle_layer_visualizer', domain='optics')
register_lazy_handler('output_collector', 'handlers.output_collector', 'handle_output_collector', domain='optics')
register_lazy_handler('math_node', 'handlers.math_node', 'handle_math', domain='optics')
register_lazy_handler('scale_node', 'handlers.scale_node', 'handle_scale', domain='optics')
