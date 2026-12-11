import { useNavigate } from 'react-router-dom';
import { ProdutoForm } from '../components/ProdutoForm';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProdutos } from '../hooks/useProdutos';
import type { NovoProduto } from '../types/produto';

export function CadastroProduto() {
  const navigate = useNavigate();
  const { criar } = useProdutos();
  const { notificar } = useNotificacao();

  async function salvar(dados: NovoProduto) {
    const novo = await criar(dados);
    notificar('sucesso', `Produto "${novo.nome}" cadastrado com sucesso.`);
    navigate('/');
  }

  return (
    <>
      <div className="titulo-pagina">
        <h1>Novo produto</h1>
      </div>
      <ProdutoForm textoBotao="Cadastrar" onSubmit={salvar} onCancelar={() => navigate('/')} />
    </>
  );
}
