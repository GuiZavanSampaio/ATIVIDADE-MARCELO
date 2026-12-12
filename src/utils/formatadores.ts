const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatarPreco = (valor: number): string => moeda.format(valor);

export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.slice(0, 10).split('-');
  return ano && mes && dia ? `${dia}/${mes}/${ano}` : iso;
}

export function hojeISO(): string {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

export const LIMITE_ESTOQUE_BAIXO = 5;

export const CATEGORIAS = [
  'Rações',
  'Petiscos',
  'Brinquedos',
  'Acessórios',
  'Higiene e Beleza',
  'Farmácia Veterinária',
  'Camas e Casinhas',
  'Outros',
];
