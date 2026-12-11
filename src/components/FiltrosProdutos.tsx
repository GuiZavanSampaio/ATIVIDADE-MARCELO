interface FiltrosProdutosProps {
  busca: string;
  categoria: string;
  categorias: string[];
  onBuscaChange: (valor: string) => void;
  onCategoriaChange: (valor: string) => void;
  onLimpar: () => void;
}

export function FiltrosProdutos({
  busca,
  categoria,
  categorias,
  onBuscaChange,
  onCategoriaChange,
  onLimpar,
}: FiltrosProdutosProps) {
  return (
    <div className="filtros">
      <input
        type="search"
        className="campo-input"
        placeholder="Buscar por nome..."
        aria-label="Buscar por nome"
        value={busca}
        onChange={(e) => onBuscaChange(e.target.value)}
      />
      <select
        className="campo-input"
        aria-label="Filtrar por categoria"
        value={categoria}
        onChange={(e) => onCategoriaChange(e.target.value)}
      >
        <option value="">Todas as categorias</option>
        {categorias.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {(busca || categoria) && (
        <button type="button" className="btn btn-secundario" onClick={onLimpar}>
          Limpar filtros
        </button>
      )}
    </div>
  );
}
