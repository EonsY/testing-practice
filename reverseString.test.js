const reverseString = require("./reverseString")

it ('reverse abc', () => {
    expect(reverseString('abc')).toBe('cba')
})

it ('reverse with', () => {
    expect(reverseString('with')).toBe('htiw')
})

it ('reverse ling', () => {
    expect(reverseString('ling')).toBe('gnil')
})

it ('reverse john kaisen', () => {
    expect(reverseString('john kaisen')).toBe('nesiak nhoj')
})