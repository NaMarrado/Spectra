import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_handler
from .molecule import handle_molecule
from .reaction import handle_reaction
from .kinetics_solver import handle_kinetics_solver
from .thermodynamics import handle_thermodynamics

register_handler('molecule', handle_molecule)
register_handler('reaction', handle_reaction)
register_handler('kinetics_solver', handle_kinetics_solver)
register_handler('thermodynamics', handle_thermodynamics)
