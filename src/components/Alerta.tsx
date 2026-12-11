import type { ReactNode } from 'react';

interface AlertaProps {
  tipo?: 'erro' | 'info';
  titulo?: string;
  children: ReactNode;
  acao?: ReactNode;
}

export function Alerta({ tipo = 'info', titulo, children, acao }: AlertaProps) {
  return (
    <div className={`alerta alerta-${tipo}`} role={tipo === 'erro' ? 'alert' : undefined}>
      {titulo && <strong className="alerta-titulo">{titulo}</strong>}
      <div>{children}</div>
      {acao && <div className="alerta-acao">{acao}</div>}
    </div>
  );
}
