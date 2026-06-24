import { conexao } from "@/lib/conexao";
import { Estoque } from "@/classes/Estoque";

export async function listarEstoques() {
    const [resultado] = await conexao.query(
        "SELECT ferramentas.nome, estoques.quantidade, estoques.quantidade_minima from estoques inner join ferramentas on ferramentas.id = estoques.ferramenta_id"
    );
    return resultado;
    
}

export async function buscarEstoquePorId(id: number) {
    const [resultado]: any = await conexao.query(
         "SELECT ferramentas. nome, estoque.quantidade, estoque.quantidade_minima from estoque WHERE ferramenta_id = ?"
         [id]
    );
    return resultado[0];

}

export async function cadastrarEstoque(estoque: Estoque) {
    const[resultado]: any = await conexao.query(
        "INSERT INTO estoques (ferramenta_id, quantidade, quantidade_minima, localizacao) VALUES (?,?,?,?)",
        [
            estoque.ferramenta_id,
            estoque.quantidade,
            estoque.estoqueMinimo,
            estoque.localizacao
        ]
    );
    return resultado.insertId;
    
}

export async function editarEstoque(id: number, estoque: Estoque) {
    const [resultado]: any = await conexao.query(
        "UPDATE estoques SET quantidade = ?, quantidade_minima = ?, localizacao = ? WHERE ferramenta_id = ?",
        [
            estoque.quantidade,
            estoque.estoqueMinimo,
            estoque.localizacao,
            id,
        ]
    );
    return resultado.affectedRows > 0;
    
}

export async function deletarEstoque(id: number) {
    const[resultado]: any = await conexao.query(
        "DELETE FROM estoques WHERE ferramenta_id = ?",
        [id]
    )
    return resultado.affectedRows > 0;
}