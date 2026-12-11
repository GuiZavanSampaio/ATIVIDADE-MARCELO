import { useContext } from 'react';
import { ProdutosContext, type ProdutosContextValue } from '../context/ProdutosContext';

export function useProdutos(): ProdutosContextValue {
  const ctx = useContext(ProdutosContext);
  if (!ctx) throw new Error('useProdutos deve ser usado dentro de <ProdutosProvider>.');
  return ctx;
}
