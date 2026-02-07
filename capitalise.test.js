const capitalise = require('./capitalise')

it('capitalise orange', () => {
    expect(capitalise('orange')).toBe('Orange')
})

it('capitalise car', () => {
    expect(capitalise('car')).toBe('Car')
})

it('capitalise bomb', () => {
    expect(capitalise('bomb')).toBe('Bomb')
})

it ('empty string entered', () => {
    expect(capitalise('')).toBe('')
})

it ('number entered', () => {
    expect(capitalise(9)).toBe('Please enter string')
})

it ('undefined value', () => {
    expect(capitalise(undefined)).toBe('Please enter string')
})