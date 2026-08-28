const autorService = require('../services/autorService');

async function listar(req, res) {
    try {
        const autores = await autorService.listar();

        return res.status(200).json(autores);
    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function buscar(req, res) {
    try {
        const autor = await autorService.buscarPorId(req.params.id);

        return res.status(200).json(autor);
    } catch (error) {
        return res.status(404).json({
            erro: error.message
        });
    }
}

async function criar(req, res) {
    try {
        const autor = await autorService.criar(req.body);

        return res.status(201).json(autor);
    } catch (error) {
        return res.status(500).json({
            erro: error.message
        });
    }
}

async function remover(req, res) {
    try {
        await autorService.remover(req.params.id);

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