const emprestimoRepository = require('../repository/emprestimo_repository');
const devolucaoRepository = require('../repository/devolucao_repository');

async function retirarLivro() {
  if (devolucao) {
    await devolucaoRepository.inserir(devolucao) 
    if (dataRetirada && dataEntrega && nomeCliente && nomelivros) {
      return await emprestimoRepository.inserir(emprestimo)
    } 
    else{
      //Erro
      throw { id: 400, msg: "Data de retirada, data de entrega, nome do cliente e nome dos livros incorretos."};
    }
  }
  else{
    throw { id: 401, msg: "O livo está emprestado, retirada não autorizada."};
  }

}

module.exports = {
  retirarLivro
}