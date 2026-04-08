import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Lock, Mail } from 'lucide-react';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { data } = await api.post('/auth/login', { email, password });
      login(data.token, data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#942500] opacity-5 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md bg-surface-lowest p-10 rounded-[1.5rem] shadow-[0px_12px_32px_rgba(25,28,30,0.06)] relative z-10 border border-[#c2c6d4]/15">
        <div className="mb-10 text-center">
          <h1 className="text-display-lg text-4xl mb-2 text-primary font-manrope font-bold">EduReach</h1>
          <p className="text-on-surface-variant font-lexend text-sm">Sign in to your Academic Curator</p>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="email" 
                required
                className="w-full bg-[#f2f4f6] rounded-xl py-3 pl-12 pr-4 focus:bg-white focus:outline-none focus:ring-2 ring-primary/40 transition-all text-[#191c1e]"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="password" 
                required
                className="w-full bg-[#f2f4f6] rounded-xl py-3 pl-12 pr-4 focus:bg-white focus:outline-none focus:ring-2 ring-primary/40 transition-all text-[#191c1e]"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex justify-center items-center shadow-lg shadow-primary/20"
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-lexend text-gray-500">
          Don't have an account? <Link to="/signup" className="text-primary font-semibold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
