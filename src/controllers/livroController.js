const livroService = require('../services/livroService');

async function listar(req, res) {
    try {
        const livros = await livroService.listar();

        return res.status(200).json(livros);
    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function buscar(req, res) {
    try {
        const livro = await livroService.buscarPorId(
            req.params.id
        );

        return res.status(200).json(livro);
    } catch (error) {
        return res.status(404).json({
            erro: error.message
        });
    }
}

async function criar(req, res) {
    try {
        const livro = await livroService.criar(req.body);

        return res.status(201).json(livro);
    } catch (error) {
        return res.status(400).json({
            erro: error.message
        });
    }
}

async function remover(req, res) {
    try {
        await livroService.remover(req.params.id);

        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({
            erro: error.message
        });
    }
}

module.exports = {
    listar,
    buscar,
    criar,
    remover
};