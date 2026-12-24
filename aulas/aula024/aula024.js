const f = function(...val) {
    r = 0
    for (let i of val) {
        r += i
    }
    return r
}

console.log(f(10, 5, 7))

const f1 = new Function("n1=0", "n2=0", "n3=0", "n4=0", "return n1 * n2 * n3 * n4")
console.log(f1(3, 7, 2, 3))
