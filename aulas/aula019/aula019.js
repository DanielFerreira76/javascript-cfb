let n = 0
const max = 1000
while (n < max) {
    console.log("msg " + n)
    if (n > 10) {
        break
    }
    n++
}
let p = 0
for (let i = 0; i < max; i++) {
    if (i % 2 != 0) {
        continue
    }
    p++
}
console.log("Pares: " + p)
console.log("Fim")
