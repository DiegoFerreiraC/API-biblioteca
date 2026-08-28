const supabase = require('../config/supabase');
const Autor = require('../entities/Autor');

async function listar() {
    const { data, error } = await supabase
        .from('autores')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
        throw new Error(error.message);
    }

    return data;
}

async function buscarPorId(id) {
    const { data, error } = await supabase
        .from('autores')
        .select('*')
        .eq('id', id)
        .single();

    if (error || !data) {
        throw new Error('Autor não encontrado');
    }

    return data;
}

async function criar(dados) {
    const autor = new Autor(
        dados.nome.trim(),
        dados.nacionalidade || null
    );

    const { data, error } = await supabase
        .from('autores')
        .insert([autor])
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
        .from('autores')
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