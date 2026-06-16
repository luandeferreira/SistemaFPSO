import React, { useState } from 'react';
import NautilusLogo from '../components/NautilusLogo';

interface RecuperarSenhaPageProps {
  onNavigate: (path: string) => void;
}

export default function RecuperarSenhaPage({ onNavigate }: RecuperarSenhaPageProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setSent(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <button
          onClick={() => onNavigate('/')}
          className="mx-auto flex items-center gap-2 text-primary font-bold text-lg hover:opacity-85 transition-opacity cursor-pointer"
        >
          <NautilusLogo size={36} variant="light" className="shrink-0" />
          <span>Nautilus</span>
        </button>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900 tracking-tight">
          Recuperação de Acesso
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500">
          Enviaremos um link de autenticação segura de uso único para seu endereço cadastrado.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl rounded-2xl border border-border-light sm:px-10">
          {sent ? (
            <div className="space-y-4">
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-850 text-xs font-semibold leading-relaxed">
                <p className="font-bold mb-1">✓ E-mail enviado com sucesso!</p>
                <p>Caso o endereço eletrônico <strong>{email}</strong> esteja devidamente registrado na base de segurança Nautilus, você receberá as instruções de login em instantes.</p>
              </div>

              <button
                onClick={() => onNavigate('/login')}
                className="w-full py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-xl active:scale-95 transition-all text-sm cursor-pointer"
              >
                Voltar à Tela de Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Seu e-mail corporativo cadastrado
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemplo@nautilus.com"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-accent-sky focus:border-primary transition-all text-sm font-semibold"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-xl active:scale-95 transition-all text-sm cursor-pointer"
                >
                  Confirmar e Enviar Código
                </button>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/login')}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  <span>Voltar ao Login</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
