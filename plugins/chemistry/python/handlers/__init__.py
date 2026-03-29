import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_lazy_handler

register_lazy_handler('molecule', 'handlers.molecule', 'handle_molecule', domain='chemistry')
register_lazy_handler('molecule_search', 'handlers.molecule_search', 'handle_molecule_search', domain='chemistry')
register_lazy_handler('element_lookup', 'handlers.element_lookup', 'handle_element_lookup', domain='chemistry')
register_lazy_handler('species_list', 'handlers.species_list', 'handle_species_list', domain='chemistry')
register_lazy_handler('reaction', 'handlers.reaction', 'handle_reaction', domain='chemistry')
register_lazy_handler('kinetics_solver', 'handlers.kinetics_solver', 'handle_kinetics_solver', domain='chemistry')
register_lazy_handler('thermodynamics', 'handlers.thermodynamics', 'handle_thermodynamics', domain='chemistry')
register_lazy_handler('critical_property_estimator', 'handlers.critical_property_estimator', 'handle_critical_property_estimator', domain='chemistry')
