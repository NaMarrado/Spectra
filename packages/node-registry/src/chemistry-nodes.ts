import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const moleculeNode: NodeTypeDefinition = {
  id: 'chemistry.molecule',
  name: 'Molecule',
  category: 'sources',
  icon: '\u2B21',
  inputs: [],
  outputs: [
    { name: 'molecule', type: 'molecule', label: 'Molecule', required: false },
  ],
  params: [
    { name: 'compound', label: 'Compound', type: 'search', default: null, searchHandler: 'molecule_search' },
  ],
  python_handler: 'molecule',
  tags: ['chemistry'],
}

const speciesListNode: NodeTypeDefinition = {
  id: 'chemistry.species-list',
  name: 'Species List',
  category: 'structures',
  icon: '\u2630',
  inputs: [
    { name: 'in_1', type: 'molecule', label: 'Species 1', required: false },
  ],
  outputs: [
    { name: 'species_list', type: 'reaction', label: 'Species', required: false },
  ],
  params: [
    { name: 'stoichiometry', label: 'Coefficients (comma-separated)', type: 'text', default: '1' },
    { name: 'phases', label: 'Phases (comma-separated: gas/liquid/solid)', type: 'text', default: 'gas' },
  ],
  python_handler: 'species_list',
  tags: ['chemistry'],
}

const reactionNode: NodeTypeDefinition = {
  id: 'chemistry.reaction',
  name: 'Reaction',
  category: 'structures',
  icon: '\u2192',
  inputs: [
    { name: 'reactants', type: 'reaction', label: 'Reactants', required: true },
    { name: 'products', type: 'reaction', label: 'Products', required: false },
  ],
  outputs: [
    { name: 'reaction', type: 'reaction', label: 'Reaction', required: false },
  ],
  params: [
    { name: 'rate_forward', label: 'Forward Rate k\u2081 (L/mol\u00B7s)', type: 'number', default: 0.1, step: 0.01 },
    { name: 'rate_reverse', label: 'Reverse Rate k\u208B\u2081 (L/mol\u00B7s)', type: 'number', default: 0.01, step: 0.01 },
    { name: 'activation_energy', label: 'E\u2090 (kJ/mol)', type: 'number', default: 50, step: 1 },
  ],
  python_handler: 'reaction',
  tags: ['chemistry'],
}

const kineticsSolverNode: NodeTypeDefinition = {
  id: 'chemistry.kinetics-solver',
  name: 'Kinetics Solver',
  category: 'solvers',
  icon: '\u2202',
  inputs: [
    { name: 'reaction', type: 'reaction', label: 'Reaction', required: true },
  ],
  outputs: [
    { name: 'concentration_data', type: 'concentration-data', label: 'Concentrations', required: false },
  ],
  params: [
    { name: 'concentration_1', label: '[A]\u2080 (mol/L)', type: 'number', default: 1.0, step: 0.1 },
    { name: 'concentration_2', label: '[B]\u2080 (mol/L)', type: 'number', default: 1.0, step: 0.1 },
    { name: 'time_span', label: 'Time Span (s)', type: 'number', default: 10, step: 1 },
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 298.15, step: 5 },
    {
      name: 'method',
      label: 'Integration Method',
      type: 'select',
      default: 'RK45',
      options: [
        { label: 'RK45 (default)', value: 'RK45' },
        { label: 'RK23 (lower order)', value: 'RK23' },
        { label: 'DOP853 (high order)', value: 'DOP853' },
        { label: 'Radau (stiff)', value: 'Radau' },
        { label: 'BDF (stiff)', value: 'BDF' },
        { label: 'LSODA (auto stiff)', value: 'LSODA' },
      ],
    },
    { name: 'rtol', label: 'Relative Tolerance', type: 'number', default: 0.001, step: 0.0001 },
    { name: 'atol', label: 'Absolute Tolerance', type: 'number', default: 0.000001, step: 0.0000001 },
    { name: 'max_step', label: 'Max Step (s)', type: 'number', default: 1e308, step: 0.01 },
    { name: 'first_step', label: 'First Step (s)', type: 'number', default: 0, step: 0.01 },
    { name: 'min_step', label: 'Min Step (s)', type: 'number', default: 0, step: 0.001 },
    { name: 'n_points', label: 'Output Points', type: 'number', default: 200, step: 10 },
  ],
  python_handler: 'kinetics_solver',
  tags: ['chemistry'],
}

const thermodynamicsNode: NodeTypeDefinition = {
  id: 'chemistry.thermodynamics',
  name: 'Thermodynamics',
  category: 'analysis',
  icon: '\u0394',
  inputs: [
    { name: 'reaction', type: 'reaction', label: 'Reaction', required: true },
  ],
  outputs: [
    { name: 'thermodynamics', type: 'thermodynamics-data', label: 'Results', required: false },
  ],
  params: [
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 298.15, step: 5 },
  ],
  python_handler: 'thermodynamics',
  tags: ['chemistry'],
}

const elementLookupNode: NodeTypeDefinition = {
  id: 'chemistry.element-lookup',
  name: 'Element Lookup',
  category: 'sources',
  icon: 'El',
  inputs: [],
  outputs: [
    { name: 'molecule', type: 'molecule', label: 'Element', required: false },
  ],
  params: [
    { name: 'symbol', label: 'Element Symbol', type: 'text', default: 'Fe' },
  ],
  python_handler: 'element_lookup',
  tags: ['chemistry'],
}

const criticalPropertyEstimatorNode: NodeTypeDefinition = {
  id: 'chemistry.critical-property-estimator',
  name: 'Critical Property Estimator',
  category: 'analysis',
  icon: 'Tc',
  inputs: [
    { name: 'molecule', type: 'molecule', label: 'Molecule', required: true },
  ],
  outputs: [
    { name: 'molecule', type: 'molecule', label: 'Molecule', required: false },
  ],
  params: [
    {
      name: 'target',
      label: 'Estimate Property',
      type: 'select',
      default: 'T',
      options: [
        { label: 'Critical Temperature Tc (K)', value: 'T' },
        { label: 'Critical Pressure Pc (Pa)', value: 'P' },
        { label: 'Critical Volume Vc (m³/mol)', value: 'V' },
      ],
    },
  ],
  python_handler: 'critical_property_estimator',
  tags: ['chemistry'],
}

export function registerChemistryNodes() {
  registerNodeType(moleculeNode)
  registerNodeType(speciesListNode)
  registerNodeType(reactionNode)
  registerNodeType(kineticsSolverNode)
  registerNodeType(thermodynamicsNode)
  registerNodeType(elementLookupNode)
  registerNodeType(criticalPropertyEstimatorNode)
}
