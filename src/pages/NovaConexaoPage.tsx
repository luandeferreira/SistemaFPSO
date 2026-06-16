import React, { useState } from 'react';

interface NovaConexaoPageProps {
  onNavigate: (path: string) => void;
  onAddConnection: (newLog: any) => void;
  onSuccessToast: (msg: string) => void;
}

export default function NovaConexaoPage({ onNavigate, onAddConnection, onSuccessToast }: NovaConexaoPageProps) {
  const [source, setSource] = useState<'erp' | 'csv' | 'sap'>('erp');
  const [endpoint, setEndpoint] = useState('https://api.empresa.com.br/v1');
  const [username, setUsername] = useState('service_nautilus_etl');
  const [token, setToken] = useState('••••••••••••••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [dailySync, setDailySync] = useState(true);
  const [testing, setTesting] = useState(false);

  const handleTestConnection = () => {
    setTesting(true);

    setTimeout(() => {
      setTesting(false);
      onSuccessToast('✓ Conexão bem-sucedida! O Nautilus Semantic conseguiu se comunicar perfeitamente com o ERP corporativo de destino.');
    }, 1500); // simulation delay
  };

  const handleSave = () => {
    // Add to ETL lists
    const logDetails = {
      id: 'log' + Math.random().toString(),
      source: source === 'sap' ? 'SAP RFC Conector' : source === 'csv' ? 'Excel Shared Drive' : 'Database ERP Integration',
      subSource: endpoint,
      startTime: 'Hoje, ' + new Date().toLocaleTimeString().substring(0, 5),
      duration: '45s',
      status: 'Sucesso' as const,
    };
    onAddConnection(logDetails);
    onSuccessToast('✓ Nova conexão de pipelines ETL salva com agendamento ativo!');
    setTimeout(() => {
      onNavigate('/dashboard/etl');
    }, 500);
  };

  return (
    <div className="space-y-8 font-sans max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h2 className="font-display text-2xl font-extrabold text-slate-900 leading-tight">
          Nova Conexão de Dados
        </h2>
        <p className="text-slate-600 text-sm mt-1 leading-relaxed">
          Configure uma nova fonte ou banco de dados legado para ingestão inteligente da IA Nautilus MRO.
        </p>
      </div>

      {/* Card 1: Selecione a Fonte */}
      <section className="bg-white rounded-2xl p-6 border border-border-light shadow-xs space-y-6">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">database</span>
          <span>Como estes dados serão extraídos? Selecione a Fonte</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Item 1 */}
          <div
            onClick={() => setSource('erp')}
            className={`p-6 bg-slate-50 border-2 rounded-xl text-center cursor-pointer transition-all ${
              source === 'erp'
                ? 'border-primary bg-accent-sky/20 scale-[1.01]'
                : 'border-slate-200 hover:border-slate-350'
            }`}
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-sm text-primary">
              <span className="material-symbols-outlined text-3xl font-light">corporate_fare</span>
            </div>
            <p className="text-xs font-bold text-slate-800">Generic ERP Database</p>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">Integração via ODBC/JDBC</p>
          </div>

          {/* Item 2 */}
          <div
            onClick={() => setSource('csv')}
            className={`p-6 bg-slate-50 border-2 rounded-xl text-center cursor-pointer transition-all ${
              source === 'csv'
                ? 'border-primary bg-accent-sky/20 scale-[1.01]'
                : 'border-slate-200 hover:border-slate-350'
            }`}
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-sm text-emerald-600">
              <span className="material-symbols-outlined text-3xl font-light">table_chart</span>
            </div>
            <p className="text-xs font-bold text-slate-800">Excel / CSV Spreadsheets</p>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">Upload ou Shared Drive</p>
          </div>

          {/* Item 3 */}
          <div
            onClick={() => setSource('sap')}
            className={`p-6 bg-slate-50 border-2 rounded-xl text-center cursor-pointer transition-all ${
              source === 'sap'
                ? 'border-primary bg-accent-sky/20 scale-[1.01]'
                : 'border-slate-200 hover:border-slate-350'
            }`}
          >
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100 shadow-sm text-[#00327d] overflow-hidden p-2">
              <span className="text-sm font-black text-[#00327d] tracking-normal font-mono uppercase">SAP RFC</span>
            </div>
            <p className="text-xs font-bold text-slate-800">SAP Business Suite</p>
            <p className="text-[10px] text-slate-400 mt-1 font-mono">Conector Direto SAP RFC</p>
          </div>
        </div>
      </section>

      {/* Card 2: Credenciais de API */}
      <section className="bg-white rounded-2xl p-6 border border-border-light shadow-xs space-y-5">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">key</span>
          <span>Credenciais de API Segura</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              URL da API / Endpoint de Acesso
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">
                link
              </span>
              <input
                type="text"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder="https://api.empresa.com.br/v1"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-250 rounded-xl text-xs font-semibold focus:border-primary outline-none focus:ring-1 focus:ring-accent-sky transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
              Nome de Usuário de Serviço
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">
                person
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="service_nautilus_etl"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-250 rounded-xl text-xs font-semibold focus:border-primary outline-none focus:ring-1 focus:ring-accent-sky transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono font-sans">
              API Token / Secret Private Key
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg select-none">
                lock
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="••••••••••••••••••••••••"
                className="w-full pl-10 pr-12 py-3 bg-slate-50 border border-slate-250 rounded-xl text-xs font-semibold focus:border-primary outline-none focus:ring-1 focus:ring-accent-sky transition-all text-slate-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650"
              >
                <span className="material-symbols-outlined text-lg">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">Assegure-se de que o token possua permissões de leitura (GET) para os endpoints desejados.</p>
          </div>
        </div>
      </section>

      {/* Card 3: Agendamento */}
      <section className="bg-white rounded-2xl p-5 border border-border-light shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-4 items-center">
          <div className="w-12 h-12 rounded-xl bg-accent-sky/30 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-2xl fill-1 text-primary">schedule</span>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 font-sans">Agendamento de Sincronizações</h4>
            <p className="text-slate-500 text-xs font-sans mt-0.5">Defina a periodicidade para coleta de dados automáticos legados.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-800 font-sans">Execução Diária Automática (Cron job)</span>
          <button
            onClick={() => setDailySync(!dailySync)}
            className={`w-11 h-6 rounded-full transition-all relative ${
              dailySync ? 'bg-primary' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow ${
                dailySync ? 'right-0.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Actions footer wrapper */}
      <div className="pt-4 border-t border-slate-100 flex justify-between items-center bg-transparent">
        <button
          onClick={() => onNavigate('/dashboard/etl')}
          className="flex items-center gap-1.5 px-4 py-2 hover:bg-slate-100 text-slate-600 font-bold text-xs rounded-lg transition-all"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          <span>Voltar ao painel</span>
        </button>

        <div className="flex gap-3">
          <button
            onClick={handleTestConnection}
            disabled={testing}
            className="px-6 py-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer"
          >
            {testing ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
                <span>Testando...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[16px]">bolt</span>
                <span>Testar Conexão</span>
              </>
            )}
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-3 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-xl active:scale-95 transition-all shadow-md hover:shadow-primary/10 cursor-pointer"
          >
            Confirmar e Ativar Pipeline
          </button>
        </div>
      </div>
    </div>
  );
}
