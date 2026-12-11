import { useNotificacao } from '../hooks/useNotificacao';

export function Notificacoes() {
  const { notificacoes, remover } = useNotificacao();

  return (
    <div className="notificacoes" aria-live="polite">
      {notificacoes.map((n) => (
        <div key={n.id} className={`notificacao notificacao-${n.tipo}`} role="status">
          <span>{n.mensagem}</span>
          <button type="button" aria-label="Fechar" onClick={() => remover(n.id)}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
