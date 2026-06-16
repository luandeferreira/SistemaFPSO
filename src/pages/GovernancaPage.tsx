import React, { useState } from 'react';
import { GovernanceItem } from '../types';

interface GovernancaPageProps {
  onNavigate: (path: string) => void;
  governanceList: GovernanceItem[];
}

export default function GovernancaPage({ onNavigate, governanceList }: GovernancaPageProps) {
  const [filterSource, setFilterSource] = useState('Todas');

  const filteredItems = governanceList.filter(item => 
    filterSource === 'Todas' || item.source === filterSource
  );

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div>
        <h2 className="font-display text-2xl font-extrabold text-primary">Portal de Governança e Homologação</h2>
        <p className="text-slate-600 text-sm mt-1">
          Painel de validação e curadoria para aprovação manual de itens oriundos de fontes heterogêneas de MRO.
        </p>
      </div>

      {/* Stats summary banner */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1">
          <p className="text-slate-500 text-xs font-semibold">Itens Pendentes de Curadoria</p>
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-3xl font-extrabold text-slate-900">{governanceList.length}</h4>
            <span className="text-xs font-bold text-amber-500 bg-amber-50 px-2 py-0.5 rounded">Ação requerida</span>
          </div>
        </div>

        <div className="space-y-1 border-y md:border-y-0 md:border-x border-slate-100 md:px-6">
          <p className="text-slate-500 text-xs font-semibold">Acurácia Média da IA</p>
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-3xl font-extrabold text-emerald-600">85.0%</h4>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Alta Confiança</span>
          </div>
        </div>

        <div className="space-y-1 md:pl-6">
          <p className="text-slate-500 text-xs font-semibold">Itens Processados Automático (Semana)</p>
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-3xl font-extrabold text-indigo-750">2.4k</h4>
            <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">Taxonomia Ativa</span>
          </div>
        </div>
      </div>

      {/* Control table for pending items */}
      <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
        {/* Table Filters Header */}
        <div className="px-6 py-5 border-b border-border-light flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/60">
          <div>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Caixa de Entrada de Homologações</h4>
            <p className="text-xs text-slate-505 mt-1">Aprove ou rejeite as padronizações sugeridas por IA.</p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            {['Todas', 'SAP S/4HANA', 'ERP Protheus', 'Excel (Logística)'].map((src) => (
              <button
                key={src}
                onClick={() => setFilterSource(src)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filterSource === src
                    ? 'bg-primary text-white font-bold shadow-sm'
                    : 'bg-slate-100 text-slate-650 hover:bg-slate-200'
                }`}
              >
                {src}
              </button>
            ))}
          </div>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-550 uppercase tracking-widest border-b border-border-light">
                <th className="px-6 py-4">Lote Operacional / ID</th>
                <th className="px-6 py-4">Origem dos Dados</th>
                <th className="px-6 py-4">Ingerido em</th>
                <th className="px-6 py-4">Descrição Original Bruta</th>
                <th className="px-6 py-4">Novo Nome Sugerido IA</th>
                <th className="px-6 py-4 text-center">Confiança</th>
                <th className="px-6 py-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-accent-sky/5 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-slate-800">{item.batchId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-xs text-slate-400">dns</span>
                      <span className="font-semibold text-slate-700">{item.source}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 font-medium">{item.ingestDate}</td>
                  <td className="px-6 py-4">
                    <code className="text-[11px] bg-slate-100 text-slate-705 px-1.5 py-0.5 rounded font-mono">
                      {item.rawJson.DESC_ITEM}
                    </code>
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800 font-sans">
                    {item.suggestedItem.name}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        item.confidence >= 90
                          ? 'bg-emerald-50 text-emerald-700'
                          : item.confidence >= 80
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {item.confidence}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => onNavigate(`/dashboard/governanca/curadoria/${item.id}`)}
                      className="bg-primary hover:bg-primary-container text-white px-3.5 py-1.5 rounded text-[11px] font-bold transition-all shadow-sm flex items-center justify-center gap-1 ml-auto cursor-pointer"
                    >
                      <span>Analisar</span>
                      <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
