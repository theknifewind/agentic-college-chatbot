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
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-secondary opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md bg-surface-lowest p-10 rounded-[1.5rem] shadow-[0px_12px_32px_rgba(25,28,30,0.06)] relative z-10 border border-[#c2c6d4]/15 mt-8 mb-8">
        <div className="mb-8 text-center">
          <h1 className="text-display-lg text-4xl mb-2 text-primary font-manrope font-bold">EduReach</h1>
          <p className="text-on-surface-variant font-lexend text-sm">Start your academic journey</p>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Full Name</label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                required
                className="w-full bg-[#f2f4f6] rounded-xl py-3 pl-12 pr-4 focus:bg-white focus:outline-none focus:ring-2 ring-primary/40 transition-all text-[#191c1e]"
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>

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
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Phone Number (Optional)</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="tel" 
                className="w-full bg-[#f2f4f6] rounded-xl py-3 pl-12 pr-4 focus:bg-white focus:outline-none focus:ring-2 ring-primary/40 transition-all text-[#191c1e]"
                placeholder="(555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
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
            className="w-full mt-4 bg-gradient-to-br from-primary to-primary-container text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity flex justify-center items-center shadow-lg shadow-primary/20"
          >
            {isLoading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-lexend text-gray-500">
          Already have an account? <Link to="/login" className="text-primary font-semibold hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
