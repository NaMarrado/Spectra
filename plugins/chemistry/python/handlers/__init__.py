import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_lazy_handler

register_lazy_handler('molecule', 'handlers.molecule', 'handle_molecule', domain='chemistry')
register_lazy_handler('reaction', 'handlers.reaction', 'handle_reaction', domain='chemistry')
register_lazy_handler('kinetics_solver', 'handlers.kinetics_solver', 'handle_kinetics_solver', domain='chemistry')
register_lazy_handler('thermodynamics', 'handlers.thermodynamics', 'handle_thermodynamics', domain='chemistry')
