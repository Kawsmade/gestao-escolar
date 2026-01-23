"use client";

import Link from 'next/link';
import { GraduationCap, Users, UsersRound, DollarSign, TrendingUp, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { turmasMock, alunosMock, cobrancasMock } from '@/lib/data';

export default function Home() {
  const totalAlunos = alunosMock.length;
  const totalTurmas = turmasMock.length;
  const cobrancasPendentes = cobrancasMock.filter(c => c.status === 'Pendente' || c.status === 'Atrasado').length;
  const receitaMensal = alunosMock.reduce((acc, a) => acc + a.mensalidade, 0);
  const cobrancasPagas = cobrancasMock.filter(c => c.status === 'Pago').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Total de Alunos</p>
            <p className="text-3xl font-bold text-gray-900">{totalAlunos}</p>
            <p className="text-xs text-green-600 mt-2">Ativos no sistema</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <UsersRound className="w-8 h-8 text-purple-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Total de Turmas</p>
            <p className="text-3xl font-bold text-gray-900">{totalTurmas}</p>
            <p className="text-xs text-purple-600 mt-2">Ano letivo 2024</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <AlertCircle className="w-8 h-8 text-yellow-600" />
              </div>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Cobranças Pendentes</p>
            <p className="text-3xl font-bold text-gray-900">{cobrancasPendentes}</p>
            <p className="text-xs text-yellow-600 mt-2">Aguardando pagamento</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Receita Mensal</p>
            <p className="text-3xl font-bold text-gray-900">
              R$ {receitaMensal.toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-green-600 mt-2">Mensalidades ativas</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Link
            href="/turmas"
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl group-hover:scale-110 transition-transform">
                <UsersRound className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Turmas</h3>
                <p className="text-sm text-gray-600">Gerencie suas turmas</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              Crie, edite e organize todas as turmas da escola. Visualize informações detalhadas de cada turma.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-600 font-semibold">Ver turmas →</span>
              <span className="text-gray-500">{totalTurmas} turmas</span>
            </div>
          </Link>

          <Link
            href="/alunos"
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Alunos</h3>
                <p className="text-sm text-gray-600">Cadastre e gerencie</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              Cadastre novos alunos, gerencie informações pessoais e dados dos responsáveis.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-green-600 font-semibold">Ver alunos →</span>
              <span className="text-gray-500">{totalAlunos} alunos</span>
            </div>
          </Link>

          <Link
            href="/cobrancas"
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl group-hover:scale-110 transition-transform">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Cobranças</h3>
                <p className="text-sm text-gray-600">Automação via WhatsApp</p>
              </div>
            </div>
            <p className="text-gray-600 mb-4">
              Envie cobranças automáticas via WhatsApp. Acompanhe pagamentos e pendências.
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-purple-600 font-semibold">Ver cobranças →</span>
              <span className="text-gray-500">{cobrancasPendentes} pendentes</span>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cobranças Recentes */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Cobranças Recentes</h3>
              <Link href="/cobrancas" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                Ver todas →
              </Link>
            </div>
            <div className="space-y-4">
              {cobrancasMock.slice(0, 5).map((cobranca) => (
                <div key={cobranca.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="flex items-center gap-3">
                    {cobranca.status === 'Pago' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : cobranca.status === 'Atrasado' ? (
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-semibold text-gray-900">{cobranca.alunoNome}</p>
                      <p className="text-sm text-gray-600">{cobranca.mesReferencia}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      R$ {cobranca.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </p>
                    <p className={`text-xs font-semibold ${
                      cobranca.status === 'Pago' ? 'text-green-600' :
                      cobranca.status === 'Atrasado' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {cobranca.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Turmas Overview */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Visão Geral das Turmas</h3>
              <Link href="/turmas" className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                Ver todas →
              </Link>
            </div>
            <div className="space-y-4">
              {turmasMock.map((turma) => (
                <div key={turma.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-900">{turma.nome}</p>
                    <p className="text-sm text-gray-600">{turma.turno} • {turma.professor}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="font-semibold text-gray-900">{turma.quantidadeAlunos}</span>
                    </div>
                    <p className="text-xs text-gray-500">alunos</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
