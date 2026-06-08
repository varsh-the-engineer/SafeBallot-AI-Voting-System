import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Eye, EyeOff, Lock, User, AlertCircle, Landmark } from 'lucide-react';
import { useElection } from '../context/ElectionContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginOfficer } = useElection();
  const [officerId, setOfficerId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!officerId.trim()) {
      setError('Officer ID is required.');
      return;
    }
    if (!password.trim()) {
      setError('Secure passcode is required.');
      return;
    }

    try {
      setLoading(true);
      const res = await loginOfficer(officerId, password);
      if (res.success) {
        navigate('/verification');
      } else {
        setError(res.message || 'Invalid Credentials');
      }
    } catch (err: any) {
      setError('Connecting to verification server failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
      >
        {/* Clean Minimalism Header */}
        <div className="p-8 pb-3 text-center">
          <div className="inline-flex justify-center items-center w-12 h-12 bg-blue-600 text-white rounded-xl mb-4 shadow-lg shadow-blue-250">
            <Shield className="w-6 h-6" />
          </div>
          <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-xl uppercase">
            SafeBallot
          </h2>
          <p className="text-slate-400 text-[10px] font-bold tracking-widest mt-1 uppercase">
            Election Commission Officer Terminal
          </p>
        </div>

        {/* Login Form */}
        <div className="px-8 pb-8 pt-4">
          {error && (
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl p-4 flex items-center mb-6"
            >
              <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 text-rose-500" />
              <span className="font-semibold">{error}</span>
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Election Officer ID
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="officer-id-input"
                  type="text"
                  placeholder="e.g. OFF-901"
                  value={officerId}
                  onChange={(e) => setOfficerId(e.target.value)}
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-600 rounded-xl transition-all text-xs outline-none font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  Secure Passcode
                </label>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="officer-password-input"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full pl-11 pr-11 py-3 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-600 rounded-xl transition-all text-xs outline-none font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Hint Notice */}
            <p className="text-[10px] text-slate-500 leading-normal bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
              💡 <strong>Demo Key:</strong> Credentials are simulated. Use any Officer ID (e.g. <code>OFF-901</code>) and any passcode to test the voting verification flow instantly.
            </p>

            <button
              id="officer-login-btn"
              type="submit"
              disabled={loading}
              className="w-full py-3 text-xs font-bold text-white uppercase tracking-wider bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/10 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>{loading ? 'Authenticating Terminal...' : 'Secure Authorization'}</span>
            </button>
          </form>

          {/* Router Admin Switch LINK */}
          <div className="mt-8 pt-6 border-t border-slate-200/60 flex justify-center text-center">
            <span className="text-xs text-slate-500">
              Need to manage election data?{' '}
              <button
                id="go-to-admin-login-link"
                onClick={() => navigate('/admin-login')}
                className="text-blue-600 font-bold hover:underline hover:text-blue-700 cursor-pointer"
              >
                Access commission panel
              </button>
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
