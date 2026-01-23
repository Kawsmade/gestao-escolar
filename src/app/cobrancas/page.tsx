"use client";

import { useState, useEffect } from 'react';
import { Send, DollarSign, Clock, CheckCircle, AlertCircle, MessageSquare, Edit3, Save, X, Users, Upload, FileText, Image as ImageIcon, Trash2 } from 'lucide-react';
import { Cobranca } from '@/lib/types';

interface AttachedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  preview?: string;
}

export default function CobrancasPage() {
  const [cobrancas, setCobrancas] = useState<Cobranca[]>([]);
  const [selectedCobrancas, setSelectedCobrancas] = useState<string[]>([]);
  const [isEditingMessage, setIsEditingMessage] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'lote' | 'todos' | null>(null);
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  
  // Template padrão da mensagem
  const defaultMessage = `Esta é uma mensagem automática do *Soares Lisboa*.

📚 *Cobrança de Mensalidade*
👤 Aluno: {alunoNome}
💰 Valor: R$ {valor}
📅 Vencimento: {vencimento}

Para realizar o pagamento entre em contato com a escola
para pagamento com o pix segue a chave
(21) 99109-2302

Atenciosamente,
Equipe Soares Lisboa`;

  const [messageTemplate, setMessageTemplate] = useState(defaultMessage);
  const [tempMessage, setTempMessage] = useState(defaultMessage);

  // Carregar mensagem personalizada do localStorage
  useEffect(() => {
    const savedMessage = localStorage.getItem('cobrancaMessageTemplate');
    if (savedMessage) {
      setMessageTemplate(savedMessage);
      setTempMessage(savedMessage);
    }

    // Carregar arquivos anexados
    const savedFiles = localStorage.getItem('cobrancaAttachedFiles');
    if (savedFiles) {
      setAttachedFiles(JSON.parse(savedFiles));
    }
  }, []);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      // Validar tipo de arquivo
      const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      
      if (!validTypes.includes(file.type)) {
        alert(`Tipo de arquivo não suportado: ${file.name}`);
        return;
      }

      // Validar tamanho (máx 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert(`Arquivo muito grande: ${file.name}. Máximo 5MB.`);
        return;
      }

      const reader = new FileReader();
      
      reader.onload = (e) => {
        const newFile: AttachedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: file.type,
          size: file.size,
          url: e.target?.result as string,
          preview: file.type.startsWith('image/') ? e.target?.result as string : undefined
        };

        setAttachedFiles(prev => {
          const updated = [...prev, newFile];
          localStorage.setItem('cobrancaAttachedFiles', JSON.stringify(updated));
          return updated;
        });
      };

      reader.readAsDataURL(file);
    });

    // Limpar input
    event.target.value = '';
  };

  const handleRemoveFile = (fileId: string) => {
    setAttachedFiles(prev => {
      const updated = prev.filter(f => f.id !== fileId);
      localStorage.setItem('cobrancaAttachedFiles', JSON.stringify(updated));
      return updated;
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSaveMessage = () => {
    localStorage.setItem('cobrancaMessageTemplate', tempMessage);
    setMessageTemplate(tempMessage);
    setIsEditingMessage(false);
  };

  const handleCancelEdit = () => {
    setTempMessage(messageTemplate);
    setIsEditingMessage(false);
  };

  const handleResetMessage = () => {
    setTempMessage(defaultMessage);
  };

  const formatMessage = (cobranca: Cobranca) => {
    return messageTemplate
      .replace('{alunoNome}', cobranca.alunoNome)
      .replace('{valor}', cobranca.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 }))
      .replace('{vencimento}', new Date(cobranca.vencimento).toLocaleDateString('pt-BR'));
  };

  const handleEnviarWhatsApp = (cobranca: Cobranca) => {
    const mensagem = formatMessage(cobranca);
    const telefone = cobranca.responsavelTelefone.replace(/\D/g, '');
    
    // Adicionar informação sobre anexos se houver
    let mensagemFinal = mensagem;
    if (attachedFiles.length > 0) {
      mensagemFinal += `\n\n📎 *Anexos (${attachedFiles.length}):*\n`;
      attachedFiles.forEach((file, index) => {
        mensagemFinal += `${index + 1}. ${file.name}\n`;
      });
      mensagemFinal += '\n_Os arquivos serão enviados separadamente após esta mensagem._';
    }
    
    const url = `https://wa.me/55${telefone}?text=${encodeURIComponent(mensagemFinal)}`;
    
    window.open(url, '_blank');

    // Atualizar status da cobrança
    setCobrancas(cobrancas.map(c => 
      c.id === cobranca.id 
        ? { ...c, status: 'Enviado' as const, dataEnvio: new Date().toISOString().split('T')[0] }
        : c
    ));
  };

  const handleEnviarEmLote = () => {
    if (selectedCobrancas.length === 0) {
      alert('Selecione pelo menos uma cobrança para enviar');
      return;
    }

    setConfirmAction('lote');
    setShowConfirmDialog(true);
  };

  const handleEnviarParaTodos = () => {
    setConfirmAction('todos');
    setShowConfirmDialog(true);
  };

  const confirmarEnvio = () => {
    if (confirmAction === 'lote') {
      const cobrancasSelecionadas = cobrancas.filter(c => selectedCobrancas.includes(c.id));
      
      cobrancasSelecionadas.forEach((cobranca, index) => {
        setTimeout(() => {
          handleEnviarWhatsApp(cobranca);
        }, index * 500);
      });

      setSelectedCobrancas([]);
    } else if (confirmAction === 'todos') {
      const cobrancasPendentes = cobrancas.filter(c => c.status !== 'Pago');
      
      cobrancasPendentes.forEach((cobranca, index) => {
        setTimeout(() => {
          handleEnviarWhatsApp(cobranca);
        }, index * 500);
      });
    }

    setShowConfirmDialog(false);
    setConfirmAction(null);
  };

  const cancelarEnvio = () => {
    setShowConfirmDialog(false);
    setConfirmAction(null);
  };

  const toggleCobranca = (id: string) => {
    setSelectedCobrancas(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Pago':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'Pendente':
        return <Clock className="w-5 h-5 text-yellow-600" />;
      case 'Atrasado':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'Enviado':
        return <MessageSquare className="w-5 h-5 text-blue-600" />;
      default:
        return <Clock className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pago':
        return 'bg-green-100 text-green-700';
      case 'Pendente':
        return 'bg-yellow-100 text-yellow-700';
      case 'Atrasado':
        return 'bg-red-100 text-red-700';
      case 'Enviado':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const totalPendente = cobrancas.filter(c => c.status === 'Pendente' || c.status === 'Atrasado').length;
  const totalReceber = cobrancas
    .filter(c => c.status === 'Pendente' || c.status === 'Atrasado')
    .reduce((acc, c) => acc + c.valor, 0);

  const cobrancasPendentes = cobrancas.filter(c => c.status !== 'Pago');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">Gestão de Cobranças</h1>
            <p className="text-gray-600">Envie cobranças automáticas via WhatsApp</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            {selectedCobrancas.length > 0 && (
              <button
                onClick={handleEnviarEmLote}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Send className="w-5 h-5" />
                <span>Enviar {selectedCobrancas.length} Selecionadas</span>
              </button>
            )}
            {cobrancasPendentes.length > 0 && (
              <button
                onClick={handleEnviarParaTodos}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
              >
                <Users className="w-5 h-5" />
                <span>Enviar para Todos ({cobrancasPendentes.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Modal de Confirmação */}
        {showConfirmDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <AlertCircle className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Confirmar Envio</h3>
              </div>
              
              <p className="text-gray-700 mb-6">
                {confirmAction === 'lote' 
                  ? `Você está prestes a enviar mensagens de cobrança para ${selectedCobrancas.length} aluno(s) selecionado(s).`
                  : `Você está prestes a enviar mensagens de cobrança para TODOS os ${cobrancasPendentes.length} alunos com cobranças pendentes.`
                }
              </p>

              {attachedFiles.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-800 font-semibold mb-2">
                    📎 {attachedFiles.length} arquivo(s) anexado(s)
                  </p>
                  <p className="text-xs text-blue-700">
                    Os arquivos serão mencionados na mensagem. Você precisará enviá-los manualmente após a mensagem de texto.
                  </p>
                </div>
              )}

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-yellow-800">
                  <strong>⚠️ Atenção:</strong> Esta ação abrirá múltiplas janelas do WhatsApp. Certifique-se de que deseja prosseguir.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={confirmarEnvio}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition-colors font-semibold"
                >
                  Sim, Enviar
                </button>
                <button
                  onClick={cancelarEnvio}
                  className="flex-1 bg-gray-600 text-white px-6 py-3 rounded-xl hover:bg-gray-700 transition-colors font-semibold"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Editor de Mensagem */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Mensagem de Cobrança</h2>
                <p className="text-sm text-gray-600">Personalize a mensagem enviada aos alunos</p>
              </div>
            </div>
            {!isEditingMessage && (
              <button
                onClick={() => setIsEditingMessage(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                <span>Editar</span>
              </button>
            )}
          </div>

          {isEditingMessage ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Template da Mensagem
                </label>
                <textarea
                  value={tempMessage}
                  onChange={(e) => setTempMessage(e.target.value)}
                  rows={12}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  placeholder="Digite a mensagem..."
                />
                <div className="mt-2 text-xs text-gray-500 space-y-1">
                  <p>💡 <strong>Variáveis disponíveis:</strong></p>
                  <p>• <code className="bg-gray-100 px-2 py-1 rounded">{'{alunoNome}'}</code> - Nome do aluno</p>
                  <p>• <code className="bg-gray-100 px-2 py-1 rounded">{'{valor}'}</code> - Valor da cobrança</p>
                  <p>• <code className="bg-gray-100 px-2 py-1 rounded">{'{vencimento}'}</code> - Data de vencimento</p>
                </div>
              </div>

              {/* Upload de Arquivos */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Anexar Arquivos e Imagens
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition-colors">
                  <input
                    type="file"
                    id="file-upload"
                    multiple
                    accept="image/*,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center gap-2"
                  >
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <Upload className="w-8 h-8 text-blue-600" />
                    </div>
                    <p className="text-sm font-semibold text-gray-700">
                      Clique para adicionar arquivos
                    </p>
                    <p className="text-xs text-gray-500">
                      Imagens (JPG, PNG, GIF, WEBP) ou Documentos (PDF, DOC, DOCX)
                    </p>
                    <p className="text-xs text-gray-400">
                      Máximo 5MB por arquivo
                    </p>
                  </label>
                </div>

                {/* Lista de Arquivos Anexados */}
                {attachedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    <p className="text-sm font-semibold text-gray-700">
                      Arquivos anexados ({attachedFiles.length}):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {attachedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg"
                        >
                          {file.preview ? (
                            <img
                              src={file.preview}
                              alt={file.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                              <FileText className="w-6 h-6 text-blue-600" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(file.size)}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveFile(file.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Remover arquivo"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleSaveMessage}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Mensagem</span>
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="flex items-center gap-2 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Cancelar</span>
                </button>
                <button
                  onClick={handleResetMessage}
                  className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Restaurar Padrão
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-sm font-semibold text-gray-700 mb-2">Prévia da mensagem:</p>
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">{messageTemplate}</pre>
              </div>

              {/* Arquivos Anexados (Visualização) */}
              {attachedFiles.length > 0 && (
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-3">
                    <ImageIcon className="w-5 h-5 text-blue-600" />
                    <p className="text-sm font-semibold text-blue-900">
                      {attachedFiles.length} arquivo(s) anexado(s)
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {attachedFiles.map((file) => (
                      <div key={file.id} className="relative group">
                        {file.preview ? (
                          <img
                            src={file.preview}
                            alt={file.name}
                            className="w-full h-20 object-cover rounded border border-blue-300"
                          />
                        ) : (
                          <div className="w-full h-20 bg-white rounded border border-blue-300 flex items-center justify-center">
                            <FileText className="w-8 h-8 text-blue-600" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all rounded flex items-center justify-center">
                          <p className="text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity px-2 text-center">
                            {file.name}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-xl">
                <DollarSign className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total de Cobranças</p>
                <p className="text-2xl font-bold text-gray-900">{cobrancas.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pendentes</p>
                <p className="text-2xl font-bold text-gray-900">{totalPendente}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-green-100 rounded-xl">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pagas</p>
                <p className="text-2xl font-bold text-gray-900">
                  {cobrancas.filter(c => c.status === 'Pago').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 rounded-xl">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">A Receber</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {totalReceber.toLocaleString('pt-BR')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lista de Cobranças */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCobrancas(cobrancas.filter(c => c.status !== 'Pago').map(c => c.id));
                        } else {
                          setSelectedCobrancas([]);
                        }
                      }}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aluno</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Referência</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Valor</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Vencimento</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {cobrancas.map((cobranca) => (
                  <tr key={cobranca.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      {cobranca.status !== 'Pago' && (
                        <input
                          type="checkbox"
                          checked={selectedCobrancas.includes(cobranca.id)}
                          onChange={() => toggleCobranca(cobranca.id)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                        />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-gray-900">{cobranca.alunoNome}</p>
                        <p className="text-sm text-gray-500">{cobranca.responsavelTelefone}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">{cobranca.mesReferencia}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">
                        R$ {cobranca.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-900">
                        {new Date(cobranca.vencimento).toLocaleDateString('pt-BR')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {getStatusIcon(cobranca.status)}
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(cobranca.status)}`}>
                          {cobranca.status}
                        </span>
                      </div>
                      {cobranca.dataEnvio && (
                        <p className="text-xs text-gray-500 mt-1">
                          Enviado em {new Date(cobranca.dataEnvio).toLocaleDateString('pt-BR')}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {cobranca.status !== 'Pago' && (
                        <button
                          onClick={() => handleEnviarWhatsApp(cobranca)}
                          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                        >
                          <Send className="w-4 h-4" />
                          <span className="hidden sm:inline">Enviar</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <MessageSquare className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">Como funciona o envio automático?</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Personalize a mensagem de cobrança no editor acima</li>
                <li>• Adicione arquivos e imagens que deseja anexar (comprovantes, boletos, etc)</li>
                <li>• Selecione as cobranças que deseja enviar ou use o botão "Enviar para Todos"</li>
                <li>• Confirme o envio no modal de confirmação</li>
                <li>• Clique em "Enviar" para abrir o WhatsApp com a mensagem pronta</li>
                <li>• A mensagem é personalizada automaticamente com os dados do aluno</li>
                <li>• Os arquivos anexados serão mencionados na mensagem (envie-os manualmente após o texto)</li>
                <li>• O status é atualizado automaticamente após o envio</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
