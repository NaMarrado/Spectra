// Single Plot component for the entire app.
// All viewers import { Plot } from '@/lib/plot-component'
// Uses factory pattern to connect react-plotly.js with our custom bundle.

import createPlotlyComponent from 'react-plotly.js/factory'
import Plotly from './plotly'

export const Plot = createPlotlyComponent(Plotly)
