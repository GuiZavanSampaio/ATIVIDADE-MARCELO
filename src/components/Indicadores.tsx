import type { Produto } from '../types/produto';
import { LIMITE_ESTOQUE_BAIXO } from '../utils/formatadores';

interface Props {
  produtos: Produto[];
}

export function Indicadores({ produtos }: Props) {
  const totalUnidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);
  const estoqueBaixo = produtos.filter((p) => p.quantidade < LIMITE_ESTOQUE_BAIXO).length;

  return (
    <section className="indicadores">
      <div className="indicador">
        <span className="indicador-valor">{produtos.length}</span>
        <span className="indicador-rotulo">Produtos cadastrados</span>
      </div>
      <div className="indicador">
        <span className="indicador-valor">{totalUnidades}</span>
        <span className="indicador-rotulo">Unidades em estoque</span>
      </div>
      <div className={estoqueBaixo > 0 ? 'indicador indicador-alerta' : 'indicador'}>
        <span className="indicador-valor">{estoqueBaixo}</span>
        <span className="indicador-rotulo">Estoque baixo (menos de {LIMITE_ESTOQUE_BAIXO})</span>
      </div>
    </section>
  );
}
