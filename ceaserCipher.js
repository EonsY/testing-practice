function caesarCipher(string, key) {
    const alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
    let newArr = []
    string
    .split('')
    .forEach(char => {
        if (alphabet.indexOf(char) === -1 && alphabet.indexOf(char.toLowerCase()) === -1) {
            newArr.push(char)
        } else if (char === char.toUpperCase()) {
            newArr
            .push(alphabet[(alphabet.indexOf(char.toLowerCase()) + (key % 26)) % 26].toUpperCase())
        } else {
            newArr.push(alphabet[(alphabet.indexOf(char) + (key % 26)) % 26])
        }
    })
    return newArr.join('')
}

module.exports =  caesarCipher