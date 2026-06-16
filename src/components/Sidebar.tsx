import React from 'react';
import NautilusLogo from './NautilusLogo';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  userRole?: string;
  onLogout: () => void;
  isCollapsed?: boolean;
  isMobileOpen?: boolean;
  onToggleMobileMenu?: () => void;
}

export default function Sidebar({
  currentPath,
  onNavigate,
  userRole = 'Admin Pipeline',
  onLogout,
  isCollapsed = false,
  isMobileOpen = false,
  onToggleMobileMenu,
}: SidebarProps) {
  const menuItems = [
    { id: '/dashboard/busca', label: 'Pesquisa', icon: 'search' },
    { id: '/dashboard/catalogos', label: 'Catálogos', icon: 'menu_book' },
    { id: '/dashboard/etl', label: 'Logs de ETL', icon: 'analytics' },
    { id: '/dashboard/governanca', label: 'Governança', icon: 'gavel' },
  ];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-[#191b22] text-white flex flex-col z-40 lg:z-30 shadow-xl border-r border-[#2e3037] transition-all duration-300 ${
        isCollapsed ? 'lg:w-20' : 'lg:w-64'
      } ${
        isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 w-64 lg:w-auto'
      }`}
    >
      {/* Brand Header */}
      <div className={`py-8 border-b border-[#2e3037] transition-all duration-300 ${isCollapsed ? 'px-2 flex flex-col items-center justify-center' : 'px-6'}`}>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
          <NautilusLogo size={32} variant="dark" className="shrink-0" />
          <span className={`transition-opacity duration-300 ${isCollapsed ? 'lg:hidden' : 'block'}`}>
            Nautilus
          </span>
        </h1>
        <p className={`text-xs text-slate-400 font-sans tracking-wide mt-1 whitespace-nowrap transition-opacity duration-300 ${isCollapsed ? 'lg:hidden' : 'block'}`}>
          Busca Semântica IA
        </p>
      </div>

      {/* Main Navigation */}
      <nav className={`flex-1 py-6 space-y-1 transition-all duration-300 ${isCollapsed ? 'px-2' : 'px-3'}`}>
        <p className={`px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-monoUnified overflow-hidden whitespace-nowrap transition-opacity duration-300 ${isCollapsed ? 'lg:hidden' : 'block'}`}>
          Portal Corporativo
        </p>
        
        {menuItems.map((item) => {
          const isActive = currentPath === item.id || currentPath.startsWith(item.id);
          return (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                if (onToggleMobileMenu) onToggleMobileMenu();
              }}
              title={isCollapsed ? item.label : undefined}
              className={`w-full flex items-center rounded-xl transition-all font-sans text-sm font-medium ${
                isCollapsed ? 'lg:justify-center lg:px-0 lg:py-3.5' : 'justify-start px-4 py-3'
              } ${
                isCollapsed ? '' : 'gap-3'
              } ${
                isActive
                  ? 'bg-primary text-white shadow-lg'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`material-symbols-outlined text-xl shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                {item.icon}
              </span>
              <span className={`transition-opacity duration-300 whitespace-nowrap ${isCollapsed ? 'lg:hidden' : 'block'}`}>
                {item.label}
              </span>
              {isActive && !isCollapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-sky animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User Information & Help Support */}
      <div className={`p-4 border-t border-[#2e3037] transition-all duration-300 ${isCollapsed ? 'space-y-2' : 'space-y-4'}`}>
        <button 
          onClick={() => {
            onNavigate('/help');
            if (onToggleMobileMenu) onToggleMobileMenu();
          }}
          title={isCollapsed ? 'Central de Ajuda' : undefined}
          className={`w-full flex items-center text-xs text-slate-400 hover:text-white transition-all font-sans text-left ${
            isCollapsed ? 'justify-center px-0 py-2' : 'px-4 gap-3 py-2'
          }`}
        >
          <span className="material-symbols-outlined text-sm shrink-0">help</span>
          <span className={isCollapsed ? 'lg:hidden' : 'block'}>Central de Ajuda</span>
        </button>

        {/* User Card */}
        <div className={`flex items-center bg-white/5 rounded-xl border border-white/5 transition-all duration-300 ${
          isCollapsed ? 'lg:p-2 lg:justify-center' : 'p-3 gap-3'
        }`}>
          <div className="w-9 h-9 rounded-full bg-slate-700 overflow-hidden flex items-center justify-center text-xs font-bold text-slate-200 border border-slate-600 shrink-0">
            <span className="material-symbols-outlined text-base">person</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate font-sans">João Dantas</p>
              <p className="text-[10px] text-slate-400 truncate font-mono">{userRole}</p>
            </div>
          )}
          {!isCollapsed && (
            <button 
              onClick={onLogout}
              title="Sair do Sistema"
              className="p-1 hover:bg-white/10 rounded text-rose-400 hover:text-rose-300 transition-colors shrink-0"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
            </button>
          )}
        </div>

        {/* Small collapsed logout icon so user can logout on desktop collapsed view too */}
        {isCollapsed && (
          <button 
            onClick={onLogout}
            title="Sair do Sistema"
            className="hidden lg:flex w-full items-center justify-center p-2 rounded-xl text-rose-400 hover:text-rose-300 hover:bg-white/5 transition-all"
          >
            <span className="material-symbols-outlined text-lg">logout</span>
          </button>
        )}
      </div>
    </aside>
  );
}
