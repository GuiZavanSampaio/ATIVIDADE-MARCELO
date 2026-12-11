import type { ProdutoFormErrors, ProdutoFormValues } from '../types/produto';

export function validarProduto(v: ProdutoFormValues): ProdutoFormErrors {
  const erros: ProdutoFormErrors = {};

  if (!v.nome.trim()) erros.nome = 'O nome é obrigatório.';
  else if (v.nome.trim().length < 3) erros.nome = 'O nome deve ter no mínimo 3 caracteres.';

  if (!v.descricao.trim()) erros.descricao = 'A descrição é obrigatória.';
  else if (v.descricao.trim().length < 10)
    erros.descricao = 'A descrição deve ter no mínimo 10 caracteres.';

  if (!v.categoria.trim()) erros.categoria = 'Selecione uma categoria.';

  const preco = Number(v.preco.replace(',', '.'));
  if (!v.preco.trim()) erros.preco = 'O preço é obrigatório.';
  else if (Number.isNaN(preco)) erros.preco = 'Informe um preço válido.';
  else if (preco <= 0) erros.preco = 'O preço deve ser maior que zero.';

  const qtd = Number(v.quantidade);
  if (!v.quantidade.trim()) erros.quantidade = 'A quantidade é obrigatória.';
  else if (!Number.isInteger(qtd)) erros.quantidade = 'A quantidade deve ser um número inteiro.';
  else if (qtd < 0) erros.quantidade = 'A quantidade não pode ser negativa.';

  if (!v.sku.trim()) erros.sku = 'O código SKU é obrigatório.';

  return erros;
}

export const temErros = (erros: ProdutoFormErrors): boolean => Object.keys(erros).length > 0;
