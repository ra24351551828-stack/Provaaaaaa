import { conection } from "./connections.js"


export async function listarApple() {
  const comando = `
    SELECT * 
      FROM produtos_apple
  `

  let [registros] = await conection.query(comando);
  return registros;
}

export async function consultarApple(id) {
  const comando = `
    SELECT * 
      FROM produtos_apple
     WHERE id = ?
  `

  let [registros] = await conection.query(comando, [id]);
  return registros[0];
}


export async function filtrarPorNome(nome) {
  const comando = `
    SELECT * 
      FROM produtos_apple
     WHERE nome like ?
  `

  let [registros] = await conection.query(comando, ['%'+nome+'%']);
  return registros;
}



export async function inserirApple(novoApple) {
  const comando = `
    INSERT INTO produtos_apple (nome,categoria,modelo,capacidade_armazenamento,cor,preco,data_lancamento,status,descricao,criado_em,atualizado_em )
               values (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `

  let [info] = await conection.query(comando, [novoApple.nome, novoApple.categoria, novoApple.modelo,
    novoApple.capacidade_armazenamento,novoApple.cor,novoApple.preco,novoApple.data_lancamento,novoApple.status,novoApple.descricao,novoApple.criado_em,novoApple.atualizado_em ]);
  return info.insertId;
}



export async function alterarApple(id, novosDados) {
  const comando = `
    UPDATE produtos_apple
       SET nome = ?,
       categoria = ?,
       modelo = ?,
       capacidade_armazenamento = ?,
       cor = ?,
       preco,
       data_lancamento = ?,
       status = ?,
       descricao = ?,
       criado_em = ?,
       atualizado_em = ?,
     WHERE id = ?
  `

  let [info] = await conection.query(comando, [
    novosDados.nome,
    novosDados.categoria,
    novosDados.modelo,
    novosDados.capacidade_armazenamento,
    novosDados.cor,
    novosDados.preco,
    novosDados.data_lancamento,
    novosDados.status,
    novosDados.descricao,
    novosDados.criado_em,
    novosDados.atualizado_em,
    id
  ])
}


export async function removerApple(id) {
  const comando = `
    DELETE FROM produtos_apple      
          WHERE id = ?
  `

  let [info] = await conection.query(comando, [id]);
}