const caesarCipher = require('./ceaserCipher');

it ('cipher abc with key 3', () => {
    expect(caesarCipher('abc', 3)).toBe('def')
})

it ('cipher abcde with key 2', () => {
    expect(caesarCipher('abcde', 2)).toBe('cdefg')
})

it ('cipher defg with key 10', () => {
    expect(caesarCipher('defg', 2)).toBe('fghi')
})

it ('cipher aBc with key 3', () => {
    expect(caesarCipher('aBc', 3)).toBe('dEf')
})

it ('cipher xyz with key 3', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc')
})

it ('cipher HeLLo with key 3', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr')
})

it ('cipher Hello, World! with key 3', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!')
})