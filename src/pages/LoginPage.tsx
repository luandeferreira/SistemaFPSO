import React, { useState } from 'react';
import NautilusLogo from '../components/NautilusLogo';

interface LoginPageProps {
  onNavigate: (path: string) => void;
  onLoginSuccess: (role: string) => void;
}

export default function LoginPage({ onNavigate, onLoginSuccess }: LoginPageProps) {
  const [email, setEmail] = useState('admin@nautilus.io');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, digite seu e-mail corporativo e senha.');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate Corporate API authenticate
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess('Admin Sênior');
      onNavigate('/dashboard/busca');
    }, 1000);
  };

  const handleSSO = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess('Admin Sênior (SSO)');
      onNavigate('/dashboard/busca');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans selection:bg-slate-200">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Brand visual back to landing */}
        <button
          onClick={() => onNavigate('/')}
          className="mx-auto flex items-center gap-2 text-primary font-bold text-lg hover:opacity-85 transition-opacity cursor-pointer"
        >
          <NautilusLogo size={36} variant="light" className="shrink-0" />
          <span>Nautilus</span>
        </button>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Acesso ao Sistema
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500">
          Nautilus Semantic Search & Ingestão MRO Enterprise
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl rounded-2xl border border-[#dee2e6] sm:px-10">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-700 text-xs font-semibold">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                E-mail Corporativo
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@nautilus.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-accent-sky focus:border-primary transition-all text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Senha Geral
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('/recuperar-senha')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  Esqueci minha senha
                </button>
              </div>
              <div className="mt-1">
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-accent-sky focus:border-primary transition-all text-sm"
                />
              </div>
            </div>

            {/* Remember device checkbox */}
            <div className="flex items-center">
              <input
                id="remember"
                type="checkbox"
                defaultChecked
                className="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 block text-xs font-semibold text-slate-600">
                Lembrar credenciais neste dispositivo corporativo
              </label>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-primary hover:bg-primary-container text-white font-bold rounded-xl shadow-lg hover:shadow-primary/20 transition-all transition-transform active:scale-95 disabled:opacity-50 flex justify-center items-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                    <span>Autenticando...</span>
                  </>
                ) : (
                  <span>Entrar no Sistema</span>
                )}
              </button>
            </div>
          </form>

          {/* Separation */}
          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-250" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="px-3 bg-white text-slate-500 font-bold tracking-wider text-[10px]">Ou utilize</span>
            </div>
          </div>

          {/* SSO button */}
          <div className="mt-6">
            <button
              onClick={handleSSO}
              disabled={loading}
              className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2 text-xs border border-slate-200/60 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">vpn_key</span>
              <span>Entrar com SSO Institucional Azure/Okta</span>
            </button>
          </div>
        </div>

        {/* Back to Home Link */}
        <p className="mt-6 text-center text-xs text-slate-600">
          Não é um usuário registrado?{' '}
          <button onClick={() => onNavigate('/')} className="font-bold text-primary hover:underline cursor-pointer">
            Fale com os Engenheiros de Sistemas
          </button>
        </p>
      </div>
    </div>
  );
}
