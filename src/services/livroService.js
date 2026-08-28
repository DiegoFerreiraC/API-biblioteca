const supabase = require('../config/supabase');
const Livro = require('../entities/Livro');

async function listar() {
    const { data, error } = await supabase
        .from('livros')
        .select(`
            id,
            titulo,
            ano_publicacao,
            genero,
            autor_id,
            autores (
                id,
                nome,
                nacionalidade
            )
        `)
        .order('id', { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

async function buscarPorId(id) {
    const { data, error } = await supabase
        .from('livros')
        .select(`
            id,
            titulo,
            ano_publicacao,
            genero,
            autor_id,
            autores (
                id,
                nome,
                nacionalidade
            )
        `)
        .eq('id', id)
        .single();

    if (error || !data) {
        throw new Error('Livro não encontrado');
    }

    return data;
}

async function criar(dados) {

    const { data: autor, error: autorError } = await supabase
        .from('autores')
        .select('id')
        .eq('id', dados.autor_id)
        .single();

    if (autorError || !autor) {
        throw new Error('Autor não encontrado');
    }

    const livro = new Livro(
        dados.titulo.trim(),
        Number(dados.ano_publicacao),
        dados.genero || null,
        Number(dados.autor_id)
    );

    const { data, error } = await supabase
        .from('livros')
        .insert([livro])
        .select()
        .single();

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

async function remover(id) {
    await buscarPorId(id);

    const { error } = await supabase
        .from('livros')
        .delete()
        .eq('id', id);

    if (error) {
        throw new Error(error.message);
    }
}

module.exports = {
    listar,
    buscarPorId,
    criar,
    remover
};