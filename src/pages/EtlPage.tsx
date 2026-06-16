import React, { useState } from 'react';
import { EtlLog } from '../types';

interface EtlPageProps {
  onNavigate: (path: string) => void;
  logsList: EtlLog[];
  onForceSync: (logId: string) => void;
}

export default function EtlPage({ onNavigate, logsList, onForceSync }: EtlPageProps) {
  const [filterText, setFilterText] = useState('');
  const [syncingId, setSyncingId] = useState<string | null>(null);

  // Simulated metrics
  const metrics = [
    { label: 'Ativos Processados', value: '1.2M', growth: '+12%', icon: 'database', color: 'text-primary bg-primary/5' },
    { label: 'Taxa de Sucesso', value: '99.8%', growth: 'Estável', icon: 'check_circle', color: 'text-emerald-700 bg-emerald-50' },
    { label: 'Volume de Dados', value: '450GB', growth: 'PDF/Excel', icon: 'hard_drive', color: 'text-secondary bg-slate-100' },
    { label: 'Conexões Ativas', value: '12 fontes', growth: 'SAP/ERP', icon: 'settings_input_component', color: 'text-amber-700 bg-amber-50' },
  ];

  const handleForceSyncInternal = (logId: string) => {
    setSyncingId(logId);
    setTimeout(() => {
      onForceSync(logId);
      setSyncingId(null);
    }, 1500);
  };

  const filteredLogs = logsList.filter(log => 
    log.source.toLowerCase().includes(filterText.toLowerCase()) ||
    log.subSource.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="space-y-8 font-sans">
      {/* Page header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-primary">Painel Operacional ETL</h2>
          <p className="text-slate-605 text-sm mt-1 leading-relaxed">
            Monitoramento em tempo real do processamento de dados corporativos e da esteira de ingestão semântica.
          </p>
        </div>

        <div className="bg-white border border-border-light rounded-xl px-4 py-2 flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 font-bold text-emerald-750">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Sistema Operacional Online
          </span>
          <span className="text-slate-300">|</span>
          <span className="font-mono text-slate-500">Último backup: 14:02</span>
        </div>
      </div>

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((metric, idx) => (
          <div key={idx} className="bg-white border border-border-light rounded-2xl p-5 shadow-xs hover:shadow-sm transition-all group">
            <div className="flex justify-between items-start mb-4">
              <span className={`p-2.5 rounded-xl ${metric.color} group-hover:scale-105 transition-transform material-symbols-outlined text-lg`}>
                {metric.icon}
              </span>
              <span className="text-[11px] font-bold text-slate-400 font-mono tracking-wider">{metric.growth}</span>
            </div>
            <p className="text-slate-500 text-xs font-semibold">{metric.label}</p>
            <h4 className="font-display text-xl font-extrabold text-[#191b22] mt-0.5">{metric.value}</h4>
          </div>
        ))}
      </div>

      {/* Status da Esteira de Dados Flow visualization diagram */}
      <div className="bg-white border border-border-light rounded-2xl p-6 shadow-xs space-y-6">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined">account_tree</span>
            Status da Esteira de Dados
          </h3>
          <div className="flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/20 rounded-full text-xs font-bold text-primary">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span>SINC EM CURSO</span>
          </div>
        </div>

        {/* Horizontal steps flow */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative items-center">
          {/* Step 1 */}
          <div className="bg-white border border-primary/40 rounded-xl p-4 text-center shadow-sm relative z-10 space-y-2">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-xl">upload_file</span>
            </div>
            <p className="text-xs font-bold text-primary">1. Ingestão</p>
            <p className="text-[10px] text-slate-500 font-sans">Lendo de SAP S/4HANA</p>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-primary w-full" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-primary/40 rounded-xl p-4 text-center shadow-sm relative z-10 space-y-2">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-xl">architecture</span>
            </div>
            <p className="text-xs font-bold text-primary">2. Normalização</p>
            <p className="text-[10px] text-slate-500 font-sans">Padronização JSON</p>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-primary w-full" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white border-2 border-primary rounded-xl p-4 text-center shadow-md relative z-10 space-y-2 ring-4 ring-primary/5">
            <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center mx-auto animate-pulse">
              <span className="material-symbols-outlined text-xl">psychology</span>
            </div>
            <p className="text-xs font-bold text-primary">3. Enriquecimento IA</p>
            <p className="text-[10px] text-slate-500 font-sans">Extraindo Metadados</p>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-2 relative">
              <div className="h-full bg-primary w-4/5 animate-progress" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-center opacity-60 space-y-2">
            <div className="w-10 h-10 bg-slate-200 text-slate-500 rounded-full flex items-center justify-center mx-auto">
              <span className="material-symbols-outlined text-xl">insights</span>
            </div>
            <p className="text-xs font-bold text-slate-600">4. Indexação</p>
            <p className="text-[10px] text-slate-500 font-sans">Elasticsearch Cloud</p>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
              <div className="h-full bg-slate-350 w-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Logs Table Section */}
      <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
        {/* Table header containing actions */}
        <div className="px-6 py-5 border-b border-border-light flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/60">
          <div>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Histórico de Extração (Logs de Execução)</h4>
            <p className="text-xs text-slate-500 mt-1">Status e detalhes das últimas rotinas agendadas ou disparadas manual.</p>
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto">
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filtrar fontes..."
              className="px-3 py-1.5 border border-slate-250 focus:border-primary rounded-lg text-xs outline-none focus:ring-1 focus:ring-accent-sky text-slate-805"
            />
            <button
              onClick={() => onNavigate('/dashboard/etl/nova-conexao')}
              className="bg-primary hover:bg-primary-container text-white px-4 py-2 rounded-lg text-xs font-bold tracking-wide transition-all shadow-sm active:scale-95 flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              <span>Nova Conexão</span>
            </button>
          </div>
        </div>

        {/* Logs Table body */}
        <div className="overflow-x-auto font-sans">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-550 uppercase tracking-widest border-b border-border-light">
                <th className="px-6 py-4">Sistemas de Ingestão / Fonte</th>
                <th className="px-6 py-4">Início da Execução</th>
                <th className="px-6 py-4">Tempo de Duração</th>
                <th className="px-6 py-4">Status Operational</th>
                <th className="px-6 py-4 text-right">Ações Rápidas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {filteredLogs.map((log) => {
                const isSyncing = syncingId === log.id;
                return (
                  <tr key={log.id} className="hover:bg-accent-sky/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-[20px]">
                          {log.source.includes('SAP')
                            ? 'cloud_done'
                            : log.source.includes('Planilha')
                            ? 'description'
                            : 'dns'}
                        </span>
                        <div>
                          <p className="font-bold text-slate-800">{log.source}</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{log.subSource}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{log.startTime}</td>
                    <td className="px-6 py-4 text-slate-500 font-medium">{log.duration}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          log.status === 'Sucesso'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                            : log.status === 'Aguardando IA'
                            ? 'bg-amber-50 text-amber-700 border-amber-100'
                            : 'bg-rose-50 text-rose-700 border-rose-105'
                        }`}
                      >
                        {log.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleForceSyncInternal(log.id)}
                        disabled={isSyncing}
                        className="bg-slate-100 text-slate-700 hover:text-primary hover:bg-accent-sky/20 px-3 py-1.5 rounded text-[11px] font-bold transition-all disabled:opacity-50 flex items-center gap-1.5 ml-auto cursor-pointer"
                      >
                        <span className={`material-symbols-outlined text-xs ${isSyncing ? 'animate-spin' : ''}`}>
                          sync
                        </span>
                        <span>{isSyncing ? 'Sincronizando...' : 'Forçar Sincronização'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
