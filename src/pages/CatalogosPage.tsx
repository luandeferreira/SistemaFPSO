import React, { useState } from 'react';
import { CatalogFile } from '../types';
import { INITIAL_CATALOGS } from '../data';

interface CatalogosPageProps {
  onNavigate: (path: string) => void;
  onAddCatalog: (catalog: CatalogFile) => void;
  catalogsList: CatalogFile[];
}

export default function CatalogosPage({ onNavigate, onAddCatalog, catalogsList }: CatalogosPageProps) {
  const [dragActive, setDragActive] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Handle simulated file drag
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Drag and drop attachment simulation
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleUploadedFile(e.target.files[0].name);
    }
  };

  const handleUploadedFile = (fileName: string) => {
    // Add to simulated lists
    const newCatalog: CatalogFile = {
      id: 'c' + (catalogsList.length + 1),
      name: fileName,
      uploadDate: 'Hoje, ' + new Date().toLocaleTimeString().substring(0, 5),
      status: 'Processando'
    };
    onAddCatalog(newCatalog);
    setSuccessMsg(`Simulado anexo de: ${fileName}. Pronto para correlacionar.`);

    setTimeout(() => {
      onNavigate('/dashboard/catalogos/mapeamento');
    }, 1500);
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Header */}
      <div>
        <h2 className="font-display text-2xl font-extrabold text-primary">
          Meus Catálogos de Produtos e Certificações
        </h2>
        <p className="text-slate-600 text-sm mt-1">
          Gerencie seus arquivos técnicos de MRO e mantenha seu catálogo atualizado para busca semântica em lote.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[16px]">check_circle</span>
            <span>{successMsg}</span>
          </div>
          <span className="text-[10px] animate-pulse">Redirecionando para o Mapeamento...</span>
        </div>
      )}

      {/* Hero Upload Section - Drag and Drop area */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload-input')?.click()}
        className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-primary bg-accent-sky/20 scale-[1.01]'
            : 'border-slate-250 hover:border-primary hover:bg-accent-sky/5 bg-white'
        }`}
      >
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
          <span className="material-symbols-outlined text-4xl font-light">cloud_upload</span>
        </div>
        
        <h3 className="text-base font-extrabold text-slate-800">Arraste e solte seus catálogos de fornecedor aqui</h3>
        <p className="text-slate-500 text-xs mt-1 max-w-sm">
          Aceitamos arquivos técnicos no formato PDF, XLSX, ou CSV de até 50MB por lote operacional.
        </p>

        <button className="mt-5 bg-primary text-white font-bold text-xs px-6 py-3 rounded-full hover:bg-primary-container shadow-sm active:scale-95 transition-all">
          Clique para navegar nos arquivos
        </button>

        <input
          id="file-upload-input"
          type="file"
          accept=".pdf,.xlsx,.csv"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Recents list Table */}
      <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-5 border-b border-border-light flex justify-between items-center bg-slate-50/60">
          <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-sans">
            Catálogos Recentes no Portal
          </h4>
          <span className="text-xs font-semibold text-slate-400">Total: {catalogsList.length}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-550 uppercase tracking-widest border-b border-border-light">
                <th className="px-6 py-3 font-sans">Nome do Arquivo</th>
                <th className="px-6 py-3 font-sans">Data de Upload</th>
                <th className="px-6 py-3 font-sans">Status de Ingestão</th>
                <th className="px-6 py-3 font-sans text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light text-xs font-sans">
              {catalogsList.map((file) => {
                const isPdf = file.name.endsWith('.pdf');
                return (
                  <tr key={file.id} className="hover:bg-accent-sky/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          {isPdf ? 'description' : 'table_chart'}
                        </span>
                        <span className="font-bold text-slate-800">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{file.uploadDate}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                          file.status === 'Processando'
                            ? 'bg-amber-50 text-amber-700 border-amber-100 animate-pulse'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${file.status === 'Processando' ? 'bg-amber-500 animate-ping' : 'bg-emerald-500'}`} />
                        {file.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => onNavigate('/dashboard/catalogos/mapeamento')}
                        className="text-[11px] font-bold text-primary hover:underline"
                      >
                        Mapear Colunas
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 flex gap-4 items-start">
          <span className="material-symbols-outlined text-primary text-2xl">auto_fix_high</span>
          <div>
            <h5 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-1.5 font-sans">Mapeamento Automatizado por IA</h5>
            <p className="text-slate-600 text-xs leading-relaxed font-sans">
              Nossa IA mapeia colunas como Desc_Prod, Cod_Ref e Preco_Unit automaticamente para a nossa taxonomia padrão de MRO, reduzindo esforço de engenharia de dados.
            </p>
          </div>
        </div>

        <div className="bg-slate-50 border border-border-light rounded-xl p-5 flex gap-4 items-start">
          <span className="material-symbols-outlined text-slate-600 text-2xl">gavel</span>
          <div>
            <h5 className="text-xs font-extrabold text-slate-800 uppercase tracking-widest mb-1.5 font-sans">Curadoria & Auditoria B2B</h5>
            <p className="text-slate-600 text-xs leading-relaxed font-sans">
              Camadas de dados brutos são segregadas no portal de governança. Nada é publicado no catálogo principal sem aprovação final dos curadores na Split-View.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
