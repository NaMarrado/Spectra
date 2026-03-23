import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const fmoPreset: NodeTypeDefinition = {
  id: 'quantum.fmo-preset',
  name: 'FMO Complex',
  category: 'sources',
  icon: '\u269B',
  inputs: [],
  outputs: [
    { name: 'transport_network', type: 'transport-network', label: 'Network', required: false },
  ],
  params: [],
  python_handler: 'fmo_complex',
}

const coherentTransport: NodeTypeDefinition = {
  id: 'quantum.coherent-transport',
  name: 'Coherent Transport',
  category: 'solvers',
  icon: '\u21C6',
  inputs: [
    { name: 'transport_network', type: 'transport-network', label: 'Network', required: true },
    { name: 'energy_input', type: 'spectrum', label: 'Energy Input', required: false },
  ],
  outputs: [
    { name: 'transport_efficiency', type: 'electrical', label: 'Efficiency', required: false },
    { name: 'energy_output', type: 'quantum-state', label: 'Dynamics', required: false },
  ],
  params: [
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 300, min: 1, max: 1000, step: 10 },
    { name: 'decoherence_rate', label: 'Decoherence Rate (cm\u207B\u00B9)', type: 'number', default: 50, min: 0, max: 500, step: 5 },
    { name: 'time_steps', label: 'Time Steps', type: 'number', default: 200, min: 50, max: 1000, step: 50 },
  ],
  python_handler: 'coherent_transport',
}

const quantumEfficiency: NodeTypeDefinition = {
  id: 'quantum.efficiency',
  name: 'Transport Efficiency',
  category: 'output',
  icon: '\u03B7',
  inputs: [
    { name: 'energy_output', type: 'quantum-state', label: 'Dynamics', required: true },
  ],
  outputs: [],
  params: [],
  python_handler: 'quantum_efficiency',
}

export function registerQuantumNodes() {
  registerNodeType(fmoPreset)
  registerNodeType(coherentTransport)
  registerNodeType(quantumEfficiency)
}
