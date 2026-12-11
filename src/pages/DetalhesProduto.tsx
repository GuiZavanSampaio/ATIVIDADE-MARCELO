import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alerta } from '../components/Alerta';
import { Carregando } from '../components/Carregando';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProduto } from '../hooks/useProduto';
import { useProdutos } from '../hooks/useProdutos';
import { formatarData, formatarPreco, LIMITE_ESTOQUE_BAIXO } from '../utils/formatadores';

export function DetalhesProduto() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const { excluir } = useProdutos();
  const { notificar } = useNotificacao();
  const [confirmando, setConfirmando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);

  if (carregando) return <Carregando texto="Carregando produto..." />;

  if (naoEncontrado || (!produto && !erro)) {
    return (
      <Alerta tipo="erro" titulo="Produto não encontrado" acao={<Link to="/" className="btn btn-primario">Voltar à listagem</Link>}>
        Não existe produto cadastrado com o identificador “{id}”.
      </Alerta>
    );
  }

  if (erro || !produto) {
    return (
      <Alerta tipo="erro" titulo="Erro ao carregar" acao={<Link to="/" className="btn btn-primario">Voltar</Link>}>
        {erro}
      </Alerta>
    );
  }

  const atual = produto;

  async function confirmarExclusao() {
    if (excluindo) return;
    setExcluindo(true);
    try {
      await excluir(atual.id);
      notificar('sucesso', `Produto "${atual.nome}" excluído com sucesso.`);
      navigate('/');
    } catch (e) {
      notificar('erro', e instanceof Error ? e.message : 'Erro ao excluir o produto.');
      setExcluindo(false);
      setConfirmando(false);
    }
  }

  const itens: [string, ReactNode][] = [
    ['ID', atual.id],
    ['Código SKU', <code key="sku">{atual.sku}</code>],
    ['Categoria', atual.categoria],
    ['Preço', formatarPreco(atual.preco)],
    [
      'Quantidade em estoque',
      <span key="qtd" className={atual.quantidade < LIMITE_ESTOQUE_BAIXO ? 'badge badge-baixo' : 'badge'}>
        {atual.quantidade} {atual.quantidade < LIMITE_ESTOQUE_BAIXO && '· estoque baixo'}
      </span>,
    ],
    ['Data de cadastro', formatarData(atual.dataCadastro)],
  ];

  return (
    <>
      <div className="titulo-pagina">
        <h1>{atual.nome}</h1>
        <div className="acoes">
          <Link to="/" className="btn btn-secundario">Voltar</Link>
          <Link to={`/produtos/${atual.id}/editar`} className="btn btn-primario">Editar</Link>
          <button type="button" className="btn btn-perigo" onClick={() => setConfirmando(true)}>
            Excluir
          </button>
        </div>
      </div>

      <article className="detalhes">
        <p className="detalhes-descricao">{atual.descricao}</p>
        <dl className="detalhes-lista">
          {itens.map(([rotulo, valor]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{valor}</dd>
            </div>
          ))}
        </dl>
      </article>

      <ConfirmDialog
        aberto={confirmando}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${atual.nome}"? Esta ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={() => void confirmarExclusao()}
        onCancelar={() => setConfirmando(false)}
      />
    </>
  );
}
