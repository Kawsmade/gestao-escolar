"use client";

import { useState } from 'react';
import { Plus, Search, UserPlus, Mail, Phone, Calendar, CreditCard, FileText, Upload, X, Download, Trash2, Paperclip, Edit, AlertTriangle, Award, Percent, Archive, Users, RotateCcw } from 'lucide-react';
import { alunosMock, turmasMock } from '@/lib/data';
import { Aluno, Documento } from '@/lib/types';

export default function AlunosPage() {
  const [alunos, setAlunos] = useState<Aluno[]>(alunosMock);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showDocumentosModal, setShowDocumentosModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showArquivarModal, setShowArquivarModal] = useState(false);
  const [alunoSelecionado, setAlunoSelecionado] = useState<Aluno | null>(null);
  const [alunoParaDeletar, setAlunoParaDeletar] = useState<Aluno | null>(null);
  const [modoEdicao, setModoEdicao] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<'ativos' | 'arquivados'>('ativos');
  const [novoAluno, setNovoAluno] = useState({
    nome: '',
    cpf: '',
    dataNascimento: '',
    turmaId: '',
    responsavel1Nome: '',
    responsavel1Telefone: '',
    responsavel1Email: '',
    responsavel2Nome: '',
    responsavel2Telefone: '',
    responsavel2Email: '',
    plano: '10% de desconto' as '10% de desconto' | '15% de desconto' | '20% de desconto' | 'Educa+',
    mensalidade: 850
  });

  const alunosAtivos = alunos.filter(a => !a.arquivado);
  const alunosArquivados = alunos.filter(a => a.arquivado);

  const filteredAlunos = (abaAtiva === 'ativos' ? alunosAtivos : alunosArquivados).filter(aluno =>
    aluno.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    aluno.responsavel.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (aluno.responsavel2 && aluno.responsavel2.nome.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleArquivarTodosAlunos = () => {
    const anoAtual = new Date().getFullYear();
    setAlunos(alunos.map(aluno => {
      if (!aluno.arquivado) {
        return {
          ...aluno,
          arquivado: true,
          anoArquivamento: anoAtual,
          status: 'Inativo' as const
        };
      }
      return aluno;
    }));
    setShowArquivarModal(false);
  };

  const handleArquivarAluno = (aluno: Aluno) => {
    const anoAtual = new Date().getFullYear();
    setAlunos(alunos.map(a => {
      if (a.id === aluno.id) {
        return {
          ...a,
          arquivado: true,
          anoArquivamento: anoAtual,
          status: 'Inativo' as const
        };
      }
      return a;
    }));
  };

  const handleDesarquivarAluno = (aluno: Aluno) => {
    setAlunos(alunos.map(a => {
      if (a.id === aluno.id) {
        return {
          ...a,
          arquivado: false,
          anoArquivamento: undefined,
          status: 'Ativo' as const
        };
      }
      return a;
    }));
  };

  const handleAddAluno = () => {
    if (!novoAluno.nome || !novoAluno.cpf || !novoAluno.turmaId || !novoAluno.responsavel1Nome || !novoAluno.responsavel1Telefone) {
      alert('Preencha todos os campos obrigatórios');
      return;
    }

    if (modoEdicao && alunoSelecionado) {
      // Atualizar aluno existente
      setAlunos(alunos.map(aluno => {
        if (aluno.id === alunoSelecionado.id) {
          return {
            ...aluno,
            nome: novoAluno.nome,
            cpf: novoAluno.cpf,
            dataNascimento: novoAluno.dataNascimento,
            turmaId: novoAluno.turmaId,
            responsavel: {
              nome: novoAluno.responsavel1Nome,
              telefone: novoAluno.responsavel1Telefone,
              email: novoAluno.responsavel1Email
            },
            responsavel2: novoAluno.responsavel2Nome && novoAluno.responsavel2Telefone ? {
              nome: novoAluno.responsavel2Nome,
              telefone: novoAluno.responsavel2Telefone,
              email: novoAluno.responsavel2Email
            } : undefined,
            plano: novoAluno.plano,
            mensalidade: novoAluno.mensalidade
          };
        }
        return aluno;
      }));
    } else {
      // Adicionar novo aluno
      const aluno: Aluno = {
        id: String(alunos.length + 1),
        nome: novoAluno.nome,
        cpf: novoAluno.cpf,
        dataNascimento: novoAluno.dataNascimento,
        turmaId: novoAluno.turmaId,
        responsavel: {
          nome: novoAluno.responsavel1Nome,
          telefone: novoAluno.responsavel1Telefone,
          email: novoAluno.responsavel1Email
        },
        responsavel2: novoAluno.responsavel2Nome && novoAluno.responsavel2Telefone ? {
          nome: novoAluno.responsavel2Nome,
          telefone: novoAluno.responsavel2Telefone,
          email: novoAluno.responsavel2Email
        } : undefined,
        plano: novoAluno.plano,
        mensalidade: novoAluno.mensalidade,
        status: 'Ativo',
        documentos: [],
        arquivado: false
      };
      setAlunos([...alunos, aluno]);
    }

    setShowModal(false);
    setModoEdicao(false);
    setAlunoSelecionado(null);
    setNovoAluno({
      nome: '',
      cpf: '',
      dataNascimento: '',
      turmaId: '',
      responsavel1Nome: '',
      responsavel1Telefone: '',
      responsavel1Email: '',
      responsavel2Nome: '',
      responsavel2Telefone: '',
      responsavel2Email: '',
      plano: '10% de desconto',
      mensalidade: 850
    });
  };

  const handleEditarAluno = (aluno: Aluno) => {
    setAlunoSelecionado(aluno);
    setModoEdicao(true);
    setNovoAluno({
      nome: aluno.nome,
      cpf: aluno.cpf,
      dataNascimento: aluno.dataNascimento || '',
      turmaId: aluno.turmaId,
      responsavel1Nome: aluno.responsavel.nome,
      responsavel1Telefone: aluno.responsavel.telefone,
      responsavel1Email: aluno.responsavel.email || '',
      responsavel2Nome: aluno.responsavel2?.nome || '',
      responsavel2Telefone: aluno.responsavel2?.telefone || '',
      responsavel2Email: aluno.responsavel2?.email || '',
      plano: aluno.plano,
      mensalidade: aluno.mensalidade
    });
    setShowModal(true);
  };

  const handleDeletarAluno = (aluno: Aluno) => {
    setAlunoParaDeletar(aluno);
    setShowDeleteModal(true);
  };

  const confirmarDelecao = () => {
    if (alunoParaDeletar) {
      setAlunos(alunos.filter(aluno => aluno.id !== alunoParaDeletar.id));
      setShowDeleteModal(false);
      setAlunoParaDeletar(null);
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || !alunoSelecionado) return;

    const novosDocumentos: Documento[] = Array.from(files).map((file, index) => ({
      id: `doc-${Date.now()}-${index}`,
      nome: file.name,
      tipo: file.type,
      tamanho: file.size,
      url: URL.createObjectURL(file),
      dataUpload: new Date().toISOString()
    }));

    setAlunos(alunos.map(aluno => {
      if (aluno.id === alunoSelecionado.id) {
        return {
          ...aluno,
          documentos: [...(aluno.documentos || []), ...novosDocumentos]
        };
      }
      return aluno;
    }));

    setAlunoSelecionado({
      ...alunoSelecionado,
      documentos: [...(alunoSelecionado.documentos || []), ...novosDocumentos]
    });
  };

  const handleDeleteDocumento = (documentoId: string) => {
    if (!alunoSelecionado) return;

    setAlunos(alunos.map(aluno => {
      if (aluno.id === alunoSelecionado.id) {
        return {
          ...aluno,
          documentos: (aluno.documentos || []).filter(doc => doc.id !== documentoId)
        };
      }
      return aluno;
    }));

    setAlunoSelecionado({
      ...alunoSelecionado,
      documentos: (alunoSelecionado.documentos || []).filter(doc => doc.id !== documentoId)
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (tipo: string) => {
    if (tipo.includes('pdf')) return '📄';
    if (tipo.includes('image')) return '🖼️';
    if (tipo.includes('word') || tipo.includes('document')) return '📝';
    return '📎';
  };

  const getTurmaNome = (turmaId: string) => {
    return turmasMock.find(t => t.id === turmaId)?.nome || 'Sem turma';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ativo':
        return 'bg-green-100 text-green-700';
      case 'Inativo':
        return 'bg-gray-100 text-gray-700';
      case 'Pendente':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPlanoColor = (plano: string) => {
    switch (plano) {
      case '10% de desconto':
        return 'bg-blue-100 text-blue-700';
      case '15% de desconto':
        return 'bg-purple-100 text-purple-700';
      case '20% de desconto':
        return 'bg-orange-100 text-orange-700';
      case 'Educa+':
        return 'bg-gradient-to-r from-emerald-400 to-teal-500 text-white';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Gestão de Alunos</h1>
            <p className="text-gray-600">Gerencie todos os alunos matriculados</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowArquivarModal(true)}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-3 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Archive className="w-5 h-5" />
              <span>Arquivar Todos</span>
            </button>
            <button
              onClick={() => {
                setModoEdicao(false);
                setAlunoSelecionado(null);
                setNovoAluno({
                  nome: '',
                  cpf: '',
                  dataNascimento: '',
                  turmaId: '',
                  responsavel1Nome: '',
                  responsavel1Telefone: '',
                  responsavel1Email: '',
                  responsavel2Nome: '',
                  responsavel2Telefone: '',
                  responsavel2Email: '',
                  plano: '10% de desconto',
                  mensalidade: 850
                });
                setShowModal(true);
              }}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl"
            >
              <UserPlus className="w-5 h-5" />
              <span>Novo Aluno</span>
            </button>
          </div>
        </div>

        {/* Abas */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setAbaAtiva('ativos')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              abaAtiva === 'ativos'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Alunos Ativos</span>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
              abaAtiva === 'ativos' ? 'bg-white/20' : 'bg-blue-100 text-blue-700'
            }`}>
              {alunosAtivos.length}
            </span>
          </button>
          <button
            onClick={() => setAbaAtiva('arquivados')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              abaAtiva === 'arquivados'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Archive className="w-5 h-5" />
            <span>Alunos Antigos</span>
            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
              abaAtiva === 'arquivados' ? 'bg-white/20' : 'bg-orange-100 text-orange-700'
            }`}>
              {alunosArquivados.length}
            </span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total de Alunos</p>
                <p className="text-2xl font-bold text-gray-900">{alunos.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Alunos Ativos</p>
                <p className="text-2xl font-bold text-gray-900">{alunosAtivos.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-xl">
                <Archive className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Alunos Arquivados</p>
                <p className="text-2xl font-bold text-gray-900">{alunosArquivados.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <CreditCard className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Receita Mensal</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {(alunosAtivos.reduce((acc, a) => acc + a.mensalidade, 0)).toLocaleString('pt-BR')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nome do aluno ou responsável..."
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        {/* Lista de Alunos */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aluno</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Turma</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Plano</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Responsáveis</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Contato</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Mensalidade</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  {abaAtiva === 'arquivados' && (
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ano Arquivamento</th>
                  )}
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Documentos</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAlunos.map((aluno) => (
                  <tr key={aluno.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">{aluno.nome}</p>
                        <p className="text-sm text-gray-500">{aluno.cpf}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{getTurmaNome(aluno.turmaId)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Percent className="w-4 h-4 text-gray-500" />
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getPlanoColor(aluno.plano)}`}>
                          {aluno.plano}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{aluno.responsavel.nome}</p>
                          <p className="text-xs text-gray-500">Responsável 1</p>
                        </div>
                        {aluno.responsavel2 && (
                          <div className="pt-2 border-t border-gray-200">
                            <p className="text-sm font-medium text-gray-900">{aluno.responsavel2.nome}</p>
                            <p className="text-xs text-gray-500">Responsável 2</p>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="w-4 h-4" />
                            <span>{aluno.responsavel.telefone}</span>
                          </div>
                          {aluno.responsavel.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="w-4 h-4" />
                              <span>{aluno.responsavel.email}</span>
                            </div>
                          )}
                        </div>
                        {aluno.responsavel2 && (
                          <div className="pt-2 border-t border-gray-200 space-y-1">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Phone className="w-4 h-4" />
                              <span>{aluno.responsavel2.telefone}</span>
                            </div>
                            {aluno.responsavel2.email && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Mail className="w-4 h-4" />
                                <span>{aluno.responsavel2.email}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">
                        R$ {aluno.mensalidade.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(aluno.status)}`}>
                        {aluno.status}
                      </span>
                    </td>
                    {abaAtiva === 'arquivados' && (
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-orange-600">
                          {aluno.anoArquivamento || '-'}
                        </span>
                      </td>
                    )}
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setAlunoSelecionado(aluno);
                          setShowDocumentosModal(true);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-sm hover:shadow-md text-sm"
                      >
                        <FileText className="w-4 h-4" />
                        <span>{aluno.documentos?.length || 0}</span>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {abaAtiva === 'ativos' ? (
                          <>
                            <button
                              onClick={() => handleEditarAluno(aluno)}
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                              title="Editar aluno"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleArquivarAluno(aluno)}
                              className="p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors"
                              title="Arquivar aluno"
                            >
                              <Archive className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDeletarAluno(aluno)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                              title="Remover aluno"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleDesarquivarAluno(aluno)}
                              className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                              title="Desarquivar aluno"
                            >
                              <RotateCcw className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleDeletarAluno(aluno)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                              title="Remover aluno"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Arquivar Todos */}
        {showArquivarModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-orange-100 rounded-full">
                  <Archive className="w-8 h-8 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Arquivar Todos os Alunos</h2>
                  <p className="text-sm text-gray-600">Virada de ano letivo</p>
                </div>
              </div>

              <div className="bg-orange-50 rounded-xl p-4 mb-6">
                <p className="text-gray-700 mb-2">
                  Esta ação irá arquivar <span className="font-bold text-orange-600">{alunosAtivos.length} alunos ativos</span> e movê-los para a aba "Alunos Antigos".
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  Você poderá desarquivar alunos individualmente depois, se necessário.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowArquivarModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleArquivarTodosAlunos}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 transition-all font-medium"
                >
                  Confirmar Arquivamento
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Novo/Editar Aluno */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 my-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {modoEdicao ? 'Editar Aluno' : 'Novo Aluno'}
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      value={novoAluno.nome}
                      onChange={(e) => setNovoAluno({ ...novoAluno, nome: e.target.value })}
                      placeholder="Nome do aluno"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CPF *
                    </label>
                    <input
                      type="text"
                      value={novoAluno.cpf}
                      onChange={(e) => setNovoAluno({ ...novoAluno, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      value={novoAluno.dataNascimento}
                      onChange={(e) => setNovoAluno({ ...novoAluno, dataNascimento: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Turma *
                    </label>
                    <select
                      value={novoAluno.turmaId}
                      onChange={(e) => setNovoAluno({ ...novoAluno, turmaId: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Selecione uma turma</option>
                      {turmasMock.map(turma => (
                        <option key={turma.id} value={turma.id}>{turma.nome}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Plano *
                    </label>
                    <select
                      value={novoAluno.plano}
                      onChange={(e) => setNovoAluno({ ...novoAluno, plano: e.target.value as '10% de desconto' | '15% de desconto' | '20% de desconto' | 'Educa+' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="10% de desconto">10% de desconto</option>
                      <option value="15% de desconto">15% de desconto</option>
                      <option value="20% de desconto">20% de desconto</option>
                      <option value="Educa+">Educa+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor da Mensalidade (R$)
                    </label>
                    <input
                      type="number"
                      value={novoAluno.mensalidade}
                      onChange={(e) => setNovoAluno({ ...novoAluno, mensalidade: Number(e.target.value) })}
                      placeholder="850.00"
                      step="0.01"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Responsável 1 *</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome do Responsável *
                      </label>
                      <input
                        type="text"
                        value={novoAluno.responsavel1Nome}
                        onChange={(e) => setNovoAluno({ ...novoAluno, responsavel1Nome: e.target.value })}
                        placeholder="Nome completo"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone/WhatsApp *
                        </label>
                        <input
                          type="tel"
                          value={novoAluno.responsavel1Telefone}
                          onChange={(e) => setNovoAluno({ ...novoAluno, responsavel1Telefone: e.target.value })}
                          placeholder="(00) 00000-0000"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          E-mail
                        </label>
                        <input
                          type="email"
                          value={novoAluno.responsavel1Email}
                          onChange={(e) => setNovoAluno({ ...novoAluno, responsavel1Email: e.target.value })}
                          placeholder="email@exemplo.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Responsável 2 (Opcional)</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome do Responsável
                      </label>
                      <input
                        type="text"
                        value={novoAluno.responsavel2Nome}
                        onChange={(e) => setNovoAluno({ ...novoAluno, responsavel2Nome: e.target.value })}
                        placeholder="Nome completo"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Telefone/WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={novoAluno.responsavel2Telefone}
                          onChange={(e) => setNovoAluno({ ...novoAluno, responsavel2Telefone: e.target.value })}
                          placeholder="(00) 00000-0000"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          E-mail
                        </label>
                        <input
                          type="email"
                          value={novoAluno.responsavel2Email}
                          onChange={(e) => setNovoAluno({ ...novoAluno, responsavel2Email: e.target.value })}
                          placeholder="email@exemplo.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setModoEdicao(false);
                    setAlunoSelecionado(null);
                  }}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddAluno}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-medium"
                >
                  {modoEdicao ? 'Salvar Alterações' : 'Cadastrar Aluno'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Confirmação de Deleção */}
        {showDeleteModal && alunoParaDeletar && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-red-100 rounded-full">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Confirmar Exclusão</h2>
                  <p className="text-sm text-gray-600">Esta ação não pode ser desfeita</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-6">
                <p className="text-gray-700 mb-2">
                  Você está prestes a remover o aluno:
                </p>
                <p className="font-semibold text-gray-900 text-lg">{alunoParaDeletar.nome}</p>
                <p className="text-sm text-gray-600 mt-1">CPF: {alunoParaDeletar.cpf}</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setAlunoParaDeletar(null);
                  }}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarDelecao}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all font-medium"
                >
                  Confirmar Exclusão
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal Documentos */}
        {showDocumentosModal && alunoSelecionado && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6 my-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Documentos do Aluno</h2>
                  <p className="text-gray-600 mt-1">{alunoSelecionado.nome}</p>
                </div>
                <button
                  onClick={() => setShowDocumentosModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Upload Area */}
              <div className="mb-6">
                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-12 h-12 text-gray-400 mb-3" />
                    <p className="mb-2 text-sm text-gray-600">
                      <span className="font-semibold">Clique para fazer upload</span> ou arraste arquivos
                    </p>
                    <p className="text-xs text-gray-500">PDF, DOC, DOCX, JPG, PNG (máx. 10MB)</p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    multiple
                    accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>

              {/* Lista de Documentos */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Documentos Anexados ({alunoSelecionado.documentos?.length || 0})
                </h3>

                {(!alunoSelecionado.documentos || alunoSelecionado.documentos.length === 0) ? (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <Paperclip className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">Nenhum documento anexado ainda</p>
                    <p className="text-sm text-gray-400 mt-1">Faça upload dos documentos do aluno</p>
                  </div>
                ) : (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {alunoSelecionado.documentos.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <span className="text-2xl">{getFileIcon(doc.tipo)}</span>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 truncate">{doc.nome}</p>
                            <div className="flex items-center gap-3 text-sm text-gray-500">
                              <span>{formatFileSize(doc.tamanho)}</span>
                              <span>•</span>
                              <span>{new Date(doc.dataUpload).toLocaleDateString('pt-BR')}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <a
                            href={doc.url}
                            download={doc.nome}
                            className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                            title="Baixar documento"
                          >
                            <Download className="w-5 h-5" />
                          </a>
                          <button
                            onClick={() => handleDeleteDocumento(doc.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                            title="Excluir documento"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={() => setShowDocumentosModal(false)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
