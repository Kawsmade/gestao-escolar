"use client";

import { useState } from 'react';
import { Calendar, Plus, FileText, Paperclip, X, ChevronLeft, ChevronRight, Download, Trash2 } from 'lucide-react';
import { Bilhete } from '@/lib/types';
import { bilhetesMock, turmasMock } from '@/lib/data';

export default function CalendarioPage() {
  const [bilhetes, setBilhetes] = useState<Bilhete[]>(bilhetesMock);
  const [anoSelecionado, setAnoSelecionado] = useState(2024);
  const [mesSelecionado, setMesSelecionado] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingBilhete, setEditingBilhete] = useState<Bilhete | null>(null);
  
  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    data: '',
    tipo: 'Aviso' as Bilhete['tipo'],
    turmaIds: [] as string[],
  });

  const [anexos, setAnexos] = useState<File[]>([]);

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const tipoColors = {
    'Evento': 'bg-purple-100 text-purple-700 border-purple-300',
    'Reunião': 'bg-blue-100 text-blue-700 border-blue-300',
    'Feriado': 'bg-red-100 text-red-700 border-red-300',
    'Aviso': 'bg-yellow-100 text-yellow-700 border-yellow-300',
    'Outro': 'bg-gray-100 text-gray-700 border-gray-300',
  };

  const getBilhetesPorMes = (mes: number) => {
    return bilhetes.filter(bilhete => {
      const data = new Date(bilhete.data);
      return data.getFullYear() === anoSelecionado && data.getMonth() === mes;
    });
  };

  const handleOpenModal = (bilhete?: Bilhete) => {
    if (bilhete) {
      setEditingBilhete(bilhete);
      setFormData({
        titulo: bilhete.titulo,
        descricao: bilhete.descricao,
        data: bilhete.data,
        tipo: bilhete.tipo,
        turmaIds: bilhete.turmaIds || [],
      });
    } else {
      setEditingBilhete(null);
      setFormData({
        titulo: '',
        descricao: '',
        data: '',
        tipo: 'Aviso',
        turmaIds: [],
      });
    }
    setAnexos([]);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBilhete(null);
    setFormData({
      titulo: '',
      descricao: '',
      data: '',
      tipo: 'Aviso',
      turmaIds: [],
    });
    setAnexos([]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setAnexos(Array.from(e.target.files));
    }
  };

  const handleRemoveFile = (index: number) => {
    setAnexos(anexos.filter((_, i) => i !== index));
  };

  const handleDeleteAnexoBilhete = (bilheteId: string, anexoId: string) => {
    if (confirm('Tem certeza que deseja excluir este anexo?')) {
      setBilhetes(bilhetes.map(b => 
        b.id === bilheteId 
          ? { ...b, anexos: (b.anexos || []).filter(a => a.id !== anexoId) }
          : b
      ));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const anexosProcessados = anexos.map((file, index) => ({
      id: `anexo-${Date.now()}-${index}`,
      nome: file.name,
      url: URL.createObjectURL(file),
      tipo: file.type,
      tamanho: file.size,
    }));

    if (editingBilhete) {
      setBilhetes(bilhetes.map(b => 
        b.id === editingBilhete.id 
          ? { ...b, ...formData, anexos: [...(b.anexos || []), ...anexosProcessados] }
          : b
      ));
    } else {
      const novoBilhete: Bilhete = {
        id: Date.now().toString(),
        ...formData,
        anexos: anexosProcessados,
        criadoEm: new Date().toISOString(),
      };
      setBilhetes([...bilhetes, novoBilhete]);
    }
    
    handleCloseModal();
  };

  const handleDeleteBilhete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este bilhete?')) {
      setBilhetes(bilhetes.filter(b => b.id !== id));
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Calendário Anual</h1>
                <p className="text-gray-600">Gerencie eventos e bilhetes escolares</p>
              </div>
            </div>
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <Plus className="w-5 h-5" />
              Novo Bilhete
            </button>
          </div>
        </div>

        {/* Seletor de Ano */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setAnoSelecionado(anoSelecionado - 1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h2 className="text-2xl font-bold text-gray-800">{anoSelecionado}</h2>
            <button
              onClick={() => setAnoSelecionado(anoSelecionado + 1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Grid de Meses */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {meses.map((mes, index) => {
            const bilhetesDoMes = getBilhetesPorMes(index);
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-4 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                onClick={() => setMesSelecionado(mesSelecionado === index ? null : index)}
              >
                <h3 className="text-lg font-bold text-gray-800 mb-3 border-b pb-2">
                  {mes}
                </h3>
                <div className="space-y-2">
                  {bilhetesDoMes.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">Nenhum evento</p>
                  ) : (
                    bilhetesDoMes.slice(0, 3).map(bilhete => (
                      <div
                        key={bilhete.id}
                        className={`text-xs p-2 rounded-lg border ${tipoColors[bilhete.tipo]}`}
                      >
                        <div className="font-semibold truncate">{bilhete.titulo}</div>
                        <div className="text-xs opacity-75">
                          {new Date(bilhete.data).toLocaleDateString('pt-BR')}
                        </div>
                      </div>
                    ))
                  )}
                  {bilhetesDoMes.length > 3 && (
                    <p className="text-xs text-gray-500 font-medium">
                      +{bilhetesDoMes.length - 3} mais
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Detalhes do Mês Selecionado */}
        {mesSelecionado !== null && (
          <div className="mt-6 bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {meses[mesSelecionado]} de {anoSelecionado}
              </h2>
              <button
                onClick={() => setMesSelecionado(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="space-y-4">
              {getBilhetesPorMes(mesSelecionado).map(bilhete => (
                <div
                  key={bilhete.id}
                  className="border rounded-xl p-4 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tipoColors[bilhete.tipo]}`}>
                          {bilhete.tipo}
                        </span>
                        <span className="text-sm text-gray-600">
                          {new Date(bilhete.data).toLocaleDateString('pt-BR', { 
                            day: '2-digit', 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{bilhete.titulo}</h3>
                      <p className="text-gray-600 mb-3">{bilhete.descricao}</p>
                      
                      {bilhete.turmaIds && bilhete.turmaIds.length > 0 && (
                        <div className="mb-3">
                          <p className="text-sm font-semibold text-gray-700 mb-1">Turmas:</p>
                          <div className="flex flex-wrap gap-2">
                            {bilhete.turmaIds.map(turmaId => {
                              const turma = turmasMock.find(t => t.id === turmaId);
                              return turma ? (
                                <span key={turmaId} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                                  {turma.nome}
                                </span>
                              ) : null;
                            })}
                          </div>
                        </div>
                      )}
                      
                      {bilhete.anexos && bilhete.anexos.length > 0 && (
                        <div>
                          <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
                            <Paperclip className="w-4 h-4" />
                            Anexos ({bilhete.anexos.length})
                          </p>
                          <div className="space-y-2">
                            {bilhete.anexos.map(anexo => (
                              <div
                                key={anexo.id}
                                className="flex items-center justify-between bg-gray-50 p-2 rounded-lg"
                              >
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-gray-500" />
                                  <div>
                                    <p className="text-sm font-medium text-gray-700">{anexo.nome}</p>
                                    <p className="text-xs text-gray-500">{formatFileSize(anexo.tamanho)}</p>
                                  </div>
                                </div>
                                <div className="flex gap-2">
                                  <a
                                    href={anexo.url}
                                    download={anexo.nome}
                                    className="p-1 hover:bg-blue-100 rounded transition-colors"
                                    title="Baixar arquivo"
                                  >
                                    <Download className="w-4 h-4 text-blue-600" />
                                  </a>
                                  <button
                                    onClick={() => handleDeleteAnexoBilhete(bilhete.id, anexo.id)}
                                    className="p-1 hover:bg-red-100 rounded transition-colors"
                                    title="Excluir arquivo"
                                  >
                                    <Trash2 className="w-4 h-4 text-red-600" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOpenModal(bilhete)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                      >
                        <FileText className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteBilhete(bilhete.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modal de Criar/Editar Bilhete */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {editingBilhete ? 'Editar Bilhete' : 'Novo Bilhete'}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Título
                  </label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descrição
                  </label>
                  <textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Data
                    </label>
                    <input
                      type="date"
                      value={formData.data}
                      onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Tipo
                    </label>
                    <select
                      value={formData.tipo}
                      onChange={(e) => setFormData({ ...formData, tipo: e.target.value as Bilhete['tipo'] })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="Evento">Evento</option>
                      <option value="Reunião">Reunião</option>
                      <option value="Feriado">Feriado</option>
                      <option value="Aviso">Aviso</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Turmas (opcional)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {turmasMock.map(turma => (
                      <label key={turma.id} className="flex items-center gap-2 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.turmaIds.includes(turma.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({ ...formData, turmaIds: [...formData.turmaIds, turma.id] });
                            } else {
                              setFormData({ ...formData, turmaIds: formData.turmaIds.filter(id => id !== turma.id) });
                            }
                          }}
                          className="rounded text-purple-600 focus:ring-purple-500"
                        />
                        <span className="text-sm text-gray-700">{turma.nome}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Anexos
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-purple-500 transition-colors">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <Paperclip className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">
                        Clique para adicionar arquivos
                      </p>
                    </label>
                  </div>

                  {anexos.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {anexos.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-gray-50 p-2 rounded-lg"
                        >
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-gray-500" />
                            <div>
                              <p className="text-sm font-medium text-gray-700">{file.name}</p>
                              <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveFile(index)}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                          >
                            <X className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    {editingBilhete ? 'Salvar' : 'Criar'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
