const soma = (n1=0, n2=0) => {return n1 + n2}
console.log(soma(14, 7))

const ola = n => "Olá " + n + "!"
console.log(ola("Daniel"))

const add = num => num + 10
console.log(add(39))

const somamaior = (...val) => {
    let s = 0
    for (let i of val) {
        s += i
    }
    return s
}
console.log(somamaior(2, 5, 45, 68))
