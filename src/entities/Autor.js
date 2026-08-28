class Autor {
    constructor(nome, nacionalidade = null) {
        this.nome = nome;
        this.nacionalidade = nacionalidade;
    }
}

module.exports = Autor;