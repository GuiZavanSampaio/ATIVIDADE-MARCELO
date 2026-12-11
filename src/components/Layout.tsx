import { NavLink, Outlet } from 'react-router-dom';
import { Notificacoes } from './Notificacoes';

export function Layout() {
  const classeLink = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'nav-link ativo' : 'nav-link';

  return (
    <div className="app">
      <header className="cabecalho">
        <div className="container cabecalho-conteudo">
          <NavLink to="/" className="logo">
            Controle de Estoque
          </NavLink>
          <nav className="nav">
            <NavLink to="/" end className={classeLink}>
              Produtos
            </NavLink>
            <NavLink to="/produtos/novo" className={classeLink}>
              Novo produto
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="container conteudo">
        <Outlet />
      </main>

      <Notificacoes />
    </div>
  );
}
