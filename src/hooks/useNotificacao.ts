import { useContext } from 'react';
import { NotificacaoContext, type NotificacaoContextValue } from '../context/NotificacaoContext';

export function useNotificacao(): NotificacaoContextValue {
  const ctx = useContext(NotificacaoContext);
  if (!ctx) throw new Error('useNotificacao deve ser usado dentro de <NotificacaoProvider>.');
  return ctx;
}
