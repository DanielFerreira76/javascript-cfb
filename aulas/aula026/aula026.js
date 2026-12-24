const soma = (...valores) => {
    const somar = val => {
        let res = 0
        for (let i of val) {
            res += i
        }
        return res
    }
    return somar(valores)
}
v = [7, 6, 25]
console.log(soma(...v))
