// Dados mock para demonstração do sistema

import { Turma, Aluno, Cobranca, Bilhete } from './types';

export const turmasMock: Turma[] = [
  {
    id: '1',
    nome: '1º Ano A',
    serie: '1º Ano',
    turno: 'Matutino',
    anoLetivo: 2024,
    quantidadeAlunos: 25,
    professor: 'Maria Silva'
  },
  {
    id: '2',
    nome: '2º Ano B',
    serie: '2º Ano',
    turno: 'Vespertino',
    anoLetivo: 2024,
    quantidadeAlunos: 28,
    professor: 'João Santos'
  },
  {
    id: '3',
    nome: '3º Ano A',
    serie: '3º Ano',
    turno: 'Matutino',
    anoLetivo: 2024,
    quantidadeAlunos: 22,
    professor: 'Ana Costa'
  },
  {
    id: '4',
    nome: '4º Ano C',
    serie: '4º Ano',
    turno: 'Vespertino',
    anoLetivo: 2024,
    quantidadeAlunos: 30,
    professor: 'Carlos Oliveira'
  }
];

export const alunosMock: Aluno[] = [
  {
    id: '1',
    nome: 'Pedro Henrique Santos',
    cpf: '123.456.789-00',
    dataNascimento: '2015-03-15',
    turmaId: '1',
    responsavel: {
      nome: 'Roberto Santos',
      telefone: '11987654321',
      email: 'roberto@email.com'
    },
    plano: '10% de desconto',
    mensalidade: 850.00,
    status: 'Ativo',
    arquivado: false
  },
  {
    id: '2',
    nome: 'Julia Maria Costa',
    cpf: '234.567.890-11',
    dataNascimento: '2014-07-22',
    turmaId: '2',
    responsavel: {
      nome: 'Mariana Costa',
      telefone: '11976543210',
      email: 'mariana@email.com'
    },
    plano: '15% de desconto',
    mensalidade: 850.00,
    status: 'Ativo',
    arquivado: false
  },
  {
    id: '3',
    nome: 'Lucas Oliveira',
    cpf: '345.678.901-22',
    dataNascimento: '2013-11-08',
    turmaId: '3',
    responsavel: {
      nome: 'Fernando Oliveira',
      telefone: '11965432109',
      email: 'fernando@email.com'
    },
    plano: '20% de desconto',
    mensalidade: 850.00,
    status: 'Ativo',
    arquivado: false
  },
  {
    id: '4',
    nome: 'Beatriz Souza',
    cpf: '456.789.012-33',
    dataNascimento: '2012-05-30',
    turmaId: '4',
    responsavel: {
      nome: 'Patricia Souza',
      telefone: '11954321098',
      email: 'patricia@email.com'
    },
    plano: 'Educa+',
    mensalidade: 850.00,
    status: 'Pendente',
    arquivado: false
  },
  {
    id: '5',
    nome: 'Gabriel Alves',
    cpf: '567.890.123-44',
    dataNascimento: '2015-09-12',
    turmaId: '1',
    responsavel: {
      nome: 'Ricardo Alves',
      telefone: '11943210987',
      email: 'ricardo@email.com'
    },
    plano: '10% de desconto',
    mensalidade: 850.00,
    status: 'Ativo',
    arquivado: false
  },
  // Alunos arquivados (exemplo)
  {
    id: '6',
    nome: 'Mariana Ferreira',
    cpf: '678.901.234-55',
    dataNascimento: '2011-04-18',
    turmaId: '4',
    responsavel: {
      nome: 'Claudia Ferreira',
      telefone: '11932109876',
      email: 'claudia@email.com'
    },
    plano: '15% de desconto',
    mensalidade: 800.00,
    status: 'Inativo',
    arquivado: true,
    anoArquivamento: 2023
  },
  {
    id: '7',
    nome: 'Rafael Mendes',
    cpf: '789.012.345-66',
    dataNascimento: '2010-12-05',
    turmaId: '3',
    responsavel: {
      nome: 'Paulo Mendes',
      telefone: '11921098765',
      email: 'paulo@email.com'
    },
    plano: '20% de desconto',
    mensalidade: 800.00,
    status: 'Inativo',
    arquivado: true,
    anoArquivamento: 2023
  }
];

export const cobrancasMock: Cobranca[] = [
  {
    id: '1',
    alunoId: '1',
    alunoNome: 'Pedro Henrique Santos',
    valor: 850.00,
    vencimento: '2024-01-10',
    status: 'Pago',
    mesReferencia: 'Janeiro/2024',
    responsavelTelefone: '11987654321',
    dataEnvio: '2024-01-05'
  },
  {
    id: '2',
    alunoId: '2',
    alunoNome: 'Julia Maria Costa',
    valor: 850.00,
    vencimento: '2024-01-10',
    status: 'Pendente',
    mesReferencia: 'Janeiro/2024',
    responsavelTelefone: '11976543210'
  },
  {
    id: '3',
    alunoId: '3',
    alunoNome: 'Lucas Oliveira',
    valor: 850.00,
    vencimento: '2024-01-10',
    status: 'Atrasado',
    mesReferencia: 'Janeiro/2024',
    responsavelTelefone: '11965432109',
    dataEnvio: '2024-01-05'
  },
  {
    id: '4',
    alunoId: '4',
    alunoNome: 'Beatriz Souza',
    valor: 850.00,
    vencimento: '2024-01-10',
    status: 'Pendente',
    mesReferencia: 'Janeiro/2024',
    responsavelTelefone: '11954321098'
  },
  {
    id: '5',
    alunoId: '5',
    alunoNome: 'Gabriel Alves',
    valor: 850.00,
    vencimento: '2024-01-10',
    status: 'Enviado',
    mesReferencia: 'Janeiro/2024',
    responsavelTelefone: '11943210987',
    dataEnvio: '2024-01-08'
  }
];

export const bilhetesMock: Bilhete[] = [
  {
    id: '1',
    titulo: 'Reunião de Pais - 1º Trimestre',
    descricao: 'Reunião para apresentação do desempenho dos alunos no primeiro trimestre.',
    data: '2024-04-15',
    tipo: 'Reunião',
    turmaIds: ['1', '2'],
    criadoEm: '2024-03-20T10:00:00Z'
  },
  {
    id: '2',
    titulo: 'Festa Junina',
    descricao: 'Tradicional festa junina da escola com apresentações e comidas típicas.',
    data: '2024-06-22',
    tipo: 'Evento',
    anexos: [
      {
        id: 'a1',
        nome: 'programacao-festa.pdf',
        url: '#',
        tipo: 'application/pdf',
        tamanho: 245000
      }
    ],
    criadoEm: '2024-05-10T14:30:00Z'
  },
  {
    id: '3',
    titulo: 'Feriado - Dia da Independência',
    descricao: 'Não haverá aula em comemoração ao Dia da Independência do Brasil.',
    data: '2024-09-07',
    tipo: 'Feriado',
    criadoEm: '2024-08-01T09:00:00Z'
  },
  {
    id: '4',
    titulo: 'Início das Aulas - 2º Semestre',
    descricao: 'Retorno das atividades escolares após as férias de julho.',
    data: '2024-08-01',
    tipo: 'Aviso',
    turmaIds: ['1', '2', '3', '4'],
    criadoEm: '2024-07-15T08:00:00Z'
  },
  {
    id: '5',
    titulo: 'Encerramento do Ano Letivo',
    descricao: 'Cerimônia de encerramento com entrega de certificados.',
    data: '2024-12-20',
    tipo: 'Evento',
    anexos: [
      {
        id: 'a2',
        nome: 'convite-formatura.pdf',
        url: '#',
        tipo: 'application/pdf',
        tamanho: 180000
      }
    ],
    criadoEm: '2024-11-01T16:00:00Z'
  }
];
