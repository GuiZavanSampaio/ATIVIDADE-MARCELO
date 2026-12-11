import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { produtoService } from '../services/produtoService';
import type { NovoProduto, Produto, ProdutoFormErrors, ProdutoFormValues } from '../types/produto';
import { CATEGORIAS, hojeISO } from '../utils/formatadores';
import { temErros, validarProduto } from '../utils/validacao';
import { Alerta } from './Alerta';

interface ProdutoFormProps {
  produto?: Produto;
  textoBotao: string;
  onSubmit: (dados: NovoProduto) => Promise<void>;
  onCancelar: () => void;
}

const VAZIO: ProdutoFormValues = {
  nome: '',
  descricao: '',
  categoria: '',
  preco: '',
  quantidade: '',
  sku: '',
};

function paraValores(p?: Produto): ProdutoFormValues {
  if (!p) return VAZIO;
  return {
    nome: p.nome,
    descricao: p.descricao,
    categoria: p.categoria,
    preco: String(p.preco),
    quantidade: String(p.quantidade),
    sku: p.sku,
  };
}

export function ProdutoForm({ produto, textoBotao, onSubmit, onCancelar }: ProdutoFormProps) {
  const [valores, setValores] = useState<ProdutoFormValues>(() => paraValores(produto));
  const [erros, setErros] = useState<ProdutoFormErrors>({});
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState<string | null>(null);

  const categorias =
    produto && !CATEGORIAS.includes(produto.categoria)
      ? [...CATEGORIAS, produto.categoria]
      : CATEGORIAS;

  function alterar(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValores((atual) => ({ ...atual, [name]: value }));
    if (erros[name as keyof ProdutoFormValues]) {
      setErros((atual) => ({ ...atual, [name]: undefined }));
    }
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (enviando) return;

    const errosValidacao = validarProduto(valores);
    if (temErros(errosValidacao)) {
      setErros(errosValidacao);
      return;
    }

    setEnviando(true);
    setErroEnvio(null);
    try {
      if (await produtoService.skuEmUso(valores.sku, produto?.id)) {
        setErros({ sku: 'Já existe um produto com este SKU.' });
        return;
      }
      await onSubmit({
        nome: valores.nome.trim(),
        descricao: valores.descricao.trim(),
        categoria: valores.categoria,
        preco: Number(valores.preco.replace(',', '.')),
        quantidade: Number(valores.quantidade),
        sku: valores.sku.trim().toUpperCase(),
        dataCadastro: produto?.dataCadastro ?? hojeISO(),
      });
    } catch (erro) {
      setErroEnvio(erro instanceof Error ? erro.message : 'Não foi possível salvar o produto.');
    } finally {
      setEnviando(false);
    }
  }

  const classeCampo = (campo: keyof ProdutoFormValues) =>
    `campo-input${erros[campo] ? ' campo-invalido' : ''}`;

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {erroEnvio && (
        <Alerta tipo="erro" titulo="Erro ao salvar">
          {erroEnvio}
        </Alerta>
      )}
      <div className="grade-form">
        <Campo rotulo="Nome" id="nome" erro={erros.nome}>
          <input id="nome" name="nome" className={classeCampo('nome')} value={valores.nome} onChange={alterar} />
        </Campo>

        <Campo rotulo="Código SKU" id="sku" erro={erros.sku}>
          <input id="sku" name="sku" className={classeCampo('sku')} value={valores.sku} onChange={alterar} placeholder="Ex.: TEC-001" />
        </Campo>

        <Campo rotulo="Descrição" id="descricao" erro={erros.descricao} larguraTotal>
          <textarea id="descricao" name="descricao" rows={3} className={classeCampo('descricao')} value={valores.descricao} onChange={alterar} />
        </Campo>

        <Campo rotulo="Categoria" id="categoria" erro={erros.categoria}>
          <select id="categoria" name="categoria" className={classeCampo('categoria')} value={valores.categoria} onChange={alterar}>
            <option value="">Selecione...</option>
            {categorias.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Campo>

        <Campo rotulo="Preço (R$)" id="preco" erro={erros.preco}>
          <input id="preco" name="preco" type="number" step="0.01" min="0" inputMode="decimal" className={classeCampo('preco')} value={valores.preco} onChange={alterar} />
        </Campo>

        <Campo rotulo="Quantidade" id="quantidade" erro={erros.quantidade}>
          <input id="quantidade" name="quantidade" type="number" step="1" min="0" inputMode="numeric" className={classeCampo('quantidade')} value={valores.quantidade} onChange={alterar} />
        </Campo>
      </div>

      <div className="form-acoes">
        <button type="button" className="btn btn-secundario" onClick={onCancelar} disabled={enviando}>
          Cancelar
        </button>
        <button type="submit" className="btn btn-primario" disabled={enviando}>
          {enviando ? 'Salvando...' : textoBotao}
        </button>
      </div>
    </form>
  );
}

interface CampoProps {
  rotulo: string;
  id: string;
  erro?: string;
  larguraTotal?: boolean;
  children: ReactNode;
}

function Campo({ rotulo, id, erro, larguraTotal = false, children }: CampoProps) {
  return (
    <div className={`campo${larguraTotal ? ' campo-total' : ''}`}>
      <label htmlFor={id}>{rotulo} *</label>
      {children}
      {erro && <span className="campo-erro">{erro}</span>}
    </div>
  );
}
