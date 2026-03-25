// Custom Plotly.js bundle — only import chart types we actually use.
// To add a new chart type: import the module and add to Plotly.register().
// This keeps bundle size ~800KB instead of ~3MB (full plotly.js).

// @ts-expect-error — plotly.js/lib/core has no type declarations
import Plotly from 'plotly.js/lib/core'
// @ts-expect-error
import Scatter from 'plotly.js/lib/scatter'
// @ts-expect-error
import Bar from 'plotly.js/lib/bar'
// @ts-expect-error
import Heatmap from 'plotly.js/lib/heatmap'
// @ts-expect-error
import Contour from 'plotly.js/lib/contour'
// @ts-expect-error
import Scatter3d from 'plotly.js/lib/scatter3d'
// @ts-expect-error
import Surface from 'plotly.js/lib/surface'
// @ts-expect-error
import Mesh3d from 'plotly.js/lib/mesh3d'
// @ts-expect-error
import Scattergl from 'plotly.js/lib/scattergl'

Plotly.register([Scatter, Bar, Heatmap, Contour, Scatter3d, Surface, Mesh3d, Scattergl])

export default Plotly
