import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldAlert, User, Lock, Eye, EyeOff, AlertTriangle, KeyRound } from 'lucide-react';
import { useElection } from '../context/ElectionContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { loginOfficer } = useElection();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('Administrative username is required.');
      return;
    }
    if (!password.trim()) {
      setError('Secure password keys are required.');
      return;
    }

    try {
      setLoading(true);
      // Log in with role Admin forced by passing 'admin' as standard
      const res = await loginOfficer(username, password);
      if (res.success) {
        navigate('/dashboard');
      } else {
        setError('Unauthorized Administrator signature. Verify credentials.');
      }
    } catch (err) {
      setError('Failed to establish contact with secure auth vaults.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
      >
        {/* Clean Minimalism Header */}
        <div className="p-8 pb-3 text-center">
          <div className="inline-flex justify-center items-center w-12 h-12 bg-blue-600 text-white rounded-xl mb-4 shadow-lg shadow-blue-250">
            <KeyRound className="w-5 h-5" />
          </div>
          <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-xl uppercase">
            SafeBallot Admin
          </h2>
          <p className="text-slate-400 text-[10px] font-bold tracking-widest mt-1 uppercase">
            Centralized Election Commission Core
          </p>
        </div>

        <div className="px-8 pb-8 pt-4">
          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl p-4 flex items-start mb-6">
              <ShieldAlert className="w-5 h-5 mr-3 text-rose-500 flex-shrink-0" />
              <div>
                <strong className="block font-bold">Access Denied</strong>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Admin Username
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="admin-username-input"
                  type="text"
                  placeholder="e.g. admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-500 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all text-xs outline-none font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="admin-password-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 focus:border-blue-500 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all text-xs outline-none font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Hint Box */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 flex items-start space-x-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-relaxed">
                💡 <strong>Credentials:</strong> Type <code>admin</code> as username and password to gain full central Commission rights.
              </p>
            </div>

            <button
              id="admin-login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 text-xs font-bold text-white uppercase tracking-wider bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/10 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{loading ? 'Decrypting Secure Route...' : 'Sign In To Panel Office'}</span>
            </button>
          </form>

          {/* Router Return Link */}
          <div className="mt-6 pt-5 border-t border-slate-200 flex justify-center text-center">
            <button
              id="return-to-officer-portal-btn"
              onClick={() => navigate('/')}
              className="text-xs text-blue-600 font-bold hover:underline hover:text-blue-700 cursor-pointer"
            >
              ← Back to Officer Login Terminal
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
