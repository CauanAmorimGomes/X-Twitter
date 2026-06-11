import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { login, register } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const success = login(email, password);
      if (success) {
        navigate('/home');
      } else {
        setError('Credenciais inválidas');
      }
    } else {
      if (!username || !displayName || !email || !password) {
        setError('Preencha todos os campos');
        return;
      }
      const success = register(username, displayName, email, password);
      if (success) {
        navigate('/home');
      } else {
        setError('Usuário ou email já existe');
      }
    }
  };

  const handleDemoLogin = () => {
    login('john@example.com', 'demo');
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left side - branding */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-x-blue/20 via-transparent to-x-purple/20" />
        <div className="text-center z-10">
          <span className="text-[180px] leading-none font-bold text-white">𝕏</span>
        </div>
      </div>

      {/* Right side - form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-[440px]">
          <span className="text-5xl font-bold text-white mb-12 block">𝕏</span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-8 leading-tight">
            {isLogin ? 'Entrar no X' : 'Criar sua conta'}
          </h1>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <>
                <div>
                  <input
                    type="text"
                    placeholder="Nome de usuário"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    className="w-full bg-transparent border border-x-dark-border rounded-md px-4 py-3 text-white placeholder:text-x-dark-secondary outline-none focus:border-x-blue transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Nome de exibição"
                    value={displayName}
                    onChange={e => setDisplayName(e.target.value)}
                    className="w-full bg-transparent border border-x-dark-border rounded-md px-4 py-3 text-white placeholder:text-x-dark-secondary outline-none focus:border-x-blue transition-colors"
                  />
                </div>
              </>
            )}

            <div>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-transparent border border-x-dark-border rounded-md px-4 py-3 text-white placeholder:text-x-dark-secondary outline-none focus:border-x-blue transition-colors"
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-transparent border border-x-dark-border rounded-md px-4 py-3 text-white placeholder:text-x-dark-secondary outline-none focus:border-x-blue transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-white text-black font-bold rounded-full py-3 text-base hover:bg-gray-200 transition-colors"
            >
              {isLogin ? 'Entrar' : 'Criar conta'}
            </button>
          </form>

          <div className="my-4 flex items-center gap-4">
            <div className="flex-1 h-px bg-x-dark-border" />
            <span className="text-x-dark-secondary text-sm">ou</span>
            <div className="flex-1 h-px bg-x-dark-border" />
          </div>

          <button
            onClick={handleDemoLogin}
            className="w-full bg-x-blue hover:bg-x-blue-hover text-white font-bold rounded-full py-3 text-base transition-colors"
          >
            🚀 Entrar com conta demo
          </button>

          <p className="text-x-dark-secondary text-sm mt-6">
            {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}{' '}
            <button
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
              className="text-x-blue hover:underline"
            >
              {isLogin ? 'Inscreva-se' : 'Faça login'}
            </button>
          </p>

          <p className="text-x-dark-secondary text-xs mt-8 leading-relaxed">
            Ao se inscrever, você concorda com os Termos de Serviço e a Política de Privacidade, incluindo o Uso de Cookies.
          </p>
        </div>
      </div>
    </div>
  );
}
