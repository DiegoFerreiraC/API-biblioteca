function validarLivro(req, res, next) {
    const {
        titulo,
        ano_publicacao,
        autor_id
    } = req.body;

    if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({
            erro: 'O título do livro é obrigatório'
        });
    }

    if (!ano_publicacao || !Number.isInteger(Number(ano_publicacao))) {
        return res.status(400).json({
            erro: 'O ano de publicação é obrigatório e deve ser um número'
        });
    }

    if (!autor_id) {
        return res.status(400).json({
            erro: 'O autor é obrigatório'
        });
    }

    next();
}

module.exports = validarLivro;