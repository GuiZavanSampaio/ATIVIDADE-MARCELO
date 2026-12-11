import { createContext, useCallback, useEffect, useState, type ReactNode } from 'react';
import { produtoService } from '../services/produtoService';
import type { NovoProduto, Produto } from '../types/produto';

export interface ProdutosContextValue {
  produtos: Produto[];
  carregando: boolean;
  erro: string | null;
  recarregar: () => Promise<void>;
  criar: (dados: NovoProduto) => Promise<Produto>;
  atualizar: (id: string, dados: NovoProduto) => Promise<Produto>;
  excluir: (id: string) => Promise<void>;
}

export const ProdutosContext = createContext<ProdutosContextValue | null>(null);

export function ProdutosProvider({ children }: { children: ReactNode }) {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const recarregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      setProdutos(await produtoService.listar());
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Erro ao carregar produtos.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void recarregar();
  }, [recarregar]);

  const criar = useCallback(async (dados: NovoProduto) => {
    const novo = await produtoService.criar(dados);
    setProdutos((atual) => [...atual, novo]);
    return novo;
  }, []);

  const atualizar = useCallback(async (id: string, dados: NovoProduto) => {
    const atualizado = await produtoService.atualizar(id, dados);
    setProdutos((atual) => atual.map((p) => (p.id === id ? atualizado : p)));
    return atualizado;
  }, []);

  const excluir = useCallback(async (id: string) => {
    await produtoService.excluir(id);
    setProdutos((atual) => atual.filter((p) => p.id !== id));
  }, []);

  return (
    <ProdutosContext.Provider
      value={{ produtos, carregando, erro, recarregar, criar, atualizar, excluir }}
    >
      {children}
    </ProdutosContext.Provider>
  );
}
