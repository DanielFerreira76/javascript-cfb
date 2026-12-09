function* cores() {
    yield 'Vermelho'
    yield 'Verde'
    yield 'Azul'
}

let itc = cores()
console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
itc = cores()
console.log(itc.next().value)
console.log(itc.next().value)

function* perguntas() {
    const nome = yield 'Qual é o seu nome?'
    const cor = yield 'Qual é a sua cor favorita?'
    return `Seu nome é ${nome} e sua cor favorita é ${cor}`
}

const itr = perguntas()
console.log(itr.next().value)
console.log(itr.next('Daniel').value)
console.log(itr.next('Verde').value)

function* contador() {
    let i = 1
    while (true) {
        yield i++
        if (i > 7) {
            break
        }
    }
}

const itp = contador()
for (let c of itp) {
    console.log(c)
}