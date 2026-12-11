import { useMemo, useState } from 'react';
import type { Produto } from '../types/produto';

export function useFiltroProdutos(produtos: Produto[]) {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');

  const categorias = useMemo(
    () => [...new Set(produtos.map((p) => p.categoria))].sort((a, b) => a.localeCompare(b)),
    [produtos],
  );

  const filtrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return produtos.filter(
      (p) =>
        (!termo || p.nome.toLowerCase().includes(termo)) &&
        (!categoria || p.categoria === categoria),
    );
  }, [produtos, busca, categoria]);

  const limpar = () => {
    setBusca('');
    setCategoria('');
  };

  return { busca, setBusca, categoria, setCategoria, categorias, filtrados, limpar };
}
