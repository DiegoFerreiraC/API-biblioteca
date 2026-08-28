const express = require('express');

const autorController = require('./controllers/autorController');
const livroController = require('./controllers/livroController');

const autorRequest = require('./requests/autorRequest');
const livroRequest = require('./requests/livroRequest');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        mensagem: 'API da Biblioteca funcionando!'
    });
});

app.get('/autores',autorController.listar);
app.get('/autores/:id',autorController.buscar);
app.post('/autores',autorRequest,autorController.criar);
app.delete('/autores/:id',autorController.remover);

app.get('/livros',livroController.listar);
app.get('/livros/:id',livroController.buscar);
app.post('/livros',livroRequest,livroController.criar);
app.delete('/livros/:id',livroController.remover);

app.use((req, res) => {
    res.status(404).json({
        erro: 'Endpoint não encontrado'
    });
});


module.exports = app;