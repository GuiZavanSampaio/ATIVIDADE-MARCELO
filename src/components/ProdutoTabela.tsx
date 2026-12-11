import { Link } from 'react-router-dom';
import type { Produto } from '../types/produto';
import { formatarPreco, LIMITE_ESTOQUE_BAIXO } from '../utils/formatadores';

interface ProdutoTabelaProps {
  produtos: Produto[];
  onExcluir: (produto: Produto) => void;
}

export function ProdutoTabela({ produtos, onExcluir }: ProdutoTabelaProps) {
  return (
    <div className="tabela-wrapper">
      <table className="tabela">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Categoria</th>
            <th>Preço</th>
            <th>Quantidade</th>
            <th>SKU</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td data-label="Nome" className="celula-nome">{p.nome}</td>
              <td data-label="Categoria">{p.categoria}</td>
              <td data-label="Preço">{formatarPreco(p.preco)}</td>
              <td data-label="Quantidade">
                <span className={p.quantidade < LIMITE_ESTOQUE_BAIXO ? 'badge badge-baixo' : 'badge'}>
                  {p.quantidade}
                </span>
              </td>
              <td data-label="SKU"><code>{p.sku}</code></td>
              <td data-label="Ações">
                <div className="acoes">
                  <Link to={`/produtos/${p.id}`} className="btn btn-pequeno btn-secundario">
                    Ver
                  </Link>
                  <Link to={`/produtos/${p.id}/editar`} className="btn btn-pequeno btn-primario">
                    Editar
                  </Link>
                  <button
                    type="button"
                    className="btn btn-pequeno btn-perigo"
                    onClick={() => onExcluir(p)}
                  >
                    Excluir
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
