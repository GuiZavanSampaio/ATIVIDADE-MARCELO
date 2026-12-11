import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Alerta } from '../components/Alerta';
import { Carregando } from '../components/Carregando';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { FiltrosProdutos } from '../components/FiltrosProdutos';
import { Indicadores } from '../components/Indicadores';
import { ProdutoTabela } from '../components/ProdutoTabela';
import { useFiltroProdutos } from '../hooks/useFiltroProdutos';
import { useNotificacao } from '../hooks/useNotificacao';
import { useProdutos } from '../hooks/useProdutos';
import type { Produto } from '../types/produto';

export function ListaProdutos() {
  const { produtos, carregando, erro, recarregar, excluir } = useProdutos();
  const { notificar } = useNotificacao();
  const filtro = useFiltroProdutos(produtos);

  const [paraExcluir, setParaExcluir] = useState<Produto | null>(null);
  const [excluindo, setExcluindo] = useState(false);

  const cancelarExclusao = useCallback(() => setParaExcluir(null), []);

  async function confirmarExclusao() {
    if (!paraExcluir || excluindo) return;
    setExcluindo(true);
    try {
      await excluir(paraExcluir.id);
      notificar('sucesso', `Produto "${paraExcluir.nome}" excluído com sucesso.`);
      setParaExcluir(null);
    } catch (e) {
      notificar('erro', e instanceof Error ? e.message : 'Erro ao excluir o produto.');
    } finally {
      setExcluindo(false);
    }
  }

  function renderConteudo() {
    if (carregando) return <Carregando texto="Carregando produtos..." />;

    if (erro) {
      return (
        <Alerta
          tipo="erro"
          titulo="Erro ao carregar produtos"
          acao={
            <button type="button" className="btn btn-primario" onClick={() => void recarregar()}>
              Tentar novamente
            </button>
          }
        >
          {erro}
        </Alerta>
      );
    }

    if (produtos.length === 0) {
      return (
        <Alerta
          titulo="Nenhum produto cadastrado"
          acao={<Link to="/produtos/novo" className="btn btn-primario">Cadastrar primeiro produto</Link>}
        >
          Comece cadastrando os produtos do seu estoque.
        </Alerta>
      );
    }

    return (
      <>
        <FiltrosProdutos
          busca={filtro.busca}
          categoria={filtro.categoria}
          categorias={filtro.categorias}
          onBuscaChange={filtro.setBusca}
          onCategoriaChange={filtro.setCategoria}
          onLimpar={filtro.limpar}
        />
        {filtro.filtrados.length === 0 ? (
          <Alerta titulo="Nenhum produto encontrado">
            Nenhum produto corresponde aos critérios de busca informados.
          </Alerta>
        ) : (
          <ProdutoTabela produtos={filtro.filtrados} onExcluir={setParaExcluir} />
        )}
      </>
    );
  }

  return (
    <>
      <div className="titulo-pagina">
        <h1>Produtos</h1>
        <Link to="/produtos/novo" className="btn btn-primario">+ Novo produto</Link>
      </div>

      {!carregando && !erro && <Indicadores produtos={produtos} />}

      {renderConteudo()}

      <ConfirmDialog
        aberto={paraExcluir !== null}
        titulo="Excluir produto"
        mensagem={`Tem certeza que deseja excluir "${paraExcluir?.nome ?? ''}"? Esta ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        processando={excluindo}
        onConfirmar={() => void confirmarExclusao()}
        onCancelar={cancelarExclusao}
      />
    </>
  );
}
