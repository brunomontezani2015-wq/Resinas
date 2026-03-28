import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Zap, CheckCircle2, AlertTriangle, Crown } from 'lucide-react';

export default function MembersArea() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string, remaining?: number } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedEmail = localStorage.getItem('userEmail');
    if (!storedEmail) {
      navigate('/login');
    } else {
      setEmail(storedEmail);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  const handleAction = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage({ type: 'success', text: data.message, remaining: data.remaining });
      } else {
        setMessage({ type: 'error', text: data.error || 'Erro ao realizar ação.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erro de conexão com o servidor.' });
    } finally {
      setLoading(false);
    }
  };

  if (!email) return null;

  return (
    <div className="min-h-screen bg-[#f8f9fa] font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-4 py-4 md:px-8 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Crown className="text-purple-600 w-6 h-6" />
          <span className="font-black text-xl text-gray-900 tracking-tight">Área de Membros</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-600 hidden sm:block">{email}</span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-full transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sair
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 md:p-12 text-center">
          
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>

          <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">
            Seu acesso vitalício está ativo!
          </h1>
          
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Bem-vindo(a)! Você tem acesso permanente a esta ferramenta. 
            Aproveite todas as funcionalidades sem limites.
          </p>

          <div className="bg-[#f8f9fa] rounded-2xl p-6 md:p-8 max-w-md mx-auto border border-gray-100 shadow-inner">
            <h3 className="font-bold text-gray-900 mb-2">Testar Funcionalidade</h3>
            <p className="text-sm text-gray-500 mb-6">
              Clique no botão abaixo para usar a ferramenta livremente.
            </p>

            {message && (
              <div className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm font-medium text-left ${
                message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                )}
                <div>
                  <p>{message.text}</p>
                </div>
              </div>
            )}

            <button
              onClick={handleAction}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-black py-4 px-6 rounded-xl shadow-lg shadow-purple-600/20 transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Zap className="w-5 h-5" />
              {loading ? 'Processando...' : 'Usar Ferramenta Agora'}
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}
