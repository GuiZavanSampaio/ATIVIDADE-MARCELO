export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  categoria: string;
  preco: number;
  quantidade: number;
  sku: string;
  dataCadastro: string;
}

export type NovoProduto = Omit<Produto, 'id'>;

export interface ProdutoFormValues {
  nome: string;
  descricao: string;
  categoria: string;
  preco: string;
  quantidade: string;
  sku: string;
}

export type ProdutoFormErrors = Partial<Record<keyof ProdutoFormValues, string>>;
