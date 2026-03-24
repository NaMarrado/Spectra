export function interpolate1D(xArr: number[], yArrays: number[][], step: number): { x: number[]; ys: number[][] } {
  if (xArr.length < 2 || step <= 0) return { x: xArr, ys: yArrays }
  const xMin = xArr[0]
  const xMax = xArr[xArr.length - 1]
  const newX: number[] = []
  const newYs: number[][] = yArrays.map(() => [])

  for (let x = xMin; x <= xMax; x += step) {
    let lo = 0
    let hi = xArr.length - 1
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1
      if (xArr[mid] <= x) lo = mid; else hi = mid
    }
    const frac = xArr[hi] === xArr[lo] ? 0 : (x - xArr[lo]) / (xArr[hi] - xArr[lo])
    newX.push(Math.round(x * 1e8) / 1e8)
    for (let i = 0; i < yArrays.length; i++) {
      newYs[i].push(yArrays[i][lo] + frac * (yArrays[i][hi] - yArrays[i][lo]))
    }
  }
  return { x: newX, ys: newYs }
}
