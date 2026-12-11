interface CarregandoProps {
  texto?: string;
}

export function Carregando({ texto = 'Carregando...' }: CarregandoProps) {
  return (
    <div className="carregando" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  );
}
