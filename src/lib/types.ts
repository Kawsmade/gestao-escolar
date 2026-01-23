// Tipos do sistema de gestão escolar

export interface Turma {
  id: string;
  nome: string;
  serie: string;
  turno: 'Matutino' | 'Vespertino' | 'Noturno';
  anoLetivo: number;
  quantidadeAlunos: number;
  professor?: string;
  anexos?: {
    id: string;
    nome: string;
    url: string;
    tipo: string;
    tamanho: number;
    dataUpload: string;
  }[];
}

export interface Documento {
  id: string;
  nome: string;
  tipo: string;
  tamanho: number;
  url: string;
  dataUpload: string;
}

export interface Aluno {
  id: string;
  nome: string;
  cpf: string;
  dataNascimento: string;
  turmaId: string;
  responsavel: {
    nome: string;
    telefone: string;
    email: string;
  };
  responsavel2?: {
    nome: string;
    telefone: string;
    email: string;
  };
  plano: '10% de desconto' | '15% de desconto' | '20% de desconto' | 'Educa+';
  mensalidade: number;
  status: 'Ativo' | 'Inativo' | 'Pendente';
  documentos?: Documento[];
  anoArquivamento?: number; // Ano em que o aluno foi arquivado
  arquivado?: boolean; // Se o aluno está arquivado
}

export interface Cobranca {
  id: string;
  alunoId: string;
  alunoNome: string;
  valor: number;
  vencimento: string;
  status: 'Pendente' | 'Pago' | 'Atrasado' | 'Enviado';
  mesReferencia: string;
  responsavelTelefone: string;
  dataEnvio?: string;
}

export interface DashboardStats {
  totalAlunos: number;
  totalTurmas: number;
  cobrancasPendentes: number;
  receitaMensal: number;
}

export interface Bilhete {
  id: string;
  titulo: string;
  descricao: string;
  data: string; // Data do evento no formato YYYY-MM-DD
  tipo: 'Evento' | 'Reunião' | 'Feriado' | 'Aviso' | 'Outro';
  anexos?: {
    id: string;
    nome: string;
    url: string;
    tipo: string;
    tamanho: number;
  }[];
  turmaIds?: string[]; // Turmas relacionadas ao bilhete
  criadoEm: string;
}
