function aluno(nome, nota) {
    this.nome = nome
    this.nota = nota
    this.dados_anonimos = function() {
        setTimeout(function() {
            console.log(this.nome)
            console.log(this.nota)
        }, 1500)
    }

    this.dados_arrow = function() {
        setTimeout(() => {
            console.log(this.nome)
            console.log(this.nota)
        }, 1500)
    }
}

const aluno1 = new aluno('Daniel', 10)
aluno1.dados_anonimos()
aluno1.dados_arrow()
