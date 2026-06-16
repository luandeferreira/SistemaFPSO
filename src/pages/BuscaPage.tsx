import React, { useState } from 'react';
import { Asset } from '../types';
import { INITIAL_ASSETS } from '../data';
import SlideOver from '../components/SlideOver';
import NautilusLogo from '../components/NautilusLogo';

interface BuscaPageProps {
  onCompare: (asset: Asset) => void;
  onAddToRequest: (asset: Asset) => void;
  selectedAsset: Asset | null;
  setSelectedAsset: (asset: Asset | null) => void;
}

export default function BuscaPage({ onCompare, onAddToRequest, selectedAsset, setSelectedAsset }: BuscaPageProps) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Asset[]>([]);
  
  // Sidebar Quick Filters State
  const [selectedManufacturer, setSelectedManufacturer] = useState<string>('Todos');
  const [selectedCriticality, setSelectedCriticality] = useState<string>('Todos');

  // Trigger search with simulated AI pipeline analysis
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setLoading(true);
    
    // Simulating Backend for Frontend (BFF) response
    setTimeout(() => {
      // Filter list of assets based on query (or return standard list matches)
      const keyword = query.toLowerCase();
      const matches = INITIAL_ASSETS.filter((asset) => {
        const matchesKeyword =
          asset.name.toLowerCase().includes(keyword) ||
          asset.sapId.toLowerCase().includes(keyword) ||
          asset.manufacturer.toLowerCase().includes(keyword) ||
          asset.specs.material.toLowerCase().includes(keyword);
        
        return matchesKeyword;
      });

      setResults(matches.length > 0 ? matches : INITIAL_ASSETS);
      setLoading(false);
      setHasSearched(true);
    }, 1600); // realistic time for AI semantic analysis
  };

  // Helper clear action
  const handleReset = () => {
    setQuery('');
    setResults([]);
    setHasSearched(false);
    setIsSearching(false);
  };

  // Filtered results combination
  const filteredResults = results.filter((item) => {
    const matchMfg = selectedManufacturer === 'Todos' || item.manufacturer === selectedManufacturer;
    const matchCrit = selectedCriticality === 'Todos' || item.criticality === selectedCriticality;
    return matchMfg && matchCrit;
  });

  return (
    <div className="space-y-8 font-sans">
      {/* Top Banner and Description */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-[#00327d]">
            Pesquisa Semântica de Ativos
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Utilize linguagem natural para buscar equivalências e materiais sob taxonomia integrada SAP MRO.
          </p>
        </div>

        {hasSearched && (
          <button
            onClick={handleReset}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]">refresh</span>
            <span>Nova busca</span>
          </button>
        )}
      </div>

      {/* Main Dual Grid: Filters Left + Search/Results Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Filter Sidebar Panel */}
        <div className="lg:col-span-3 bg-white border border-border-light rounded-2xl p-5 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <span className="material-symbols-outlined text-primary text-[20px] select-none">filter_list</span>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">Filtros Inteligentes</h3>
          </div>

          {/* Preset Search Queries */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Pesquisas Frequentes</p>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              <button
                onClick={() => { setQuery('Turbinas Gás-Vortex'); }}
                className="px-2.5 py-1.5 bg-[#f8f9fa] hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg text-left transition-all truncate"
              >
                🔎 Turbina Gás-Vortex 700
              </button>
              <button
                onClick={() => { setQuery('Válvula Reguladora de Pressão Pneumática'); }}
                className="px-2.5 py-1.5 bg-[#f8f9fa] hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg text-left transition-all truncate"
              >
                🔎 Válvula de Controle de Pressão
              </button>
              <button
                onClick={() => { setQuery('Bomba Centrífuga Super Duplex'); }}
                className="px-2.5 py-1.5 bg-[#f8f9fa] hover:bg-slate-200 text-slate-700 text-xs font-medium rounded-lg text-left transition-all truncate"
              >
                🔎 Bomba Centrífuga FlowStream
              </button>
            </div>
          </div>

          {/* Filter Manufacturer */}
          <div className="space-y-2.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Fabricante</label>
            <div className="space-y-1">
              {['Todos', 'Vortex Industries', 'FlowStream Corp', 'ValvTech Solutions'].map((mfg) => (
                <button
                  key={mfg}
                  onClick={() => setSelectedManufacturer(mfg)}
                  className={`w-full flex items-center justify-between text-xs px-2.5 py-2 rounded-lg text-left transition-all ${
                    selectedManufacturer === mfg
                      ? 'bg-accent-sky text-primary font-bold shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span>{mfg}</span>
                  {selectedManufacturer === mfg && (
                    <span className="material-symbols-outlined text-[13px]">check</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Criticality */}
          <div className="space-y-2.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Criticidade</label>
            <div className="flex flex-wrap gap-1.5">
              {['Todos', 'Crítica', 'Alta', 'Média'].map((crit) => (
                <button
                  key={crit}
                  onClick={() => setSelectedCriticality(crit)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedCriticality === crit
                      ? 'bg-primary text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {crit}
                </button>
              ))}
            </div>
          </div>

          {/* System status details snippet */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2 text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <p className="text-[10px] uppercase font-bold tracking-wider font-mono">Elasticsearch v8.2 Online</p>
            </div>
            <p className="text-[10px] text-slate-400 mt-1">Sincronização cadastral efetuada hoje às 14:02.</p>
          </div>
        </div>

        {/* Central Search Card + Loading + Results list */}
        <div className="lg:col-span-9 space-y-6">
          {/* Search Box Card Layout */}
          <form
            onSubmit={handleSearch}
            className="bg-white border border-border-light rounded-2xl p-6 shadow-sm hover:border-slate-300 transition-all space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-xl">auto_awesome</span>
              <p className="text-xs font-bold text-primary uppercase tracking-wider font-jans">
                IA Nautilus Semantic Search Engine
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">
                  search
                </span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Inspecione ativos digitando termos, ex: turbina gás-vortex 450bar com padrão ISO..."
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-250 focus:border-primary rounded-xl text-sm font-semibold outline-none focus:ring-4 focus:ring-[#00327d]/5 transition-all text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-container text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-primary/10 transition-transform active:scale-95 text-sm cursor-pointer whitespace-nowrap"
              >
                Inspecionar com IA
              </button>
            </div>

            <div className="flex flex-wrap gap-2 text-slate-500 text-xs items-center">
              <span className="font-bold text-[10px] uppercase text-slate-400 font-mono">Exemplos de comando:</span>
              {['"Turbina Gás Vortex"', '"Válvula Pneumática"', '"Bomba Centrífuga"'].map((example) => (
                <button
                  type="button"
                  key={example}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-[11px] font-sans font-medium transition-all"
                  onClick={() => setQuery(example.replace(/"/g, ''))}
                >
                  {example}
                </button>
              ))}
            </div>
          </form>

          {/* Hiding State Initial Guidance */}
          {!isSearching && (
            <div className="bg-white border border-border-light rounded-2xl p-12 text-center shadow-xs">
              <div className="w-16 h-16 bg-accent-sky text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <NautilusLogo size={36} variant="light" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">Aguardando Parâmetro de Busca</h3>
              <p className="text-slate-500 text-xs max-w-sm mx-auto mt-2">
                Digite uma peça com suas especificações de pressão ou material acima para extrair correspondências e compatibilidades via IA.
              </p>
            </div>
          )}

          {/* Action 1: Loading Skeleton state */}
          {loading && (
            <div className="space-y-4">
              {/* Highlight AI text status */}
              <div className="bg-accent-sky/30 border border-secondary-container/20 p-4 rounded-xl flex items-start gap-3 text-primary animate-pulse">
                <span className="material-symbols-outlined text-xl text-primary animate-spin">sync</span>
                <div className="text-xs">
                  <p className="font-bold">A Inteligência Artificial está analisando sinônimos e nomes técnicos...</p>
                  <p className="text-slate-600 mt-1">Consultando clusters de Elasticsearch para "Turbina", "Vortex" e buscando equivalências técnicas no banco de dados corporativo SAP.</p>
                </div>
              </div>

              {/* Grid of skeleton placeholder screens */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[1, 2].map((k) => (
                  <div key={k} className="bg-white border border-border-light rounded-xl p-6 space-y-4 shadow-sm animate-pulse">
                    <div className="flex justify-between items-center">
                      <div className="h-4 w-16 bg-slate-100 rounded-full" />
                      <div className="h-4 w-20 bg-slate-100 rounded-full" />
                    </div>
                    <div className="h-6 w-3/4 bg-slate-100 rounded" />
                    <div className="h-4 w-1/2 bg-slate-100 rounded" />
                    <div className="pt-4 border-t border-slate-50 flex justify-between">
                      <div className="h-4 w-1/3 bg-slate-100 rounded" />
                      <div className="h-4 w-6 bg-slate-100 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action 2: Loaded Results State */}
          {!loading && hasSearched && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <p className="text-xs font-semibold text-slate-500">
                  Exibindo <strong className="text-primary">{filteredResults.length}</strong> de Ativos compatíveis com "{query}"
                </p>

                <div className="flex gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded bg-[#ededf6] text-[10px] font-bold text-slate-600">
                    MRO SAP UNIFIED
                  </span>
                </div>
              </div>

              {filteredResults.length === 0 ? (
                <div className="bg-amber-50/60 border border-amber-100 text-amber-900 p-6 rounded-xl text-center text-xs">
                  Nenhum registro encontrado para os filtros e modelo selecionado. Tente remover filtros ou usar outra palavra-chave.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredResults.map((asset) => {
                    // Match visual high fidelity (highlight if TX-V700-SP01 has 98% with border)
                    const isVortex = asset.sapId === 'TX-V700-SP01';
                    return (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedAsset(asset)}
                        className={`bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between border ${
                          isVortex ? 'border-2 border-primary ring-4 ring-primary/5' : 'border-border-light'
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="flex justify-between items-start">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                asset.criticality === 'Crítica'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-100'
                                  : asset.criticality === 'Alta'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-emerald-50 text-emerald-700'
                              }`}
                            >
                              {asset.criticality === 'Crítica' ? 'Peça Crítica' : `Ativo ${asset.criticality}`}
                            </span>
                            <div className="flex items-center gap-1 text-primary">
                              <span className="material-symbols-outlined text-[18px] fill-1 text-primary">stars</span>
                              <span className="text-xs font-extrabold">{asset.similarity}% Equivalência</span>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-display text-lg font-extrabold text-slate-800 tracking-tight leading-snug">
                              {asset.name}
                            </h4>
                            <p className="text-xs text-slate-500 font-mono mt-1">SAP ID: {asset.sapId}</p>
                          </div>

                          <div className="space-y-1.5 pt-1.5 font-sans">
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-400">Material:</span>
                              <span className="font-semibold text-slate-700">{asset.specs.material}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-400">Pressão Máxima:</span>
                              <span className="font-semibold text-slate-700">{asset.specs.maxPressure}</span>
                            </div>
                          </div>
                        </div>

                        {/* Interactive Open button at Bottom */}
                        <div className="pt-4 mt-4 border-t border-slate-50 flex items-center justify-between text-primary text-xs font-bold leading-none">
                          <span className="group-hover:translate-x-1 transition-all flex items-center gap-1 text-[11px] font-sans">
                            Inspecionar Especificações 3D & Detalhes
                          </span>
                          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action 3: Overlaid SlideOver Drawer Details component */}
      <SlideOver
        asset={selectedAsset}
        onClose={() => setSelectedAsset(null)}
        onCompare={onCompare}
        onAddToRequest={onAddToRequest}
      />
    </div>
  );
}
