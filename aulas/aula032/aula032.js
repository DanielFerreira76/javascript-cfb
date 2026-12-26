const tecnologias = [...document.getElementsByClassName("curso")]
const tecnologias1 = [...document.getElementsByClassName("c1")]
const tecnologias2 = [...document.getElementsByClassName("c2")]
const tecnologiatopdemais = document.getElementsByClassName("curso")[1]
console.log(tecnologias)
console.log(tecnologias1)
console.log(tecnologias2)
console.log(tecnologiatopdemais)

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
