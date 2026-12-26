const divs = [...document.querySelectorAll("div, p[id]")]
const tecnologias = [...document.querySelectorAll(".curso")]
const tecnologias1 = [...document.querySelectorAll(".c1")]
const tecnologias2 = [...document.querySelectorAll(".c2")]
const tecnologiatopdemais = document.querySelectorAll(".curso")[1]
const cursonumero1 = document.querySelector("#c1")
const divp = [...document.querySelectorAll("div > p")]

console.log(divs)
console.log(tecnologias)
console.log(tecnologias1)
console.log(tecnologias2)
console.log(tecnologiatopdemais)
console.log(cursonumero1)
console.log(divp)

tecnologias.map((v) => {
    if (v.id == "c3") {
        v.classList.add("destaque")
    }
})
tecnologias1.map((v) => {
    if (v.id == "c1") {
        v.classList.add("destaque")
    }
})
tecnologias2.map((v) => {
    if (v.id == "c9") {
        v.classList.add("destaque")
    }
})
