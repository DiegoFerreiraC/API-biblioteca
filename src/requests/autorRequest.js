function validarAutor(req, res, next) {
    const { nome } = req.body;

    if (!nome || typeof nome !== 'string' || nome.trim() === '') {
        return res.status(400).json({
            erro: 'O nome do autor é obrigatório'
        });
    }

    next();
}

module.exports = validarAutor;