import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const moleculeNode: NodeTypeDefinition = {
  id: 'chemistry.molecule',
  name: 'Molecule',
  category: 'materials',
  icon: '\u2B21',
  inputs: [],
  outputs: [
    { name: 'molecule', type: 'molecule', label: 'Molecule', required: false },
  ],
  params: [
    { name: 'formula', label: 'Formula', type: 'select', default: 'H2O', options: [
      { label: 'H\u2082 (Hydrogen)', value: 'H2' },
      { label: 'O\u2082 (Oxygen)', value: 'O2' },
      { label: 'H\u2082O (Water)', value: 'H2O' },
      { label: 'CO\u2082 (Carbon Dioxide)', value: 'CO2' },
      { label: 'CH\u2084 (Methane)', value: 'CH4' },
      { label: 'NH\u2083 (Ammonia)', value: 'NH3' },
      { label: 'N\u2082 (Nitrogen)', value: 'N2' },
      { label: 'C\u2082H\u2085OH (Ethanol)', value: 'C2H5OH' },
    ]},
  ],
  python_handler: 'molecule',
  tags: ['chemistry'],
}

const reactionNode: NodeTypeDefinition = {
  id: 'chemistry.reaction',
  name: 'Reaction',
  category: 'structures',
  icon: '\u2192',
  inputs: [
    { name: 'reactant_1', type: 'molecule', label: 'Reactant 1', required: true },
    { name: 'reactant_2', type: 'molecule', label: 'Reactant 2', required: false },
  ],
  outputs: [
    { name: 'reaction', type: 'reaction', label: 'Reaction', required: false },
  ],
  params: [
    { name: 'rate_forward', label: 'Forward Rate (k\u2081)', type: 'number', default: 0.1, min: 0.001, max: 100, step: 0.01 },
    { name: 'rate_reverse', label: 'Reverse Rate (k\u208B\u2081)', type: 'number', default: 0.01, min: 0, max: 100, step: 0.01 },
    { name: 'activation_energy', label: 'E\u2090 (kJ/mol)', type: 'number', default: 50, min: 0, max: 500, step: 1 },
  ],
  python_handler: 'reaction',
  tags: ['chemistry'],
}

const kineticsSolver: NodeTypeDefinition = {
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
    { name: 'concentration_1', label: '[A]\u2080 (mol/L)', type: 'number', default: 1.0, min: 0.01, max: 10, step: 0.1 },
    { name: 'concentration_2', label: '[B]\u2080 (mol/L)', type: 'number', default: 1.0, min: 0.01, max: 10, step: 0.1 },
    { name: 'time_span', label: 'Time (s)', type: 'number', default: 10, min: 0.1, max: 1000, step: 1 },
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 298.15, min: 100, max: 1000, step: 5 },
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
    { name: 'thermodynamics', type: 'cost', label: 'Results', required: false },
  ],
  params: [
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 298.15, min: 100, max: 1000, step: 5 },
    { name: 'entropy_change', label: '\u0394S (kJ/K)', type: 'number', default: -0.1, min: -1, max: 1, step: 0.01 },
  ],
  python_handler: 'thermodynamics',
  tags: ['chemistry'],
}

export function registerChemistryNodes() {
  registerNodeType(moleculeNode)
  registerNodeType(reactionNode)
  registerNodeType(kineticsSolver)
  registerNodeType(thermodynamicsNode)
}
