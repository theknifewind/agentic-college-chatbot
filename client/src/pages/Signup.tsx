import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { Lock, Mail, User as UserIcon, Phone } from 'lucide-react';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const { data } = await api.post('/auth/register', { name, email, password, phone });
      login(data.token, data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create account');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -mr-80 -mt-80"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -ml-80 -mb-80"></div>
      
      <div className="w-full max-w-md bg-surface-lowest/40 p-10 rounded-[2.5rem] shadow-2xl relative z-10 border border-white/5 backdrop-blur-2xl mt-8 mb-8">
        <div className="mb-10 text-center">
          <div className="inline-flex p-4 bg-primary/10 rounded-3xl border border-primary/20 mb-6">
            <UserIcon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl mb-3 text-white font-manrope font-bold tracking-tight">AuraTech</h1>
          <p className="text-on-surface-variant font-lexend text-base">Start your academic journey</p>
        </div>

        {error && <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-2xl mb-8 text-sm font-lexend text-center">{error}</div>}

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant ml-1">Full Name</label>
            <div className="relative group">
              <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors w-5 h-5" />
              <input 
                type="text" 
                required
                className="w-full bg-surface-low/50 border border-white/5 rounded-2xl py-3.5 pl-14 pr-5 focus:bg-surface-low/80 focus:outline-none focus:ring-2 ring-primary/40 focus:border-primary/50 transition-all text-white font-lexend"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant ml-1">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors w-5 h-5" />
              <input 
                type="email" 
                required
                className="w-full bg-surface-low/50 border border-white/5 rounded-2xl py-3.5 pl-14 pr-5 focus:bg-surface-low/80 focus:outline-none focus:ring-2 ring-primary/40 focus:border-primary/50 transition-all text-white font-lexend"
                placeholder="student@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant ml-1">Phone Number (Optional)</label>
            <div className="relative group">
              <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors w-5 h-5" />
              <input 
                type="tel" 
                className="w-full bg-surface-low/50 border border-white/5 rounded-2xl py-3.5 pl-14 pr-5 focus:bg-surface-low/80 focus:outline-none focus:ring-2 ring-primary/40 focus:border-primary/50 transition-all text-white font-lexend"
                placeholder="(555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant ml-1">Password</label>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors w-5 h-5" />
              <input 
                type="password" 
                required
                className="w-full bg-surface-low/50 border border-white/5 rounded-2xl py-3.5 pl-14 pr-5 focus:bg-surface-low/80 focus:outline-none focus:ring-2 ring-primary/40 focus:border-primary/50 transition-all text-white font-lexend"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4.5 rounded-2xl font-bold uppercase tracking-wider text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex justify-center items-center shadow-xl shadow-primary/20 disabled:opacity-50 mt-6"
          >
            {isLoading ? (
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating...</span>
              </div>
            ) : 'Create Account'}
          </button>
        </form>

        <p className="mt-10 text-center text-sm font-lexend text-on-surface-variant">
          Already have an account? <Link to="/login" className="text-primary font-bold hover:text-white transition-colors underline-offset-4 hover:underline ml-1">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
