import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Asset } from '../types';

interface SlideOverProps {
  asset: Asset | null;
  onClose: () => void;
  onCompare: (asset: Asset) => void;
  onAddToRequest: (asset: Asset) => void;
}

export default function SlideOver({ asset, onClose, onCompare, onAddToRequest }: SlideOverProps) {
  const [activeTab, setActiveTab] = useState<'geral' | 'certifs' | 'historico'>('geral');

  return (
    <AnimatePresence>
      {asset && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity"
          />

          {/* Drawer Body Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full md:w-[42%] bg-white shadow-2xl z-50 flex flex-col border-l border-border-light overflow-hidden"
          >
            {/* Header */}
            <div className="px-8 py-6 border-b border-border-light flex justify-between items-start shrink-0">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5 font-mono text-xs">
                  <span className="bg-accent-sky text-primary px-2.5 py-0.5 rounded font-bold tracking-wide">
                    ATIVO MECÂNICO
                  </span>
                  <span className="text-slate-400">•</span>
                  <span className="text-slate-600 font-medium tracking-wider">{asset.sapId}</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-slate-900 leading-tight">
                  {asset.name}
                </h2>
                <div className="flex items-center gap-1.5 mt-2 text-slate-500 font-sans text-xs">
                  <span className="material-symbols-outlined text-[16px] text-slate-400">factory</span>
                  <span>{asset.manufacturer}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
              {/* Radar Chart / AI Ingestion Insights */}
              <div className="bg-surface-off-white rounded-xl p-5 border border-border-light relative overflow-hidden">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-mono text-xs font-semibold text-primary uppercase tracking-widest flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] animate-pulse text-primary fill-1">
                      psychology
                    </span>
                    COMPATIBILIDADE TÉCNICA (IA)
                  </h4>
                  <span className="bg-primary text-white text-[10px] px-2.5 py-1 rounded-full font-bold font-mono shadow-sm">
                    SCORE: {(asset.similarity / 10).toFixed(1)}
                  </span>
                </div>

                {/* Radar Chart SVG simulation */}
                <div className="flex justify-center items-center py-4 relative h-48 bg-white border border-slate-100 rounded-lg">
                  {/* Grid Lines */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                    <div className="w-36 h-36 rounded-full border border-dashed border-primary/20 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full border border-dashed border-primary/30 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full border border-dashed border-primary/40"></div>
                      </div>
                    </div>
                  </div>

                  {/* SVG Polygon Shape */}
                  <svg className="w-36 h-36 relative z-10 drop-shadow-md" viewBox="0 0 100 100">
                    {/* Inner compatibility shade based on matching factor */}
                    <polygon
                      fill="rgba(0, 50, 125, 0.15)"
                      stroke="#00327d"
                      strokeWidth="1.5"
                      points="50,15 80,32 78,72 50,85 22,72 20,32"
                    />
                    {/* Dots */}
                    <circle cx="50" cy="15" fill="#00327d" r="2.5" />
                    <circle cx="80" cy="32" fill="#00327d" r="2.5" />
                    <circle cx="78" cy="72" fill="#00327d" r="2.5" />
                    <circle cx="50" cy="85" fill="#00327d" r="2.5" />
                    <circle cx="22" cy="72" fill="#00327d" r="2.5" />
                    <circle cx="20" cy="32" fill="#00327d" r="2.5" />
                  </svg>

                  {/* Labels positioned precisely */}
                  <span className="absolute top-1 text-[9px] font-bold text-slate-500 font-sans tracking-widest uppercase">PRESSÃO</span>
                  <span className="absolute bottom-1 text-[9px] font-bold text-slate-500 font-sans tracking-widest uppercase">TORQUE</span>
                  <span className="absolute right-4 text-[9px] font-bold text-slate-500 font-sans tracking-widest uppercase">VAZÃO</span>
                  <span className="absolute left-4 text-[9px] font-bold text-slate-500 font-sans tracking-widest uppercase">CALOR</span>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="border-b border-border-light">
                <div className="flex gap-6 text-xs font-sans font-semibold">
                  <button
                    onClick={() => setActiveTab('geral')}
                    className={`pb-3 border-b-2 transition-all ${
                      activeTab === 'geral'
                        ? 'border-primary text-primary font-bold'
                        : 'border-transparent text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Informações Gerais
                  </button>
                  <button
                    onClick={() => setActiveTab('certifs')}
                    className={`pb-3 border-b-2 transition-all ${
                      activeTab === 'certifs'
                        ? 'border-primary text-primary font-bold'
                        : 'border-transparent text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Certificações ({asset.compliance.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('historico')}
                    className={`pb-3 border-b-2 transition-all ${
                      activeTab === 'historico'
                        ? 'border-primary text-primary font-bold'
                        : 'border-transparent text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    Histórico
                  </button>
                </div>
              </div>

              {/* Dynamic Tab Panel */}
              {activeTab === 'geral' && (
                <div className="space-y-6">
                  {/* Technical Specs Grid */}
                  <div>
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-sans">
                      <span className="material-symbols-outlined text-[18px]">settings_input_component</span>
                      Especificações Técnicas
                    </h5>
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="bg-[#f8f9fa] p-3.5 rounded-lg border border-border-light hover:border-slate-300 transition-all">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1 font-sans">Material</p>
                        <p className="text-sm font-semibold text-slate-800 font-sans">{asset.specs.material}</p>
                      </div>
                      <div className="bg-[#f8f9fa] p-3.5 rounded-lg border border-border-light hover:border-slate-300 transition-all">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1 font-sans">Pressão Máxima</p>
                        <p className="text-sm font-semibold text-slate-800 font-sans">{asset.specs.maxPressure}</p>
                      </div>
                      <div className="bg-[#f8f9fa] p-3.5 rounded-lg border border-border-light hover:border-slate-300 transition-all">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1 font-sans">Temperatura de Operação</p>
                        <p className="text-sm font-semibold text-slate-800 font-sans">{asset.specs.temperature}</p>
                      </div>
                      <div className="bg-[#f8f9fa] p-3.5 rounded-lg border border-border-light hover:border-slate-300 transition-all">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-1 font-sans">Eficiência energética</p>
                        <p className="text-sm font-semibold text-slate-800 font-sans">{asset.specs.efficiency}</p>
                      </div>
                    </div>
                  </div>

                  {/* Compliance & Norms */}
                  <div>
                    <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-sans">
                      <span className="material-symbols-outlined text-[18px]">verified_user</span>
                      Compliance e Normas
                    </h5>
                    <div className="space-y-2">
                      {asset.compliance.map((comp, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-3 border border-border-light hover:border-primary/30 bg-white rounded-lg transition-all group cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-emerald-600 text-[18px]">
                              check_circle
                            </span>
                            <span className="text-xs font-semibold text-slate-700 font-sans">{comp}</span>
                          </div>
                          <span className="material-symbols-outlined text-[16px] text-slate-400 group-hover:text-primary transition-colors">
                            open_in_new
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3D Visualizer card mockup */}
                  <div className="relative rounded-xl overflow-hidden h-36 border border-slate-100 shadow-sm">
                    <img
                      alt="Visualização Mecânica"
                      className="w-full h-full object-cover brightness-[0.85] contrast-[1.05]"
                      src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=400&auto=format&fit=crop"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent flex items-end p-4">
                      <div>
                        <p className="text-white text-xs font-bold font-sans">Gêmeo Digital & Modelo CAD 3D</p>
                        <p className="text-white/75 text-[10px] font-sans mt-0.5">Análise completa de desgaste simulado por IA.</p>
                        <button className="mt-2.5 bg-white/20 backdrop-blur-md text-white border border-white/25 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 hover:bg-white/30 transition-all cursor-pointer">
                          <span className="material-symbols-outlined text-xs">visibility</span>
                          Ver Documentação 3D
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'certifs' && (
                <div className="space-y-4 font-sans">
                  <div className="bg-emerald-50/70 border border-emerald-100 rounded-lg p-4 text-xs text-emerald-800">
                    <p className="font-bold">✓ Homologação Ativa</p>
                    <p className="mt-1 opacity-90">Este ativo atende plenamente aos critérios ESG e conformidade fiscal exigida pela matriz corporativa para aquisições imediatas.</p>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 border border-slate-100 rounded-lg">
                      <p className="text-xs font-bold text-slate-800">ISO 9001:2015 – Sistema de Gestão de Qualidade</p>
                      <p className="text-[11px] text-slate-500 mt-1">Validador: TÜV SÜD. Validade: até Dez 2027.</p>
                    </div>
                    <div className="p-3 border border-slate-100 rounded-lg">
                      <p className="text-xs font-bold text-slate-800">ANSI/API Standard 617 – Compressores Centrífugos</p>
                      <p className="text-[11px] text-slate-500 mt-1">Validador: American Petroleum Institute. Status: Aprovado.</p>
                    </div>
                    <div className="p-3 border border-slate-100 rounded-lg">
                      <p className="text-xs font-bold text-slate-800">ISO 14001:2015 – Sistema de Gestão Ambiental</p>
                      <p className="text-[11px] text-slate-500 mt-1">Valizador: Bureau Veritas. Status: Em análise de equivalência.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'historico' && (
                <div className="space-y-4 font-sans">
                  <p className="text-xs text-slate-500">Histórico de alterações e auditoria para este ativo no cadastro unificado:</p>
                  <div className="border-l-2 border-slate-150 pl-4 space-y-4 ml-2">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white" />
                      <p className="text-xs font-bold text-slate-800">Mencionada na busca semântica</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Hoje, {new Date().toLocaleTimeString()} • Por admin_nautilus</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white" />
                      <p className="text-xs font-bold text-slate-800">Padronização Aprovada pelo Curador</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">2 semanas atrás • Lote #L-883921</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white" />
                      <p className="text-xs font-bold text-slate-800">Ingestão Automática via SAP ERP</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">20 Nov 2023 • Endpoint ID: DB_PRD_MRO_042</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Actions Footer */}
            <div className="p-8 border-t border-border-light bg-[#f8f9fa] flex gap-4 shrink-0">
              <button
                onClick={() => onCompare(asset)}
                className="flex-1 py-3 border border-primary text-primary hover:bg-primary/5 font-bold rounded-lg transition-all active:scale-95 text-xs font-sans cursor-pointer"
              >
                Comparar
              </button>
              <button
                onClick={() => onAddToRequest(asset)}
                className="flex-[2] py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 text-xs font-sans cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                Adicionar à Requisição
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
