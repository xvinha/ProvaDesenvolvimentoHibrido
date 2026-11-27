import { API_URL } from './config';

export async function listarProdutos() {
  const resposta = await fetch(`${API_URL}?limit=30`);
  const dados = await resposta.json();
  return dados.products;
}

export async function buscarProduto(id) {
  const resposta = await fetch(`${API_URL}/${id}`);
  return resposta.json();
}
