import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, Moon, Palette } from 'lucide-react';
import Layout from '../components/Layout';
import { useStore } from '../store/useStore';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { darkMode, toggleTheme, currentUser, logout } = useStore();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Layout>
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md">
        <div className="flex items-center gap-6 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -m-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-xl font-bold">Configurações</h1>
        </div>
      </div>

      <div className="divide-y divide-x-light-border dark:divide-x-dark-border">
        {/* Theme */}
        <div className="px-4 py-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette size={20} className="text-x-blue" />
            <h2 className="font-bold text-lg">Aparência</h2>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { if (darkMode) toggleTheme(); }}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                !darkMode
                  ? 'border-x-blue bg-x-blue/10'
                  : 'border-x-light-border dark:border-x-dark-border hover:border-x-blue/50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center">
                  <Sun size={24} className="text-yellow-500" />
                </div>
                <span className={`font-bold text-sm ${!darkMode ? 'text-x-blue' : ''}`}>Claro</span>
              </div>
            </button>

            <button
              onClick={() => { if (!darkMode) toggleTheme(); }}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                darkMode
                  ? 'border-x-blue bg-x-blue/10'
                  : 'border-x-light-border dark:border-x-dark-border hover:border-x-blue/50'
              }`}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-x-dark-surface border border-x-dark-border flex items-center justify-center">
                  <Moon size={24} className="text-blue-400" />
                </div>
                <span className={`font-bold text-sm ${darkMode ? 'text-x-blue' : ''}`}>Escuro</span>
              </div>
            </button>
          </div>
        </div>

        {/* Account Info */}
        {currentUser && (
          <div className="px-4 py-6">
            <h2 className="font-bold text-lg mb-4">Informações da conta</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-x-light-secondary dark:text-x-dark-secondary">Nome de usuário</span>
                <span className="font-bold">@{currentUser.username}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-x-light-secondary dark:text-x-dark-secondary">Email</span>
                <span className="font-bold">{currentUser.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-x-light-secondary dark:text-x-dark-secondary">ID</span>
                <span className="font-mono text-xs">{currentUser.id}</span>
              </div>
            </div>
          </div>
        )}

        {/* Danger Zone */}
        <div className="px-4 py-6">
          <button
            onClick={handleLogout}
            className="w-full text-center py-3 text-red-500 font-bold rounded-xl border border-red-500/30 hover:bg-red-500/10 transition-colors"
          >
            Sair da conta
          </button>
        </div>
      </div>

      <div className="h-20" />
    </Layout>
  );
}
