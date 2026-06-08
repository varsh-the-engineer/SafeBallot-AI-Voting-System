import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BadgeCheck, Check, ArrowRight, ShieldCheck, Milestone } from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import { Voter } from '../types';

export default function Success() {
  const navigate = useNavigate();
  const { activeVoter } = useElection();
  const [citizen, setCitizen] = useState<Voter | null>(null);

  useEffect(() => {
    if (!activeVoter) {
      navigate('/verification');
      return;
    }
    setCitizen(activeVoter);
  }, [activeVoter, navigate]);

  if (!citizen) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, type: 'spring' }}
        className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/40 p-8 text-center space-y-6"
      >
        {/* Animated Emerald circle badge */}
        <div className="inline-flex justify-center items-center relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-24 h-24 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center border-4 border-emerald-100"
          >
            <ShieldCheck className="w-12 h-12 stroke-[2.5]" />
          </motion.div>
          
          {/* Pulse backgrounds */}
          <span className="absolute inset-0 w-24 h-24 rounded-full bg-emerald-400/20 animate-ping" style={{ animationDuration: '3s' }} />
        </div>

        {/* Messaging */}
        <div className="space-y-2">
          <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-200">
            Biometric Handshake Success
          </span>
          <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl pt-2">
            Elector Verified Successfully
          </h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            The fingerprint core schema and ocular OpenCV benchmarks have matched the centralized National Voter File registry.
          </p>
        </div>

        {/* Voter dossier overview */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-left max-w-md mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Verified Name</span>
            <span className="text-sm font-semibold text-slate-800 block mt-0.5">{citizen.name}</span>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Voter Registrar ID</span>
            <span className="text-sm font-mono text-slate-800 block mt-0.5">{citizen.voterId}</span>
          </div>
          <div className="pt-2 border-t border-slate-100 sm:border-t-0 sm:pt-0">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Division Constituency</span>
            <span className="text-sm font-semibold text-slate-800 block mt-0.5">{citizen.constituency}</span>
          </div>
          <div className="pt-2 border-t border-slate-100 sm:border-t-0 sm:pt-0">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Authentication Hash</span>
            <span className="text-xs font-mono text-emerald-600 block mt-0.5">MATCH_SEC_8B923</span>
          </div>
        </div>

        {/* Security protocol notice */}
        <div className="text-center">
          <p className="text-[11px] text-slate-400">
            ⚠️ <strong>Officer Action Check:</strong> Please turn the voting display terminal to the citizen, step back to guarantee ballot secrecy, and click below to unlock.
          </p>
        </div>

        {/* Button to Voting Area */}
        <div className="pt-4">
          <button
            id="proceed-to-voting-btn"
            onClick={() => navigate('/voting')}
            className="w-full max-w-sm mx-auto py-4 text-xs font-bold text-white uppercase tracking-wider bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <span>Proceed to Voting Terminal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </motion.div>
    </div>
  );
}
