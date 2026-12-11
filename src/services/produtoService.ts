import type { NovoProduto, Produto } from '../types/produto';
import { request } from './api';

const RECURSO = '/produtos';

export const produtoService = {
  listar(): Promise<Produto[]> {
    return request<Produto[]>(RECURSO);
  },

  buscarPorId(id: string): Promise<Produto> {
    return request<Produto>(`${RECURSO}/${encodeURIComponent(id)}`);
  },

  criar(produto: NovoProduto): Promise<Produto> {
    return request<Produto>(RECURSO, {
      method: 'POST',
      body: JSON.stringify(produto),
    });
  },

  atualizar(id: string, produto: NovoProduto): Promise<Produto> {
    return request<Produto>(`${RECURSO}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify({ ...produto, id }),
    });
  },

  async excluir(id: string): Promise<void> {
    await request<unknown>(`${RECURSO}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },
  async skuEmUso(sku: string, ignorarId?: string): Promise<boolean> {
    const produtos = await request<Produto[]>(RECURSO);
    const alvo = sku.trim().toLowerCase();
    return produtos.some((p) => p.sku.trim().toLowerCase() === alvo && p.id !== ignorarId);
  },
};
