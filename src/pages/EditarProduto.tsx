import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alerta } from '../components/Alerta';
import { Carregando } from '../components/Carregando';
import { ProdutoForm } from '../components/ProdutoForm';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProduto } from '../hooks/useProduto';
import { useProdutos } from '../hooks/useProdutos';
import type { NovoProduto } from '../types/produto';

export function EditarProduto() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { produto, carregando, erro, naoEncontrado } = useProduto(id);
  const { atualizar } = useProdutos();
  const { notificar } = useNotificacao();

  async function salvar(dados: NovoProduto) {
    if (!id) return;
    const atualizado = await atualizar(id, dados);
    notificar('sucesso', `Produto "${atualizado.nome}" atualizado com sucesso.`);
    navigate(`/produtos/${id}`);
  }

  if (carregando) return <Carregando texto="Carregando produto..." />;

  if (naoEncontrado || (!produto && !erro)) {
    return (
      <Alerta tipo="erro" titulo="Produto não encontrado" acao={<Link to="/" className="btn btn-primario">Voltar à listagem</Link>}>
        O produto solicitado não existe ou foi removido.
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

  return (
    <>
      <div className="titulo-pagina">
        <h1>Editar produto</h1>
      </div>
      <ProdutoForm
        key={produto.id}
        produto={produto}
        textoBotao="Salvar alterações"
        onSubmit={salvar}
        onCancelar={() => navigate(-1)}
      />
    </>
  );
}
