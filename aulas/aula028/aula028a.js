// let e = document.getElementsByTagName("div")
// e = [...e]
// e.map((v, i) => {
//     v.innerHTML = i
// })

// const val = Array.prototype.map.call(e, ({innerHTML}) => innerHTML)
// console.log(val)

const conv = (e) => parseInt(e)
const dobro = (e) => e * 2
let num = ['1', '2', '3', '4', '5'].map(dobro)
console.log(num)
