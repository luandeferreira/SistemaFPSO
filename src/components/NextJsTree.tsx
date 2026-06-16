import React, { useState } from 'react';

// Next.js App Router code templates for display and reference
const NEXTJS_CODE_SAMPLES: Record<string, string> = {
  'package.json': `{
  "name": "nautilus-semantic-search",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.546.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.3.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^19.0.0",
    "tailwindcss": "^4.0.0"
  }
}`,

  'src/app/layout.tsx': `import React from 'next';
import "@/styles/globals.css";
import { Inter, Manrope } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const manrope = Manrope({ subsets: ['latin'], variable: '--font-display' });

export const metadata = {
  title: 'Nautilus Semantic Search',
  description: 'Sistema Inteligente de Busca Semântica e Curadoria Corporativa B2B',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={\`\${inter.variable} \${manrope.variable} h-full\`}>
      <body className="bg-[#faf8ff] text-[#191b22] antialiased h-full">
        {children}
      </body>
    </html>
  );
}`,

  'src/app/dashboard/layout.tsx': `"use client";

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#faf8ff] relative">
      {/* Overlay escurecido para Mobile Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-35 lg:hidden transition-opacity duration-300 pointer-events-auto"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Menu Lateral Retrátil com estado */}
      <Sidebar 
        isCollapsed={isCollapsed} 
        isMobileOpen={isMobileOpen}
        onToggleMobileOpen={() => setIsMobileOpen(!isMobileOpen)}
      />
      
      {/* Bloco de Conteúdo com largura auto-ajustável */}
      <div className={\`flex-1 flex flex-col min-w-0 transition-all duration-300 \${
        isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      }\`}>
        {/* Cabeçalho superior com gatilhos de controle */}
        <Topbar 
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          onToggleMobileMenu={() => setIsMobileOpen(!isMobileOpen)}
        />
        
        {/* Container das Páginas */}
        <main className="mt-16 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
}`,

  'src/app/dashboard/busca/page.tsx': `"use client";

import React, { useState } from 'react';
import SlideOver from '@/components/SlideOver';

export default function BuscaPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<any | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    // Simula chamada BFF (Backend for Frontend)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setResults([
      {
        id: '1',
        sapId: 'TX-V700-SP01',
        name: 'Turbina Gás-Vortex 700',
        manufacturer: 'Vortex Industries',
        similarity: 98,
        criticality: 'Crítica',
        specs: {
          material: 'Liga de Titânio-Cromo',
          maxPressure: '450 bar',
          temperature: '-40°C a +1200°C',
          efficiency: '94.2% Nominal',
        },
        compliance: ['Certificação ISO 9001:2015', 'Standard ANSI/API 617'],
      }
    ]);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      {/* Barra de Pesquisa Semântica com IA */}
      <form onSubmit={handleSearch} className="max-w-4xl mx-auto bg-white rounded-xl p-6 border border-slate-200">
        <label className="block text-sm font-bold text-[#00327d] mb-2">Busca Semântica</label>
        <div className="flex gap-3">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite termos de busca semântica, ex: Turbina alemã Vortex 450bar" 
            className="flex-1 px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-sky-200 focus:border-[#00327d] transition-all"
          />
          <button type="submit" className="bg-[#00327d] text-white px-6 py-3 rounded-lg font-bold">Buscar</button>
        </div>
      </form>

      {/* Exibindo Estado de Carregamento */}
      {loading && (
        <div className="p-8 max-w-4xl mx-auto space-y-4">
          <div className="animate-pulse bg-sky-50 text-[#00327d] border border-sky-100 p-4 rounded-xl flex items-center gap-3">
            <span className="animate-spin text-xl">⏳</span>
            <span>A Inteligência Artificial está analisando sinônimos, termos técnicos e buscando equivalências...</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="h-32 bg-slate-100 rounded-xl animate-pulse"></div>
            <div className="h-32 bg-slate-100 rounded-xl animate-pulse"></div>
            <div className="h-32 bg-slate-100 rounded-xl animate-pulse"></div>
          </div>
        </div>
      )}

      {/* Grid de Ativos */}
      {!loading && results.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#00327d]">Resultados Encontrados</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {results.map(asset => (
              <div 
                key={asset.id} 
                onClick={() => setSelectedAsset(asset)}
                className="bg-white border-2 border-[#00327d] rounded-xl p-6 shadow-lg relative cursor-pointer hover:scale-101 transition-all"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-sky-50 text-[#00327d] px-2.5 py-0.5 rounded text-xs font-bold">Crítica</span>
                  <span className="text-emerald-600 font-bold text-xs">{asset.similarity}% Equivalente</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900">{asset.name}</h3>
                <p className="text-slate-500 text-xs mt-1">SAP: {asset.sapId}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Gaveta Detalhes (SlideOver) */}
      <SlideOver asset={selectedAsset} onClose={() => setSelectedAsset(null)} />
    </div>
  );
}`,

  'src/components/Sidebar.tsx': `import React from 'react';
import Link from 'next/link';

interface SidebarProps {
  isCollapsed?: boolean;
  isMobileOpen?: boolean;
  onToggleMobileOpen?: () => void;
}

export default function Sidebar({
  isCollapsed = false,
  isMobileOpen = false,
  onToggleMobileOpen,
}: SidebarProps) {
  return (
    <aside className={\`fixed left-0 top-0 h-screen bg-[#191b22] text-white flex flex-col z-40 lg:z-30 shadow-xl border-r border-[#2e3037] transition-all duration-300 \${
      isCollapsed ? 'lg:w-20' : 'lg:w-64'
    } \${
      isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 w-64 lg:w-auto'
    }\`}>
      <div className={\`py-8 border-b border-white/5 transition-all duration-300 \${
        isCollapsed ? 'px-2 flex flex-col items-center justify-center' : 'px-6'
      }\`}>
        <h1 className="text-xl font-bold tracking-tight">N</h1>
        <p className={\`text-xs text-slate-400 mt-1 transition-opacity duration-300 \${
          isCollapsed ? 'lg:hidden' : 'block'
        }\`}>Busca Semântica</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        <Link 
          href="/dashboard/busca" 
          onClick={onToggleMobileOpen}
          className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 text-white"
        >
          <span>Pesquisa</span>
        </Link>
        <Link 
          href="/dashboard/catalogos" 
          onClick={onToggleMobileOpen}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <span>Catálogos</span>
        </Link>
        <Link 
          href="/dashboard/etl" 
          onClick={onToggleMobileOpen}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <span>Logs de ETL</span>
        </Link>
        <Link 
          href="/dashboard/governanca" 
          onClick={onToggleMobileOpen}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
        >
          <span>Governança</span>
        </Link>
      </nav>
    </aside>
  );
}`
};

export default function NextJsTree() {
  const [selectedFile, setSelectedFile] = useState<string>('src/app/dashboard/busca/page.tsx');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(NEXTJS_CODE_SAMPLES[selectedFile] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const files = [
    { name: 'package.json', icon: 'description', path: 'package.json' },
    { name: 'src/app/layout.tsx', icon: 'code', path: 'src/app/layout.tsx' },
    { name: 'src/app/dashboard/layout.tsx', icon: 'grid_view', path: 'src/app/dashboard/layout.tsx' },
    { name: 'src/app/dashboard/busca/page.tsx', icon: 'search', path: 'src/app/dashboard/busca/page.tsx' },
    { name: 'src/components/Sidebar.tsx', icon: 'side_navigation', path: 'src/components/Sidebar.tsx' },
  ];

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col lg:flex-row h-[550px] font-sans">
      {/* Left Sidebar-Explorer */}
      <div className="w-full lg:w-64 bg-slate-950 p-4 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col">
        <div className="mb-4">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 font-mono">Estrutura Next.js 16 (App Router)</p>
          <p className="text-xs text-slate-400 mt-1">Clique para inspecionar os arquivos de produção prontos:</p>
        </div>
        <div className="flex-1 space-y-1.5 overflow-y-auto">
          {files.map((file) => {
            const isActive = selectedFile === file.path;
            return (
              <button
                key={file.path}
                onClick={() => setSelectedFile(file.path)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-primary/20 border border-primary/40 text-white font-bold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[16px] text-primary">
                  {file.icon === 'side_navigation' ? 'view_sidebar' : file.icon}
                </span>
                <span className="truncate">{file.name}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 pt-3 border-t border-slate-800">
          <p className="text-[10px] text-slate-500 font-mono">Padrão BFF / Server-Side</p>
        </div>
      </div>

      {/* Code Editor Preview */}
      <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
        {/* Editor Title Bar */}
        <div className="bg-slate-950 px-6 py-3 border-b border-slate-800 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-xs text-slate-400 font-mono ml-2 truncate">{selectedFile}</span>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 font-bold text-[11px] px-3 py-1.5 rounded transition-all select-none cursor-pointer"
          >
            <span className="material-symbols-outlined text-[14px]">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span>{copied ? 'Copiado!' : 'Copiar Código'}</span>
          </button>
        </div>

        {/* Code Block Content */}
        <div className="flex-1 overflow-auto p-6 font-mono text-xs text-emerald-400 leading-relaxed bg-[#0e1117] selection:bg-slate-800">
          <pre className="whitespace-pre-wrap">{NEXTJS_CODE_SAMPLES[selectedFile]}</pre>
        </div>
      </div>
    </div>
  );
}
