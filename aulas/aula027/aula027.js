function* cores() {
    yield 'Vermelho'
    yield 'Verde'
    yield 'Azul'
}

let cor = cores()
console.log(cor.next().value)
console.log(cor.next().value)
console.log(cor.next().value)
cor = cores()
console.log(cor.next().value)
console.log(cor.next().value)

function* perguntas() {
    const nome = yield 'Qual é o seu nome?'
    const cor = yield 'Qual é a sua cor favorita?'
    return `Seu nome é ${nome} e sua cor favorita é ${cor}`
}

const pgt = perguntas()
console.log(pgt.next().value)
console.log(pgt.next('Daniel').value)
console.log(pgt.next('Verde').value)

function* contador() {
    let i = 1
    while (true) {
        yield i++
        if (i > 7) {
            break
        }
    }
}

const cont = contador()
for (let c of cont) {
    console.log(c)
}
