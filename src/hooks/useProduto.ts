import { useEffect, useState } from 'react';
import { HttpError } from '../services/api';
import { produtoService } from '../services/produtoService';
import type { Produto } from '../types/produto';

interface UseProdutoResult {
  produto: Produto | null;
  carregando: boolean;
  erro: string | null;
  naoEncontrado: boolean;
}

export function useProduto(id: string | undefined): UseProdutoResult {
  const [produto, setProduto] = useState<Produto | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      if (!id) {
        setNaoEncontrado(true);
        setCarregando(false);
        return;
      }
      setCarregando(true);
      setErro(null);
      setNaoEncontrado(false);
      try {
        const dados = await produtoService.buscarPorId(id);
        if (ativo) setProduto(dados);
      } catch (e) {
        if (!ativo) return;
        if (e instanceof HttpError && e.status === 404) setNaoEncontrado(true);
        else setErro(e instanceof Error ? e.message : 'Erro ao carregar o produto.');
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    void carregar();
    return () => {
      ativo = false;
    };
  }, [id]);

  return { produto, carregando, erro, naoEncontrado };
}
