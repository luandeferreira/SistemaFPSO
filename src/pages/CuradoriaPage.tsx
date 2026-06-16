import React, { useState } from 'react';
import { GovernanceItem, AuditTrail } from '../types';

interface CuradoriaPageProps {
  itemId: string;
  governanceList: GovernanceItem[];
  auditTrailList: AuditTrail[];
  onApprove: (itemId: string, newAuditLog: AuditTrail) => void;
  onReject: (itemId: string) => void;
  onNavigate: (path: string) => void;
  onSuccessToast: (msg: string) => void;
}

export default function CuradoriaPage({
  itemId,
  governanceList,
  auditTrailList,
  onApprove,
  onReject,
  onNavigate,
  onSuccessToast,
}: CuradoriaPageProps) {
  // Find current item
  const item = governanceList.find((g) => g.id === itemId) || governanceList[0];

  // Editable states for human review feedback
  const [editedName, setEditedName] = useState(item?.suggestedItem.name || '');
  const [editedCategory, setEditedCategory] = useState(item?.suggestedItem.category || '');
  const [editedManufacturer, setEditedManufacturer] = useState(item?.suggestedItem.manufacturer || '');
  const [editedPrice, setEditedPrice] = useState(item?.suggestedItem.unitPrice || '');

  if (!item) {
    return (
      <div className="p-8 text-center text-slate-600 font-sans">
        Carregando lote de curadoria ou item inexistente...
      </div>
    );
  }

  const handleApproveAction = () => {
    // Generate new active audit log entry
    const newLog: AuditTrail = {
      id: 'a' + Math.random().toString(),
      user: 'Rodrigo Maia (Curador)',
      avatarInitials: 'RM',
      timestamp: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().substring(0, 5),
      action: 'Aprovação de Lote',
      field: 'DESC_ITEM -> ' + editedName,
      previousValue: item.rawJson.DESC_ITEM,
    };

    onApprove(item.id, newLog);
    onSuccessToast(`✓ Item ${item.batchId} homologado com sucesso no Catálogo e sincronizado ao ERP!`);
    
    setTimeout(() => {
      onNavigate('/dashboard/governanca');
    }, 1000);
  };

  const handleRejectAction = () => {
    onReject(item.id);
    onSuccessToast(`✕ Item ${item.batchId} rejeitado pelo Curacao com sucesso. O fornecedor de origem será notificado.`);
    
    setTimeout(() => {
      onNavigate('/dashboard/governanca');
    }, 1000);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header with quick navigation breadcrumb back */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-mono">
            <span>CURADORIA MANUAL</span>
            <span>/</span>
            <span className="text-primary font-bold">{item.batchId}</span>
          </div>

          <h2 className="font-display text-2xl font-extrabold text-slate-900 leading-tight">
            Análise do Lote {item.batchId}
          </h2>
          <p className="text-slate-605 text-xs text-slate-500 mt-1">
            Origem: <strong>{item.source}</strong> (Ingestão: {item.ingestDate}) • Confiança IA: <strong>{item.confidence}%</strong>
          </p>
        </div>

        <button
          onClick={() => onNavigate('/dashboard/governanca')}
          className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1.5 cursor-pointer bg-white border border-slate-200 px-4 py-2 rounded-lg"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Voltar ao painel de Governanca</span>
        </button>
      </div>

      {/* Main Split-View Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Raw SQL/JSON metadata from SAP */}
        <div className="lg:col-span-5 bg-slate-950 text-emerald-400 rounded-2xl p-6 shadow-lg border border-slate-850 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/10 shrink-0">
              <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-400">
                Dados Originais Brutos (SAP DB)
              </h3>
              <span className="text-[10px] font-bold text-emerald-500 bg-emerald-950 px-2.5 py-0.5 rounded font-mono">
                ORIGEM: JSON_RAW
              </span>
            </div>

            <div className="flex-1 overflow-auto bg-slate-900/60 p-4 rounded-xl border border-white/5 h-[320px]">
              <pre className="font-mono text-xs leading-relaxed overflow-x-auto text-emerald-450 selection:bg-slate-800">
                {JSON.stringify(item.rawJson, null, 2)}
              </pre>
            </div>
          </div>

          {/* Prompt metadata info */}
          <div className="pt-4 border-t border-white/10 text-[10px] text-slate-500 font-mono shrink-0">
            📌 Estes dados brutos foram lidos diretamente via conexão JDBC em lote semântico de MRO. Não alteráveis nesta aba.
          </div>
        </div>

        {/* Center Curatorship and Approval Panel (Forms, custom fields suggested by IA) */}
        <div className="lg:col-span-7 bg-white border border-border-light rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">
                Cadastro Padronizado Sugerido por IA
              </h3>
              <span className="bg-primary text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                MATEADO TAXONOMIA MRO
              </span>
            </div>

            {/* Editable field list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Nome do Ativo Padronizado
                </label>
                <input
                  type="text"
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-primary focus:ring-1 focus:ring-accent-sky focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Categoria MRO Primária
                </label>
                <input
                  type="text"
                  value={editedCategory}
                  onChange={(e) => setEditedCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-primary focus:ring-1 focus:ring-accent-sky focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                  Fabricante Sugerido
                </label>
                <input
                  type="text"
                  value={editedManufacturer}
                  onChange={(e) => setEditedManufacturer(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-primary focus:ring-1 focus:ring-accent-sky focus:bg-white"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono font-sans">
                  Preço Unitário sugerido (BRL)
                </label>
                <input
                  type="text"
                  value={editedPrice}
                  onChange={(e) => setEditedPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-800 outline-none focus:border-primary focus:ring-1 focus:ring-accent-sky focus:bg-white"
                />
              </div>
            </div>

            {/* AI Justification */}
            <div className="bg-sky-50 border border-[#2559bd]/15 p-4 rounded-xl space-y-1">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest font-mono flex items-center gap-1">
                <span className="material-symbols-outlined text-[15px]">psychology</span>
                Justificativa Semântica do Algoritmo IA
              </p>
              <p className="text-slate-705 text-xs leading-relaxed font-semibold">
                {item.suggestedItem.aiJustification}
              </p>
            </div>
          </div>

          {/* Action buttons embedded in between */}
          <div className="pt-6 border-t border-slate-100 flex gap-4 mt-6">
            <button
              onClick={handleRejectAction}
              className="flex-1 py-3 border border-rose-250 text-rose-600 hover:bg-rose-50 font-bold rounded-lg transition-all active:scale-95 text-xs cursor-pointer"
            >
              Rejeitar e Descartar Lote
            </button>
            <button
              onClick={handleApproveAction}
              className="flex-[2] py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">assignment_turned_in</span>
              Aprovar & Homologar Item Cadastro
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Audit Trail (Exibe a trilha de auditoria para o usuário de forma nítida) */}
      <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-5 border-b border-border-light bg-slate-50/60">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-sans">
            Trilha de Auditoria do Ativo (Audit Trail)
          </h4>
          <p className="text-xs text-slate-500 mt-1">Histórico completo de alterações manuais e mecânicas de metadados para auditorias de conformidade do setor.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-sans">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-550 uppercase tracking-widest border-b border-border-light">
                <th className="px-6 py-4">Operador responsável</th>
                <th className="px-6 py-4">Data e hora</th>
                <th className="px-6 py-4">Tipo de Ação</th>
                <th className="px-6 py-4">Elemento alterado</th>
                <th className="px-6 py-4">Valor Cadastral Original</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light text-slate-700">
              {auditTrailList.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
                        {log.avatarInitials}
                      </div>
                      <span className="font-bold text-slate-800">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{log.timestamp}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#ededf6] text-slate-600 uppercase tracking-wide">
                      {log.action}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-slate-700 font-mono">{log.field}</td>
                  <td className="px-6 py-4 text-slate-450 line-through font-mono text-[11px]">{log.previousValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
