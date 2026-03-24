declare namespace Plotly {
  interface Data {
    x?: number[] | string[]
    y?: number[] | string[]
    z?: number[][] | number[]
    type?: string
    mode?: string
    name?: string
    line?: Record<string, unknown>
    marker?: Record<string, unknown>
    fill?: string
    fillcolor?: string
    colorscale?: string | [number, string][]
    reversescale?: boolean
    contours?: Record<string, unknown>
    width?: number | number[]
    xaxis?: string
    yaxis?: string
    [key: string]: unknown
  }

  interface Layout {
    [key: string]: unknown
  }
}
