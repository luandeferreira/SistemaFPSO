import React from 'react';
import NautilusLogo from '../components/NautilusLogo';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-between text-white selection:bg-slate-700 font-sans relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none -mr-40 -mt-40 z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none -ml-40 -mb-40 z-0" />

      {/* Landing Header */}
      <header className="max-w-7xl mx-auto w-full px-8 py-6 flex justify-between items-center relative z-10">
        <h1 className="font-display text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
          <NautilusLogo size={36} variant="white" className="shrink-0" />
          Nautilus Semantic Search
        </h1>
        <button
          onClick={() => onNavigate('/login')}
          className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-2.5 rounded-full transition-all border border-white/15 active:scale-95 cursor-pointer"
        >
          Entrar no Sistema
        </button>
      </header>

      {/* Main Presentation Body */}
      <main className="max-w-4xl mx-auto px-8 text-center py-20 relative z-10 flex-grow flex flex-col justify-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 bg-primary/30 text-accent-sky px-4 py-1.5 rounded-full border border-primary/40 text-xs font-semibold uppercase tracking-wider mx-auto">
            <span className="material-symbols-outlined text-sm animate-pulse">star</span>
            <span>Inteligência Artificial Corporativa</span>
          </div>

          <h2 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Busca de Ativo por Significado, <span className="text-secondary-container">Não Palavras-Chave</span>
          </h2>
          
          <p className="text-slate-350 text-base md:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            Nautilus Semantic Search é o motor de ingestão inteligente para o setor de MRO. Unificamos catálogos heterogêneos usando modelos LLM integrados a SAP, reduzindo o tempo de cotação e auditorias corporativas.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              onClick={() => onNavigate('/login')}
              className="w-full sm:w-auto bg-primary hover:bg-primary-container text-white font-bold text-sm px-8 py-4 rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Acessar Plataforma B2B</span>
              <span className="material-symbols-outlined">trending_flat</span>
            </button>
            <button
              onClick={() => onNavigate('/login')}
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm px-8 py-4 rounded-xl border border-slate-700 active:scale-95 transition-all cursor-pointer"
            >
              Falar com Fornecedor sênior
            </button>
          </div>

          {/* Value props mockup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 text-left">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
              <span className="material-symbols-outlined text-accent-sky text-2xl mb-3">neurology</span>
              <p className="text-sm font-bold text-white mb-2">Busca Semântica IA</p>
              <p className="text-xs text-slate-400">Modelos treinados para interpretar peças complexas, desenhos industriais e abreviações do ERP.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
              <span className="material-symbols-outlined text-accent-sky text-2xl mb-3">hub</span>
              <p className="text-sm font-bold text-white mb-2">Pipeline Ingestão ETL</p>
              <p className="text-xs text-slate-400">Automatize o upload de catálogos volumosos com correlação automática de tabelas.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
              <span className="material-symbols-outlined text-accent-sky text-2xl mb-3">gavel</span>
              <p className="text-sm font-bold text-white mb-2">Governança Segura</p>
              <p className="text-xs text-slate-400">Curadoria split-screen para aprovação manual com trilhas de auditoria (Audit Trails) completas.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Landing Footer */}
      <footer className="border-t border-[#2e3037] py-6 text-center relative z-10 bg-slate-950/40">
        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Nautilus Semantic Search. Operação de alta segurança com IA e Elasticsearch. v8.2 Active.
        </p>
      </footer>
    </div>
  );
}
