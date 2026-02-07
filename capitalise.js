function capitalise(string) {
    if (string === '') {
        return ''
    } else if (typeof string !== 'string') {
        return 'Please enter string'
    }
    return string.replace(/^./, match => match.toUpperCase())
}

module.exports = capitalise