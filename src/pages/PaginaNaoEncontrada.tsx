import { Link } from 'react-router-dom';
import { Alerta } from '../components/Alerta';

export function PaginaNaoEncontrada() {
  return (
    <Alerta tipo="erro" titulo="Página não encontrada" acao={<Link to="/" className="btn btn-primario">Ir para a listagem</Link>}>
      O endereço acessado não existe.
    </Alerta>
  );
}
