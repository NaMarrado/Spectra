import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', '..', 'python', 'sim-engine'))

from src.plugins.registry import register_handler

from .fmo_complex import handle_fmo_complex
from .coherent_transport import handle_coherent_transport
from .efficiency_calculator import handle_efficiency_calculator
from .basis_state import handle_basis_state
from .coherent_state import handle_coherent_state
from .thermal_state import handle_thermal_state
from .spin_state import handle_spin_state
from .superposition import handle_superposition
from .maximally_mixed import handle_maximally_mixed
from .ghz_state import handle_ghz_state
from .bell_state import handle_bell_state
from .pauli_operator import handle_pauli_operator
from .bosonic_operator import handle_bosonic_operator
from .spin_operator import handle_spin_operator
from .tensor_product import handle_tensor_product
from .hamiltonian_preset import handle_hamiltonian_preset
from .collapse_operators import handle_collapse_operators
from .time_dependent_h import handle_time_dependent_h
from .mesolve_node import handle_mesolve
from .sesolve_node import handle_sesolve
from .mcsolve_node import handle_mcsolve
from .brmesolve_node import handle_brmesolve
from .steady_state_node import handle_steady_state
from .floquet_node import handle_floquet
from .stochastic_node import handle_stochastic
from .expectation_value import handle_expectation_value
from .fidelity_node import handle_fidelity
from .entropy_node import handle_entropy
from .entanglement_node import handle_entanglement
from .partial_trace_node import handle_partial_trace
from .wigner_function import handle_wigner_function
from .bloch_sphere_plot import handle_bloch_sphere_plot
from .wigner_plot import handle_wigner_plot
from .hinton_plot import handle_hinton_plot
from .population_plot import handle_population_plot
from .gate_node import handle_gate
from .measurement_node import handle_measurement
from .grape_node import handle_grape
from .crab_node import handle_crab
from .fock_dm import handle_fock_dm
from .zero_ket import handle_zero_ket
from .random_ket import handle_random_ket
from .random_dm import handle_random_dm
from .ket_constructor import handle_ket_constructor
from .bra_constructor import handle_bra_constructor
from .zero_operator import handle_zero_operator
from .charge_operator import handle_charge_operator
from .tunneling_operator import handle_tunneling_operator
from .squeeze_operator import handle_squeeze_operator
from .displace_operator import handle_displace_operator
from .to_super import handle_to_super
from .to_choi import handle_to_choi
from .to_kraus import handle_to_kraus
from .to_stinespring import handle_to_stinespring
from .sprepost_node import handle_sprepost
from .entropy_mutual import handle_entropy_mutual
from .entropy_conditional import handle_entropy_conditional
from .partial_transpose import handle_partial_transpose
from .q_function import handle_q_function
from .matrix_histogram import handle_matrix_histogram
from .krylov_solver import handle_krylov_solver

register_handler('fmo_complex', handle_fmo_complex)
register_handler('coherent_transport', handle_coherent_transport)
register_handler('quantum_efficiency', handle_efficiency_calculator)
register_handler('basis_state', handle_basis_state)
register_handler('coherent_state', handle_coherent_state)
register_handler('thermal_state', handle_thermal_state)
register_handler('spin_state', handle_spin_state)
register_handler('superposition', handle_superposition)
register_handler('maximally_mixed', handle_maximally_mixed)
register_handler('ghz_state', handle_ghz_state)
register_handler('bell_state', handle_bell_state)
register_handler('pauli_operator', handle_pauli_operator)
register_handler('bosonic_operator', handle_bosonic_operator)
register_handler('spin_operator', handle_spin_operator)
register_handler('tensor_product', handle_tensor_product)
register_handler('hamiltonian_preset', handle_hamiltonian_preset)
register_handler('collapse_operators', handle_collapse_operators)
register_handler('time_dependent_h', handle_time_dependent_h)
register_handler('mesolve', handle_mesolve)
register_handler('sesolve', handle_sesolve)
register_handler('mcsolve', handle_mcsolve)
register_handler('brmesolve', handle_brmesolve)
register_handler('steady_state', handle_steady_state)
register_handler('floquet', handle_floquet)
register_handler('stochastic', handle_stochastic)
register_handler('expectation_value', handle_expectation_value)
register_handler('fidelity', handle_fidelity)
register_handler('entropy', handle_entropy)
register_handler('entanglement', handle_entanglement)
register_handler('partial_trace', handle_partial_trace)
register_handler('wigner_function', handle_wigner_function)
register_handler('bloch_sphere_plot', handle_bloch_sphere_plot)
register_handler('wigner_plot', handle_wigner_plot)
register_handler('hinton_plot', handle_hinton_plot)
register_handler('population_plot', handle_population_plot)
register_handler('gate', handle_gate)
register_handler('measurement', handle_measurement)
register_handler('grape', handle_grape)
register_handler('crab', handle_crab)
register_handler('fock_dm', handle_fock_dm)
register_handler('zero_ket', handle_zero_ket)
register_handler('random_ket', handle_random_ket)
register_handler('random_dm', handle_random_dm)
register_handler('ket_constructor', handle_ket_constructor)
register_handler('bra_constructor', handle_bra_constructor)
register_handler('zero_operator', handle_zero_operator)
register_handler('charge_operator', handle_charge_operator)
register_handler('tunneling_operator', handle_tunneling_operator)
register_handler('squeeze_operator', handle_squeeze_operator)
register_handler('displace_operator', handle_displace_operator)
register_handler('to_super', handle_to_super)
register_handler('to_choi', handle_to_choi)
register_handler('to_kraus', handle_to_kraus)
register_handler('to_stinespring', handle_to_stinespring)
register_handler('sprepost', handle_sprepost)
register_handler('entropy_mutual', handle_entropy_mutual)
register_handler('entropy_conditional', handle_entropy_conditional)
register_handler('partial_transpose', handle_partial_transpose)
register_handler('q_function', handle_q_function)
register_handler('matrix_histogram', handle_matrix_histogram)
register_handler('krylov_solver', handle_krylov_solver)
