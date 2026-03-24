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
from .w_state import handle_w_state
from .singlet_state import handle_singlet_state
from .triplet_states import handle_triplet_states
from .phase_state import handle_phase_state
from .phase_basis_state import handle_phase_basis_state
from .qstate_node import handle_qstate
from .qutrit_basis_node import handle_qutrit_basis
from .rand_unitary_node import handle_rand_unitary
from .rand_herm_node import handle_rand_herm
from .rand_stochastic_node import handle_rand_stochastic
from .rand_super_node import handle_rand_super
from .rand_super_bcsz_node import handle_rand_super_bcsz
from .rand_kraus_map_node import handle_rand_kraus_map
from .commutator_node import handle_commutator
from .projection_node import handle_projection
from .identity_node import handle_identity
from .qeye_like_node import handle_qeye_like
from .qzero_like_node import handle_qzero_like
from .qdiags_node import handle_qdiags
from .expand_operator_node import handle_expand_operator
from .qft_node import handle_qft
from .qutrit_ops_node import handle_qutrit_ops
from .composite_node import handle_composite
from .spin_j_set_node import handle_spin_j_set
from .spin_jx_node import handle_spin_jx
from .spin_jy_node import handle_spin_jy
from .spin_jz_node import handle_spin_jz
from .spin_jp_node import handle_spin_jp
from .spin_jm_node import handle_spin_jm
from .squeezing_node import handle_squeezing
from .fcreate_node import handle_fcreate
from .fdestroy_node import handle_fdestroy
from .swap_operator_node import handle_swap_operator
from .enr_destroy_node import handle_enr_destroy
from .enr_identity_node import handle_enr_identity
from .ssesolve_node import handle_ssesolve
from .fmmesolve_node import handle_fmmesolve
from .nm_mcsolve_node import handle_nm_mcsolve
from .propagator_node import handle_propagator
from .propagator_ss_node import handle_propagator_steadystate
from .steadystate_floquet_node import handle_steadystate_floquet
from .entropy_relative_node import handle_entropy_relative
from .variance_node import handle_variance
from .dnorm_node import handle_dnorm
from .avg_gate_fidelity_node import handle_avg_gate_fidelity
from .process_fidelity_node import handle_process_fidelity
from .unitarity_node import handle_unitarity
from .entangling_power_node import handle_entangling_power
from .bures_angle_node import handle_bures_angle
from .bures_dist_node import handle_bures_dist
from .hellinger_dist_node import handle_hellinger_dist
from .hilbert_dist_node import handle_hilbert_dist
from .log_negativity_node import handle_log_negativity
from .n_thermal_node import handle_n_thermal
from .correlation_2op_1t_node import handle_correlation_2op_1t
from .correlation_2op_2t_node import handle_correlation_2op_2t
from .correlation_3op_node import handle_correlation_3op
from .correlation_3op_1t_node import handle_correlation_3op_1t
from .correlation_3op_2t_node import handle_correlation_3op_2t
from .spectrum_node import handle_spectrum
from .spectrum_fft_node import handle_spectrum_fft
from .coherence_g1_node import handle_coherence_g1
from .coherence_g2_node import handle_coherence_g2
from .liouvillian_node import handle_liouvillian
from .lindblad_dissipator_node import handle_lindblad_dissipator
from .spre_node import handle_spre
from .spost_node import handle_spost
from .super_tensor_node import handle_super_tensor
from .to_chi_node import handle_to_chi
from .kraus_to_choi_node import handle_kraus_to_choi
from .kraus_to_super_node import handle_kraus_to_super
from .op_to_vector_node import handle_op_to_vector
from .vector_to_op_node import handle_vector_to_op
from .reshuffle_node import handle_reshuffle
from .tensor_contract_node import handle_tensor_contract
from .tensor_swap_node import handle_tensor_swap
from .subsystem_apply_node import handle_subsystem_apply
from .spin_wigner_node import handle_spin_wigner
from .spin_q_function_node import handle_spin_q_function
from .br_tensor_node import handle_br_tensor
from .brterm_node import handle_brterm
from .brcrossterm_node import handle_brcrossterm
from .countstat_current_node import handle_countstat_current
from .countstat_noise_node import handle_countstat_noise
from .floquet_modes_node import handle_floquet_modes
from .floquet_modes_t_node import handle_floquet_modes_t
from .floquet_modes_table_node import handle_floquet_modes_table
from .floquet_modes_lookup_node import handle_floquet_modes_lookup
from .floquet_states_node import handle_floquet_states
from .floquet_states_t_node import handle_floquet_states_t
from .floquet_wavefunction_node import handle_floquet_wavefunction
from .floquet_wavefunction_t_node import handle_floquet_wavefunction_t
from .floquet_decomposition_node import handle_floquet_decomposition
from .floquet_me_rates_node import handle_floquet_me_rates
from .floquet_tensor_node import handle_floquet_tensor
from .enr_tensor_node import handle_enr_tensor
from .enr_ptrace_node import handle_enr_ptrace
from .enr_state_dicts_node import handle_enr_state_dicts
from .enr_nstates_node import handle_enr_nstates
from .scattering_prob_node import handle_scattering_prob
from .temporal_basis_node import handle_temporal_basis
from .temporal_scattered_node import handle_temporal_scattered
from .cv_correlation_matrix_node import handle_cv_correlation_matrix
from .cv_corr_field_node import handle_cv_corr_field
from .cv_corr_quadrature_node import handle_cv_corr_quadrature
from .cv_covariance_node import handle_cv_covariance
from .wigner_cov_matrix_node import handle_wigner_cov_matrix
from .wigner_transform_node import handle_wigner_transform
from .clebsch_node import handle_clebsch
from .convert_unit_node import handle_convert_unit
from .simdiag_node import handle_simdiag
from .ket2dm_node import handle_ket2dm
from .qpt_node import handle_qpt
from .iterated_fit_node import handle_iterated_fit
from .clifford_group_node import handle_clifford_group
from .enr_fock_node import handle_enr_fock
from .enr_thermal_dm_node import handle_enr_thermal_dm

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
register_handler('w_state', handle_w_state)
register_handler('singlet_state', handle_singlet_state)
register_handler('triplet_states', handle_triplet_states)
register_handler('phase_state', handle_phase_state)
register_handler('phase_basis_state', handle_phase_basis_state)
register_handler('qstate', handle_qstate)
register_handler('qutrit_basis', handle_qutrit_basis)
register_handler('rand_unitary', handle_rand_unitary)
register_handler('rand_herm', handle_rand_herm)
register_handler('rand_stochastic', handle_rand_stochastic)
register_handler('rand_super', handle_rand_super)
register_handler('rand_super_bcsz', handle_rand_super_bcsz)
register_handler('rand_kraus_map', handle_rand_kraus_map)
register_handler('commutator', handle_commutator)
register_handler('projection', handle_projection)
register_handler('identity', handle_identity)
register_handler('qeye_like', handle_qeye_like)
register_handler('qzero_like', handle_qzero_like)
register_handler('qdiags', handle_qdiags)
register_handler('expand_operator', handle_expand_operator)
register_handler('qft', handle_qft)
register_handler('qutrit_ops', handle_qutrit_ops)
register_handler('composite', handle_composite)
register_handler('spin_j_set', handle_spin_j_set)
register_handler('spin_jx', handle_spin_jx)
register_handler('spin_jy', handle_spin_jy)
register_handler('spin_jz', handle_spin_jz)
register_handler('spin_jp', handle_spin_jp)
register_handler('spin_jm', handle_spin_jm)
register_handler('squeezing', handle_squeezing)
register_handler('fcreate', handle_fcreate)
register_handler('fdestroy', handle_fdestroy)
register_handler('swap_operator', handle_swap_operator)
register_handler('enr_destroy', handle_enr_destroy)
register_handler('enr_identity', handle_enr_identity)
register_handler('ssesolve', handle_ssesolve)
register_handler('fmmesolve', handle_fmmesolve)
register_handler('nm_mcsolve', handle_nm_mcsolve)
register_handler('propagator', handle_propagator)
register_handler('propagator_steadystate', handle_propagator_steadystate)
register_handler('steadystate_floquet', handle_steadystate_floquet)
register_handler('entropy_relative', handle_entropy_relative)
register_handler('variance', handle_variance)
register_handler('dnorm', handle_dnorm)
register_handler('avg_gate_fidelity', handle_avg_gate_fidelity)
register_handler('process_fidelity', handle_process_fidelity)
register_handler('unitarity', handle_unitarity)
register_handler('entangling_power', handle_entangling_power)
register_handler('bures_angle', handle_bures_angle)
register_handler('bures_dist', handle_bures_dist)
register_handler('hellinger_dist', handle_hellinger_dist)
register_handler('hilbert_dist', handle_hilbert_dist)
register_handler('log_negativity', handle_log_negativity)
register_handler('n_thermal', handle_n_thermal)
register_handler('correlation_2op_1t', handle_correlation_2op_1t)
register_handler('correlation_2op_2t', handle_correlation_2op_2t)
register_handler('correlation_3op', handle_correlation_3op)
register_handler('correlation_3op_1t', handle_correlation_3op_1t)
register_handler('correlation_3op_2t', handle_correlation_3op_2t)
register_handler('spectrum', handle_spectrum)
register_handler('spectrum_fft', handle_spectrum_fft)
register_handler('coherence_g1', handle_coherence_g1)
register_handler('coherence_g2', handle_coherence_g2)
register_handler('liouvillian', handle_liouvillian)
register_handler('lindblad_dissipator', handle_lindblad_dissipator)
register_handler('spre', handle_spre)
register_handler('spost', handle_spost)
register_handler('super_tensor', handle_super_tensor)
register_handler('to_chi', handle_to_chi)
register_handler('kraus_to_choi', handle_kraus_to_choi)
register_handler('kraus_to_super', handle_kraus_to_super)
register_handler('op_to_vector', handle_op_to_vector)
register_handler('vector_to_op', handle_vector_to_op)
register_handler('reshuffle', handle_reshuffle)
register_handler('tensor_contract', handle_tensor_contract)
register_handler('tensor_swap', handle_tensor_swap)
register_handler('subsystem_apply', handle_subsystem_apply)
register_handler('spin_wigner', handle_spin_wigner)
register_handler('spin_q_function', handle_spin_q_function)
register_handler('br_tensor', handle_br_tensor)
register_handler('brterm', handle_brterm)
register_handler('brcrossterm', handle_brcrossterm)
register_handler('countstat_current', handle_countstat_current)
register_handler('countstat_noise', handle_countstat_noise)
register_handler('floquet_modes', handle_floquet_modes)
register_handler('floquet_modes_t', handle_floquet_modes_t)
register_handler('floquet_modes_table', handle_floquet_modes_table)
register_handler('floquet_modes_lookup', handle_floquet_modes_lookup)
register_handler('floquet_states', handle_floquet_states)
register_handler('floquet_states_t', handle_floquet_states_t)
register_handler('floquet_wavefunction', handle_floquet_wavefunction)
register_handler('floquet_wavefunction_t', handle_floquet_wavefunction_t)
register_handler('floquet_decomposition', handle_floquet_decomposition)
register_handler('floquet_me_rates', handle_floquet_me_rates)
register_handler('floquet_tensor', handle_floquet_tensor)
register_handler('enr_tensor', handle_enr_tensor)
register_handler('enr_ptrace', handle_enr_ptrace)
register_handler('enr_state_dicts', handle_enr_state_dicts)
register_handler('enr_nstates', handle_enr_nstates)
register_handler('scattering_prob', handle_scattering_prob)
register_handler('temporal_basis', handle_temporal_basis)
register_handler('temporal_scattered', handle_temporal_scattered)
register_handler('cv_correlation_matrix', handle_cv_correlation_matrix)
register_handler('cv_corr_field', handle_cv_corr_field)
register_handler('cv_corr_quadrature', handle_cv_corr_quadrature)
register_handler('cv_covariance', handle_cv_covariance)
register_handler('wigner_cov_matrix', handle_wigner_cov_matrix)
register_handler('wigner_transform', handle_wigner_transform)
register_handler('clebsch', handle_clebsch)
register_handler('convert_unit', handle_convert_unit)
register_handler('simdiag', handle_simdiag)
register_handler('ket2dm', handle_ket2dm)
register_handler('qpt', handle_qpt)
register_handler('iterated_fit', handle_iterated_fit)
register_handler('clifford_group', handle_clifford_group)
register_handler('enr_fock', handle_enr_fock)
register_handler('enr_thermal_dm', handle_enr_thermal_dm)
