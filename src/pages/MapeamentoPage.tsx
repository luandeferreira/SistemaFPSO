import React, { useState } from 'react';

interface MapeamentoPageProps {
  onNavigate: (path: string) => void;
  onSuccessToast: (message: string) => void;
}

export default function MapeamentoPage({ onNavigate, onSuccessToast }: MapeamentoPageProps) {
  const [descProd, setDescProd] = useState('Descrição do Ativo');
  const [codRef, setCodRef] = useState('Código do Fabricante');
  const [precoUnit, setPrecoUnit] = useState('Preço Unitário');
  const [mfrName, setMfrName] = useState('Nome do Fabricante');

  const handleConfirm = () => {
    onSuccessToast('✓ Mapeamento e correlação de metadados consolidada com sucesso via IA Nautilus!');
    setTimeout(() => {
      onNavigate('/dashboard/busca');
    }, 1200);
  };

  return (
    <div className="space-y-8 font-sans max-w-4xl mx-auto">
      {/* Step progress card header */}
      <div className="bg-white border border-border-light rounded-2xl shadow-sm overflow-hidden">
        <div className="px-8 py-5 bg-slate-50 border-b border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-primary uppercase tracking-wider font-sans">
              Passo 2 de 3: Correlação e Mapeamento de Colunas
            </span>
            <span className="text-xs font-extrabold text-primary font-mono">66% concluído</span>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[66%] transition-all duration-500" />
          </div>
        </div>

        {/* Form Body */}
        <div className="p-8 space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-primary leading-tight">Mapear Colunas do Catálogo</h3>
            <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-sans">
              Correlacione os cabeçalhos brutos do arquivo importado (coluna esquerda) com os campos sistêmicos padronizados do Nautilus Semantic Search (dropdowns direita).
            </p>
          </div>

          {/* Grid correlation entries */}
          <div className="space-y-3 pt-4">
            {/* Table sublabels */}
            <div className="grid grid-cols-2 gap-8 px-4 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              <span>Coluna do Arquivo Upado</span>
              <span>Campo Sistêmico Nautilus (Target)</span>
            </div>

            {/* Row 1: Desc_Prod */}
            <div className="grid grid-cols-2 gap-8 items-center p-4 bg-slate-50/60 border border-border-light rounded-xl hover:border-slate-350 transition-all">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400">table_chart</span>
                <span className="text-xs font-semibold font-mono text-slate-800">Desc_Prod</span>
              </div>
              <div className="relative">
                <select
                  value={descProd}
                  onChange={(e) => setDescProd(e.target.value)}
                  className="w-full bg-white border border-slate-250 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:border-primary focus:ring-1 focus:ring-accent-sky outline-none cursor-pointer appearance-none"
                >
                  <option>Descrição do Ativo</option>
                  <option>Código do Produto</option>
                  <option>Nomenclatura Fabricante</option>
                  <option>Categoria Primária</option>
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 material-symbols-outlined text-lg">
                  expand_more
                </span>
              </div>
            </div>

            {/* Row 2: Cod_Ref */}
            <div className="grid grid-cols-2 gap-8 items-center p-4 bg-slate-50/60 border border-border-light rounded-xl hover:border-slate-350 transition-all">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400">table_chart</span>
                <span className="text-xs font-semibold font-mono text-slate-800">Cod_Ref</span>
              </div>
              <div className="relative">
                <select
                  value={codRef}
                  onChange={(e) => setCodRef(e.target.value)}
                  className="w-full bg-white border border-slate-250 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:border-primary focus:ring-1 focus:ring-accent-sky outline-none cursor-pointer appearance-none"
                >
                  <option>Código do Fabricante</option>
                  <option>Nomenclatura Interna SAP</option>
                  <option>SKU do Item</option>
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 material-symbols-outlined text-lg">
                  expand_more
                </span>
              </div>
            </div>

            {/* Row 3: Preco_Unit */}
            <div className="grid grid-cols-2 gap-8 items-center p-4 bg-slate-50/60 border border-border-light rounded-xl hover:border-slate-350 transition-all">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400">table_chart</span>
                <span className="text-xs font-semibold font-mono text-slate-800">Preco_Unit</span>
              </div>
              <div className="relative">
                <select
                  value={precoUnit}
                  onChange={(e) => setPrecoUnit(e.target.value)}
                  className="w-full bg-white border border-slate-250 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:border-primary focus:ring-1 focus:ring-accent-sky outline-none cursor-pointer appearance-none"
                >
                  <option>Preço Unitário</option>
                  <option>Preço de Venda do Distribuidor</option>
                  <option>Valor de Referência</option>
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 material-symbols-outlined text-lg">
                  expand_more
                </span>
              </div>
            </div>

            {/* Row 4: Mfr_Name */}
            <div className="grid grid-cols-2 gap-8 items-center p-4 bg-slate-50/60 border border-border-light rounded-xl hover:border-slate-350 transition-all">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-slate-400">table_chart</span>
                <span className="text-xs font-semibold font-mono text-slate-800">Mfr_Name</span>
              </div>
              <div className="relative">
                <select
                  value={mfrName}
                  onChange={(e) => setMfrName(e.target.value)}
                  className="w-full bg-white border border-slate-250 rounded-lg px-3 py-2 text-xs font-semibold text-slate-700 focus:border-primary focus:ring-1 focus:ring-accent-sky outline-none cursor-pointer appearance-none"
                >
                  <option>Nome do Fabricante</option>
                  <option>Marca de Origem</option>
                  <option>Fornecedor Representante</option>
                </select>
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 material-symbols-outlined text-lg">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-between items-center">
          <button
            onClick={() => onNavigate('/dashboard/catalogos')}
            className="flex items-center gap-1.5 px-4 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-lg transition-all"
          >
            <span className="material-symbols-outlined text-base">arrow_back</span>
            <span>Voltar ao upload</span>
          </button>

          <button
            onClick={handleConfirm}
            className="px-6 py-3 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-full shadow-md active:scale-95 transition-all text-sm cursor-pointer"
          >
            Confirmar Mapeamento
          </button>
        </div>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-base">info</span>
            <h4 className="text-xs font-bold uppercase tracking-wider font-sans">Por que correlacionar?</h4>
          </div>
          <p className="text-slate-600 text-xs leading-relaxed font-sans">
            Mapear as colunas originais do seu Catálogo para o modelo sistêmico do Nautilus permite que novas turbinas, válvulas e bombas sejam instantaneamente ingeridas, interpretadas semanticamente e disponibilizadas para busca global.
          </p>
        </div>

        <div className="bg-white border border-[#2559bd]/25 rounded-2xl p-5 shadow-xs border relative overflow-hidden space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-base">auto_fix_high</span>
            <h4 className="text-xs font-bold uppercase tracking-wider font-sans">Sugestões Inteligentes de IA</h4>
          </div>
          <p className="text-slate-600 text-xs leading-relaxed font-sans">
            Analisamos as primeiras 100 linhas do seu arquivo e correlacionamos os cabeçalhos Desc_Prod e Cod_Ref automaticamente baseados na similaridade de nomes em relação aos campos do Nautilus.
          </p>
        </div>
      </div>
    </div>
  );
}
