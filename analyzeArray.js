const analyzeArray = array => {
  return {
    average: array.reduce((prev, current) => prev + current, 0)/array.length,
    min: Math.min(...array),
    max: Math.max(...array),
    length: array.length
  }
}

module.exports = analyzeArray