import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { Asset, CatalogFile, EtlLog, GovernanceItem, AuditTrail } from './types';
import {
  INITIAL_ASSETS,
  INITIAL_CATALOGS,
  INITIAL_ETL_LOGS,
  INITIAL_GOVERNANCE,
  INITIAL_AUDIT_TRAIL,
} from './data';

// Import our interactive page components
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RecuperarSenhaPage from './pages/RecuperarSenhaPage';
import BuscaPage from './pages/BuscaPage';
import CatalogosPage from './pages/CatalogosPage';
import MapeamentoPage from './pages/MapeamentoPage';
import EtlPage from './pages/EtlPage';
import NovaConexaoPage from './pages/NovaConexaoPage';
import GovernancaPage from './pages/GovernancaPage';
import CuradoriaPage from './pages/CuradoriaPage';

export default function App() {
  // Navigation State (Simulated SPA Router)
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [userRole, setUserRole] = useState<string>('Analista Pipeline');
  
  // Collapsible Sidebar & Mobile navigation states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  
  // App persistent states across mock pages
  const [catalogsList, setCatalogsList] = useState<CatalogFile[]>(INITIAL_CATALOGS);
  const [etlLogsList, setEtlLogsList] = useState<EtlLog[]>(INITIAL_ETL_LOGS);
  const [governanceItems, setGovernanceItems] = useState<GovernanceItem[]>(INITIAL_GOVERNANCE);
  const [auditTrails, setAuditTrails] = useState<AuditTrail[]>(INITIAL_AUDIT_TRAIL);
  
  // Selected detail state for drawer
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  // Success / Status Toasts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Core business handlers
  const handleAddCatalog = (newCatalog: CatalogFile) => {
    setCatalogsList([newCatalog, ...catalogsList]);
  };

  const handleAddEtlConnection = (newConnection: EtlLog) => {
    setEtlLogsList([newConnection, ...etlLogsList]);
  };

  const handleForceSync = (logId: string) => {
    setEtlLogsList((prev) =>
      prev.map((log) => {
        if (log.id === logId) {
          return {
            ...log,
            startTime: 'Agora, ' + new Date().toLocaleTimeString().substring(0, 5),
            duration: '12s (Rápida)',
            status: 'Sucesso' as const,
          };
        }
        return log;
      })
    );
    triggerToast('✓ Sincronização manual completada! Cache do Elasticsearch renovado.');
  };

  const handleApproveCurator = (itemId: string, newAuditLog: AuditTrail) => {
    // Remove from inboxes list
    setGovernanceItems(governanceItems.filter((i) => i.id !== itemId));
    // Add to standard search assets listing
    const approvedItem = governanceItems.find((i) => i.id === itemId);
    if (approvedItem) {
      const formattedAsset: Asset = {
        id: approvedItem.id + Math.random().toString(),
        sapId: approvedItem.rawJson.ID_GLOBAL.toString(),
        name: approvedItem.suggestedItem.name,
        manufacturer: approvedItem.suggestedItem.manufacturer,
        similarity: approvedItem.confidence,
        criticality: approvedItem.rawJson.FLAG_CRIT === 1 ? 'Crítica' : 'Alta',
        specs: {
          material: 'Aço liga padronizado',
          maxPressure: '120 bar',
          temperature: '-20°C a +450°C',
          efficiency: '91% Nominal',
        },
        compliance: ['Certificação Inmetro', 'Standard API 682'],
      };
      
      // Seed target results searchable list
      INITIAL_ASSETS.unshift(formattedAsset);
    }
    // Append to Audit Trail history scroll
    setAuditTrails([newAuditLog, ...auditTrails]);
  };

  const handleRejectCurator = (itemId: string) => {
    setGovernanceItems(governanceItems.filter((i) => i.id !== itemId));
  };

  const handleCompareAsset = (asset: Asset) => {
    triggerToast(`⚖ Peça ${asset.name} enviada ao módulo de comparação visual.`);
  };

  const handleAddToRequest = (asset: Asset) => {
    triggerToast(`🛒 Solicitado provisionamento imediato de item (${asset.sapId}) via cotação B2B.`);
  };

  const handleLogout = () => {
    setCurrentPath('/');
    triggerToast('Doutorado de Segurança: Sessão encerrada no portal.');
  };

  // Router Engine logic
  const isPublicRoute = currentPath === '/' || currentPath === '/login' || currentPath === '/recuperar-senha';

  const renderActiveScreen = () => {
    // Curadoria Route Regex Matcher
    if (currentPath.startsWith('/dashboard/governanca/curadoria/')) {
      const parts = currentPath.split('/');
      const itemId = parts[parts.length - 1];
      return (
        <CuradoriaPage
          itemId={itemId}
          governanceList={governanceItems}
          auditTrailList={auditTrails}
          onApprove={handleApproveCurator}
          onReject={handleRejectCurator}
          onNavigate={setCurrentPath}
          onSuccessToast={triggerToast}
        />
      );
    }

    switch (currentPath) {
      // Public Views
      case '/':
        return <LandingPage onNavigate={setCurrentPath} />;
      case '/login':
        return (
          <LoginPage
            onNavigate={setCurrentPath}
            onLoginSuccess={(role) => setUserRole(role)}
          />
        );
      case '/recuperar-senha':
        return <RecuperarSenhaPage onNavigate={setCurrentPath} />;

      // Private Dashboard Views
      case '/dashboard/busca':
        return (
          <BuscaPage
            onCompare={handleCompareAsset}
            onAddToRequest={handleAddToRequest}
            selectedAsset={selectedAsset}
            setSelectedAsset={setSelectedAsset}
          />
        );
      case '/dashboard/catalogos':
        return (
          <CatalogosPage
            onNavigate={setCurrentPath}
            onAddCatalog={handleAddCatalog}
            catalogsList={catalogsList}
          />
        );
      case '/dashboard/catalogos/mapeamento':
        return (
          <MapeamentoPage
            onNavigate={setCurrentPath}
            onSuccessToast={triggerToast}
          />
        );
      case '/dashboard/etl':
        return (
          <EtlPage
            onNavigate={setCurrentPath}
            logsList={etlLogsList}
            onForceSync={handleForceSync}
          />
        );
      case '/dashboard/etl/nova-conexao':
        return (
          <NovaConexaoPage
            onNavigate={setCurrentPath}
            onAddConnection={handleAddEtlConnection}
            onSuccessToast={triggerToast}
          />
        );
      case '/dashboard/governanca':
        return (
          <GovernancaPage
            onNavigate={setCurrentPath}
            governanceList={governanceItems}
          />
        );

      // Support & Extras Fallback
      case '/help':
        return (
          <div className="bg-white border border-border-light rounded-2xl p-8 space-y-4 font-sans text-slate-800">
            <h3 className="text-lg font-bold text-primary">Como funciona o motor do Nautilus?</h3>
            <p className="text-xs leading-relaxed text-slate-600">
              O Nautilus Semantic Search utiliza interpretadores neurais baseados em Transformer para mapear termos coloquiais ou abreviados (ex: "vlv rglr") ao dicionário unificado e taxonomia dos cadastros de engenharia de MRO (ex: "Válvula Reguladora de Pressão").
            </p>
            <p className="text-xs leading-relaxed text-slate-605">
              Se você é engenheiro ou fornecedor e deseja integrar sua base em lote, use o painel <strong>Logs de ETL</strong> para cadastrar credenciais de banco de dados do seu ERP.
            </p>
            <button
              onClick={() => setCurrentPath('/dashboard/busca')}
              className="bg-primary hover:bg-primary-container text-white px-5 py-2 rounded-xl text-xs font-bold transition-all"
            >
              Voltar para Pesquisa
            </button>
          </div>
        );

      default:
        return (
          <div className="text-center py-20 font-sans space-y-4">
            <h3 className="text-lg font-bold text-slate-800">Caminho não suportado nesta demonstração.</h3>
            <button
              onClick={() => setCurrentPath('/dashboard/busca')}
              className="bg-primary text-white text-xs px-4 py-2 rounded-lg font-bold"
            >
              Ir para Busca de Ativos
            </button>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#191b22] relative selection:bg-slate-200">
      {isPublicRoute ? (
        /* Entire View for Authentication & Splash */
        <div className="min-h-screen">{renderActiveScreen()}</div>
      ) : (
        /* Authenticated View wrapping Sidebar, Topbar, Content and Dynamic Next.js Sandbox inspect tab */
        <div className="min-h-screen flex relative">
          {/* Overlay escurecido para Mobile Drawer */}
          {isMobileMenuOpen && (
            <div
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-35 lg:hidden transition-opacity duration-300 pointer-events-auto"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}

          {/* Menu Lateral Retrátil */}
          <Sidebar
            currentPath={currentPath}
            onNavigate={(p) => {
              setCurrentPath(p);
              setSelectedAsset(null); // Clear drawer if navigating away
            }}
            userRole={userRole}
            onLogout={handleLogout}
            isCollapsed={isSidebarCollapsed}
            isMobileOpen={isMobileMenuOpen}
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          />

          {/* Right Main Body Container com preenchimento dinâmico e transições suaves */}
          <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
            isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
          }`}>
            {/* Cabeçalho superior com breadcrumbs do Nautilus */}
            <Topbar
              currentPath={currentPath}
              onNavigate={(p) => {
                setCurrentPath(p);
                setSelectedAsset(null);
              }}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />

            {/* Container das Páginas e Mapeamentos */}
            <main className="mt-16 p-4 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full flex-grow space-y-8">
              {renderActiveScreen()}
            </main>
          </div>
        </div>
      )}

      {/* Success / Info Persistent Flashing Toasts */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#00327d] text-white border border-[#2559bd] px-6 py-4 rounded-xl shadow-2xl z-55 flex items-center gap-3 animate-fade-in-up max-w-md font-sans">
          <span className="material-symbols-outlined text-xl text-accent-sky select-none fill-1">bolt</span>
          <div className="text-xs">
            <span className="font-semibold">{toastMessage}</span>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-white/60 hover:text-white ml-2 cursor-pointer p-0.5"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}
    </div>
  );
}
