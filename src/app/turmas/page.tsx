"use client";

import { useState } from 'react';
import { Plus, Users, Clock, BookOpen, Pencil, Trash2, Calendar, Paperclip, FileText, Download, X } from 'lucide-react';
import { turmasMock } from '@/lib/data';
import { Turma } from '@/lib/types';

export default function TurmasPage() {
  const [turmas, setTurmas] = useState<Turma[]>(turmasMock);
  const [showModal, setShowModal] = useState(false);
  const [showAnexosModal, setShowAnexosModal] = useState(false);
  const [turmaAnexos, setTurmaAnexos] = useState<Turma | null>(null);
  const [editingTurma, setEditingTurma] = useState<Turma | null>(null);
  const [novaTurma, setNovaTurma] = useState({
    nome: '',
    serie: '',
    turno: 'Matutino' as const,
    professor: '',
    anoLetivo: new Date().getFullYear()
  });

  const handleAddTurma = () => {
    if (!novaTurma.nome || !novaTurma.serie) {
      alert('Preencha todos os campos obrigatórios');
      return;
    }

    if (editingTurma) {
      // Editar turma existente
      setTurmas(turmas.map(t => 
        t.id === editingTurma.id 
          ? { ...t, ...novaTurma }
          : t
      ));
      setEditingTurma(null);
    } else {
      // Criar nova turma
      const turma: Turma = {
        id: String(turmas.length + 1),
        nome: novaTurma.nome,
        serie: novaTurma.serie,
        turno: novaTurma.turno,
        anoLetivo: novaTurma.anoLetivo,
        quantidadeAlunos: 0,
        professor: novaTurma.professor,
        anexos: []
      };
      setTurmas([...turmas, turma]);
    }

    setShowModal(false);
    setNovaTurma({ nome: '', serie: '', turno: 'Matutino', professor: '', anoLetivo: new Date().getFullYear() });
  };

  const handleEditTurma = (turma: Turma) => {
    setEditingTurma(turma);
    setNovaTurma({
      nome: turma.nome,
      serie: turma.serie,
      turno: turma.turno,
      professor: turma.professor || '',
      anoLetivo: turma.anoLetivo
    });
    setShowModal(true);
  };

  const handleDeleteTurma = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta turma?')) {
      setTurmas(turmas.filter(t => t.id !== id));
    }
  };

  const handleChangeAnoLetivo = (turmaId: string, novoAno: number) => {
    setTurmas(turmas.map(t => 
      t.id === turmaId 
        ? { ...t, anoLetivo: novoAno }
        : t
    ));
  };

  const handleOpenAnexos = (turma: Turma) => {
    setTurmaAnexos(turma);
    setShowAnexosModal(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !turmaAnexos) return;

    const novosAnexos = Array.from(files).map((file, index) => ({
      id: `${Date.now()}-${index}`,
      nome: file.name,
      url: URL.createObjectURL(file),
      tipo: file.type,
      tamanho: file.size,
      dataUpload: new Date().toISOString()
    }));

    setTurmas(turmas.map(t => 
      t.id === turmaAnexos.id 
        ? { ...t, anexos: [...(t.anexos || []), ...novosAnexos] }
        : t
    ));

    // Atualizar turmaAnexos para refletir mudanças
    setTurmaAnexos({
      ...turmaAnexos,
      anexos: [...(turmaAnexos.anexos || []), ...novosAnexos]
    });
  };

  const handleDeleteAnexo = (anexoId: string) => {
    if (!turmaAnexos) return;
    
    if (confirm('Tem certeza que deseja excluir este anexo?')) {
      setTurmas(turmas.map(t => 
        t.id === turmaAnexos.id 
          ? { ...t, anexos: (t.anexos || []).filter(a => a.id !== anexoId) }
          : t
      ));

      setTurmaAnexos({
        ...turmaAnexos,
        anexos: (turmaAnexos.anexos || []).filter(a => a.id !== anexoId)
      });
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Gestão de Turmas</h1>
            <p className="text-gray-600">Gerencie todas as turmas da escola</p>
          </div>
          <button
            onClick={() => {
              setEditingTurma(null);
              setNovaTurma({ nome: '', serie: '', turno: 'Matutino', professor: '', anoLetivo: new Date().getFullYear() });
              setShowModal(true);
            }}
            className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Plus className="w-5 h-5" />
            <span>Nova Turma</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total de Turmas</p>
                <p className="text-2xl font-bold text-gray-900">{turmas.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-xl">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total de Alunos</p>
                <p className="text-2xl font-bold text-gray-900">
                  {turmas.reduce((acc, t) => acc + t.quantidadeAlunos, 0)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-orange-100 rounded-xl">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Turno Matutino</p>
                <p className="text-2xl font-bold text-gray-900">
                  {turmas.filter(t => t.turno === 'Matutino').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Turno Vespertino</p>
                <p className="text-2xl font-bold text-gray-900">
                  {turmas.filter(t => t.turno === 'Vespertino').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de Turmas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {turmas.map((turma) => (
            <div
              key={turma.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{turma.nome}</h3>
                  <p className="text-sm text-gray-600">{turma.serie}</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditTurma(turma)}
                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Pencil className="w-4 h-4 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleDeleteTurma(turma.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Turno: <span className="font-semibold text-gray-900">{turma.turno}</span></span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">Alunos: <span className="font-semibold text-gray-900">{turma.quantidadeAlunos}</span></span>
                </div>

                {turma.professor && (
                  <div className="flex items-center gap-2 text-sm">
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Prof: <span className="font-semibold text-gray-900">{turma.professor}</span></span>
                  </div>
                )}

                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500">Ano Letivo:</span>
                    <select
                      value={turma.anoLetivo}
                      onChange={(e) => handleChangeAnoLetivo(turma.id, Number(e.target.value))}
                      className="text-xs font-semibold text-gray-900 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent cursor-pointer hover:bg-gray-100 transition-colors"
                    >
                      {[2022, 2023, 2024, 2025, 2026].map(ano => (
                        <option key={ano} value={ano}>{ano}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <button
                    onClick={() => handleOpenAnexos(turma)}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all shadow-md hover:shadow-lg"
                  >
                    <Paperclip className="w-4 h-4" />
                    <span className="text-sm font-medium">
                      Anexos {turma.anexos && turma.anexos.length > 0 ? `(${turma.anexos.length})` : ''}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Nova/Editar Turma */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {editingTurma ? 'Editar Turma' : 'Nova Turma'}
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Turma *
                  </label>
                  <input
                    type="text"
                    value={novaTurma.nome}
                    onChange={(e) => setNovaTurma({ ...novaTurma, nome: e.target.value })}
                    placeholder="Ex: 1º Ano A"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Série *
                  </label>
                  <input
                    type="text"
                    value={novaTurma.serie}
                    onChange={(e) => setNovaTurma({ ...novaTurma, serie: e.target.value })}
                    placeholder="Ex: 1º Ano"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Turno *
                  </label>
                  <select
                    value={novaTurma.turno}
                    onChange={(e) => setNovaTurma({ ...novaTurma, turno: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Matutino">Matutino</option>
                    <option value="Vespertino">Vespertino</option>
                    <option value="Noturno">Noturno</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ano Letivo *
                  </label>
                  <select
                    value={novaTurma.anoLetivo}
                    onChange={(e) => setNovaTurma({ ...novaTurma, anoLetivo: Number(e.target.value) })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {[2022, 2023, 2024, 2025, 2026].map(ano => (
                      <option key={ano} value={ano}>{ano}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Professor
                  </label>
                  <input
                    type="text"
                    value={novaTurma.professor}
                    onChange={(e) => setNovaTurma({ ...novaTurma, professor: e.target.value })}
                    placeholder="Nome do professor"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setEditingTurma(null);
                  }}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleAddTurma}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
                >
                  {editingTurma ? 'Salvar' : 'Criar Turma'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de Anexos */}
        {showAnexosModal && turmaAnexos && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Anexos da Turma</h2>
                    <p className="text-sm text-gray-600 mt-1">{turmaAnexos.nome} - {turmaAnexos.serie}</p>
                  </div>
                  <button
                    onClick={() => setShowAnexosModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {/* Upload de Arquivos */}
                <div className="mb-6">
                  <label className="block w-full">
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50/50 transition-all cursor-pointer">
                      <Paperclip className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Clique para adicionar arquivos
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, DOC, DOCX, XLS, XLSX, PNG, JPG (máx. 10MB)
                      </p>
                    </div>
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                    />
                  </label>
                </div>

                {/* Lista de Anexos */}
                {turmaAnexos.anexos && turmaAnexos.anexos.length > 0 ? (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                      Arquivos Anexados ({turmaAnexos.anexos.length})
                    </h3>
                    {turmaAnexos.anexos.map((anexo) => (
                      <div
                        key={anexo.id}
                        className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors"
                      >
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <FileText className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {anexo.nome}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatFileSize(anexo.tamanho)} • {new Date(anexo.dataUpload).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={anexo.url}
                            download={anexo.nome}
                            className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                            title="Baixar arquivo"
                          >
                            <Download className="w-4 h-4 text-blue-600" />
                          </a>
                          <button
                            onClick={() => handleDeleteAnexo(anexo.id)}
                            className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                            title="Excluir arquivo"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm text-gray-500">Nenhum anexo adicionado ainda</p>
                  </div>
                )}
              </div>

              <div className="p-6 border-t border-gray-200">
                <button
                  onClick={() => setShowAnexosModal(false)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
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
