const calculator = require('./calculator');

it ('add 1 and 2', () => {
    expect(calculator.add(1, 2)).toBe(3)
})

it ('add 5 and 5', () => {
    expect(calculator.add(5, 5)).toBe(10)
})

it ('add 6 and 6', () => {
    expect(calculator.add(6, 6)).toBe(12)
})

it ('add 576 and 8999', () => {
    expect(calculator.add(576, 8999)).toBe(9575)
})

it ('subtract 1 and 2', () => {
    expect(calculator.subtract(1, 2)).toBe(-1)
})

it ('subtract 6 and 4', () => {
    expect(calculator.subtract(6, 4)).toBe(2)
})

it ('multiply 1 and 1', () => {
    expect(calculator.multiply(1, 1)).toBe(1)
})

it ('multiply 2 and 2', () => {
    expect(calculator.multiply(2, 2)).toBe(4)
})

it ('divide 2 and 2', () => {
    expect(calculator.divide(2, 2)).toBe(1)
})

it ('divide 4 and 2', () => {
    expect(calculator.divide(4, 2)).toBe(2)
})

it ('divide 10 and 2', () => {
    expect(calculator.divide(10, 2)).toBe(5)
})