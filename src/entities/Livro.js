class Livro {
    constructor(titulo,ano_publicacao,genero = null,autor_id) {
        this.titulo = titulo;
        this.ano_publicacao = ano_publicacao;
        this.genero = genero;
        this.autor_id = autor_id;
    }
}

module.exports = Livro;