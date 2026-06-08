import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, CheckCircle, ShieldCheck, ArrowRight, RefreshCw, Landmark, Heart } from 'lucide-react';
import { useElection } from '../context/ElectionContext';

export default function ThankYou() {
  const navigate = useNavigate();
  const { latestTxId } = useElection();
  const txId = latestTxId || 'TX-8F9B2C3D-5021';

  const handleFinishSession = async () => {
    // Clear the active voter session so next voter can approach
    localStorage.removeItem('sb_active_voter_id');
    localStorage.removeItem('sb_latest_tx_id');
    window.dispatchEvent(new Event('storage'));
    
    // Redirect to home/login screen
    navigate('/');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/45 p-8 text-center space-y-7"
      >
        {/* Success Icon Badge */}
        <div className="inline-flex justify-center items-center relative">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center border-4 border-blue-100 shadow-inner">
            <CheckCircle className="w-10 h-10 stroke-[2.5]" />
          </div>
          <Sparkles className="w-5 h-5 text-cyan-500 absolute -top-1 -right-1 animate-bounce" />
        </div>

        {/* Core Message */}
        <div className="space-y-3">
          <span className="text-[10px] bg-blue-100 text-blue-800 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider border border-blue-205">
            Electoral Handshake Signed & Sealed
          </span>
          <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-3xl uppercase pt-2">
            Thank You for Voting
          </h1>
          <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
            Your biometric handshake has ended. Your critical electronic ballot vote is safely logged with total security and anonymity.
          </p>
        </div>

        {/* Monospace cryptographic proof of booking */}
        <div className="bg-slate-950 text-slate-100 p-5 rounded-2xl border border-slate-800 text-center relative overflow-hidden font-mono text-xs max-w-sm mx-auto shadow-inner">
          <div className="absolute right-0 top-0 text-[80px] leading-none opacity-5 font-bold font-sans select-none rotate-12">
            VOTE
          </div>
          
          <div className="space-y-2 relative z-10">
            <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider block">Cryptographic Ballot Seal ID</span>
            <p className="text-sm font-extrabold tracking-widest text-[#10B981]">{txId}</p>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[9px] text-slate-500">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-500" />
                <span>SHA-256 SIGNATURE</span>
              </span>
              <span>TIME: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>

        {/* Citizen notice */}
        <p className="text-[11px] text-slate-400 leading-relaxed max-w-md mx-auto">
          🔒 <strong>Security Warning:</strong> This transaction ID is used exclusively for electronic audit logs. It does not contain details about who you voted for, ensuring that your balloting choices remain 100% confidential.
        </p>

        {/* Finish / Restart actions */}
        <div className="pt-2 flex justify-center">
          <button
            id="finish-electoral-session-btn"
            onClick={handleFinishSession}
            className="w-full max-w-sm py-4 text-xs font-bold text-white uppercase tracking-wider bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-lg shadow-blue-500/10 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Finish Session & Reset Booth</span>
          </button>
        </div>

      </motion.div>
    </div>
  );
}
