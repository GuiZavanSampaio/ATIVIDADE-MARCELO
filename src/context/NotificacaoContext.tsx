import { createContext, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';

export type TipoNotificacao = 'sucesso' | 'erro';

export interface Notificacao {
  id: number;
  tipo: TipoNotificacao;
  mensagem: string;
}

export interface NotificacaoContextValue {
  notificacoes: Notificacao[];
  notificar: (tipo: TipoNotificacao, mensagem: string) => void;
  remover: (id: number) => void;
}

export const NotificacaoContext = createContext<NotificacaoContextValue | null>(null);

const DURACAO_MS = 4000;

export function NotificacaoProvider({ children }: { children: ReactNode }) {
  const [notificacoes, setNotificacoes] = useState<Notificacao[]>([]);
  const timers = useRef<number[]>([]);

  const remover = useCallback((id: number) => {
    setNotificacoes((atual) => atual.filter((n) => n.id !== id));
  }, []);

  const notificar = useCallback(
    (tipo: TipoNotificacao, mensagem: string) => {
      const id = Date.now() + Math.random();
      setNotificacoes((atual) => [...atual, { id, tipo, mensagem }]);
      timers.current.push(window.setTimeout(() => remover(id), DURACAO_MS));
    },
    [remover],
  );

  useEffect(() => {
    const ativos = timers.current;
    return () => ativos.forEach((t) => window.clearTimeout(t));
  }, []);

  return (
    <NotificacaoContext.Provider value={{ notificacoes, notificar, remover }}>
      {children}
    </NotificacaoContext.Provider>
  );
}
