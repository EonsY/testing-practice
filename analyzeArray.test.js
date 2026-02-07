const analyzeArray = require('./analyzeArray');

it ('Average of array: value', () => {
    expect(analyzeArray([1, 2, 3]).average).toBe(2)
})

it ('Min of array: value', () => {
    expect(analyzeArray([1, 2, 3]).min).toBe(1)
})

it ('Max of array: value', () => {
    expect(analyzeArray([1, 2, 3]).max).toBe(3)
})

it ('Length of array: value', () => {
    expect(analyzeArray([1, 2, 3]).length).toBe(3)
})

it ('Expected object output', () => {
    expect(analyzeArray([1, 2, 3])).toStrictEqual({average: 2, min: 1, max: 3, length: 3})
})

it ('Expected object output', () => {
    expect(analyzeArray([3, 3, 6])).toStrictEqual({average: 4, min: 3, max: 6, length: 3})
})

it ('Expected object output', () => {
    expect(analyzeArray([3, 3, 6, 3, 5])).toStrictEqual({average: 4, min: 3, max: 6, length: 5})
})