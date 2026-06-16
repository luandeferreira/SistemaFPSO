import React from 'react';

interface TopbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onToggleMobileMenu?: () => void;
}

export default function Topbar({
  currentPath,
  onNavigate,
  isCollapsed = false,
  onToggleCollapse,
  onToggleMobileMenu,
}: TopbarProps) {
  // Generate beautiful dynamic breadcrumbs based on active path
  const getBreadcrumbs = () => {
    const list = [{ label: 'Home', path: '/dashboard/busca' }];

    if (currentPath.startsWith('/dashboard/busca')) {
      list.push({ label: 'Busca Semântica', path: '/dashboard/busca' });
    } else if (currentPath.startsWith('/dashboard/catalogos/mapeamento')) {
      list.push({ label: 'Meus Catálogos', path: '/dashboard/catalogos' });
      list.push({ label: 'Mapeamento de Colunas', path: '/dashboard/catalogos/mapeamento' });
    } else if (currentPath.startsWith('/dashboard/catalogos')) {
      list.push({ label: 'Meus Catálogos', path: '/dashboard/catalogos' });
    } else if (currentPath.startsWith('/dashboard/etl/nova-conexao')) {
      list.push({ label: 'Pipeline ETL', path: '/dashboard/etl' });
      list.push({ label: 'Nova Conexão de Dados', path: '/dashboard/etl/nova-conexao' });
    } else if (currentPath.startsWith('/dashboard/etl')) {
      list.push({ label: 'Pipeline ETL', path: '/dashboard/etl' });
    } else if (currentPath.includes('/curadoria')) {
      list.push({ label: 'Governança', path: '/dashboard/governanca' });
      list.push({ label: 'Curadoria do Lote', path: currentPath });
    } else if (currentPath.startsWith('/dashboard/governanca')) {
      list.push({ label: 'Governança', path: '/dashboard/governanca' });
    } else {
      list.push({ label: 'Nautilus', path: '/dashboard/busca' });
    }

    return list;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className={`flex justify-between items-center px-4 lg:px-8 h-16 bg-white border-b border-border-light fixed top-0 right-0 z-20 transition-all duration-300 left-0 ${
      isCollapsed ? 'lg:left-20' : 'lg:left-64'
    }`}>
      {/* Dynamic Breadcrumbs & Collapsible Sidebar buttons */}
      <div className="flex items-center gap-3">
        {/* Toggle Sidebar Button (Desktop) */}
        <button
          onClick={onToggleCollapse} 
          className="hidden lg:flex items-center justify-center w-9 h-9 text-slate-500 hover:text-primary hover:bg-slate-100 rounded-lg transition-all"
          title={isCollapsed ? 'Expandir Menu' : 'Recolher Menu'}
        >
          <span className="material-symbols-outlined text-[22px] select-none">
            {isCollapsed ? 'menu_open' : 'menu'}
          </span>
        </button>

        {/* Mobile menu trigger (Mobile) */}
        <button
          onClick={onToggleMobileMenu}
          className="flex lg:hidden items-center justify-center w-9 h-9 text-slate-500 hover:text-primary hover:bg-slate-100 rounded-lg transition-all"
          title="Menu Lateral"
        >
          <span className="material-symbols-outlined text-[22px] select-none">
            menu
          </span>
        </button>

        <nav className="flex items-center gap-1.5 text-xs text-on-surface-variant font-sans font-medium">
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.path + idx}>
                {idx > 0 && (
                  <span className="material-symbols-outlined text-[14px] text-slate-400 select-none">
                    chevron_right
                  </span>
                )}
                {isLast ? (
                  <span className="text-primary font-bold">{crumb.label}</span>
                ) : (
                  <button
                    onClick={() => onNavigate(crumb.path)}
                    className="text-slate-500 hover:text-primary transition-all cursor-pointer"
                  >
                    {crumb.label}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-6">
        {/* Global links */}
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 font-sans border-r border-slate-200 pr-5">
          <button onClick={() => onNavigate('/dashboard/busca')} className="hover:text-primary transition-all">Ativos</button>
          <button onClick={() => onNavigate('/help')} className="hover:text-primary transition-all">Suporte</button>
        </div>

        {/* Icons, status, avatar */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button 
            title="Notificações"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-600 relative transition-all"
          >
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full ring-2 ring-white" />
          </button>

          {/* Quick Config */}
          <button 
            title="Configurações globais"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 text-slate-600 transition-all"
          >
            <span className="material-symbols-outlined text-xl">settings</span>
          </button>

          {/* Profile Img placeholder */}
          <div className="w-8 h-8 rounded-full overflow-hidden border border-border-light bg-slate-200 select-none">
            <img
              alt="Avatar Usuário"
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
