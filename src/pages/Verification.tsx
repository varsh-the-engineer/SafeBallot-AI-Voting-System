import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, ShieldAlert, FileText, CheckCircle, Search, HelpCircle, ArrowRight } from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import VerificationProgress from '../components/VerificationProgress';
import { Voter } from '../types';

export default function Verification() {
  const navigate = useNavigate();
  const { voters, verifyCitizen } = useElection();
  const [aadhaar, setAadhaar] = useState('');
  const [voterId, setVoterId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load voters for handy autofill demo chips
  const votersList = voters.filter(v => v.votingStatus === 'Not Voted');

  const handleAutofill = (v: Voter) => {
    setAadhaar(v.aadhaar);
    setVoterId(v.voterId);
    setError('');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Aadhaar Sanitization & Formatting Check (12 digits)
    const sanitizedAadhaar = aadhaar.replace(/\s/g, '');
    if (!/^\d{12}$/.test(sanitizedAadhaar)) {
      setError('Aadhaar number must contain exactly 12 numeric digits.');
      return;
    }

    // Voter ID Sanitization & Length Check (Alphanumeric, length between 5 - 12)
    const sanitizedVoterId = voterId.trim().toUpperCase();
    if (!sanitizedVoterId || sanitizedVoterId.length < 5) {
      setError('Voter ID must be a valid alphanumeric identifier (at least 5 characters).');
      return;
    }

    try {
      setLoading(true);
      const res = await verifyCitizen(sanitizedAadhaar, sanitizedVoterId);
      if (res.success) {
        setSuccess(true);
        // Briefly display step checks, then transition to biometrics
        setTimeout(() => {
          navigate('/fingerprint');
        }, 1200);
      } else {
        setError(res.message || 'No registered elector found matching this identity.');
      }
    } catch (err) {
      setError('Security verification connection timeout.');
    } finally {
      setLoading(false);
    }
  };

  // Safe local storage formatting for Aadhaar
  const formatAadhaarInput = (value: string) => {
    const rawVal = value.replace(/\D/g, '');
    const trimmed = rawVal.slice(0, 12);
    // Split into groups of 4: XXXX XXXX XXXX
    const match = trimmed.match(/.{1,4}/g);
    return match ? match.join(' ') : trimmed;
  };

  const handleAadhaarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatAadhaarInput(e.target.value);
    setAadhaar(formatted);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form Intake */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-sm space-y-6"
        >
          <div>
            <div className="flex items-center space-x-2 text-blue-600 mb-1">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-50 text-blue-600 px-3 py-1 rounded-md border border-blue-100">Step 1 of 3 • Core Identity</span>
            </div>
            <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-xl sm:text-2xl mt-3">
              Citizen Registry Search
            </h1>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xl mt-1.5">
              Request the citizen's Aadhaar (linked directly with secure national registries) and Voter Identity card to begin verification and unlock balloting access.
            </p>
          </div>

          {/* Quick Demo Pre-load Autofills */}
          {votersList.length > 0 && (
            <div className="bg-slate-50 p-4 rounded-xl border border-dashed border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase block mb-2.5">
                Quick-Select Registered Citizens (Demo Autofill):
              </span>
              <div className="flex flex-wrap gap-2">
                {votersList.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleAutofill(v)}
                    className="bg-white border border-slate-200 hover:border-blue-500 hover:bg-blue-50/10 text-slate-700 text-[11px] font-medium px-3 py-1.5 rounded-lg flex items-center space-x-2 transition-all cursor-pointer shadow-sm"
                  >
                    <span className="font-semibold">{v.name}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({v.voterId})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl p-4 flex items-start">
              <ShieldAlert className="w-5 h-5 mr-3 flex-shrink-0 text-rose-500" />
              <div>
                <strong className="block font-bold">Registry Verification Error</strong>
                <p className="mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {success && (
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl p-4 flex items-start">
              <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0 text-emerald-500" />
              <div>
                <strong className="block font-bold">Identity Found & Integrity Cleared</strong>
                <p className="mt-0.5">Dual-factor credentials passed. Proceeding to Biometrics...</p>
              </div>
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Voter's Aadhaar Number
              </label>
              <input
                id="verify-aadhaar-input"
                type="text"
                placeholder="XXXX XXXX XXXX"
                value={aadhaar}
                onChange={handleAadhaarChange}
                disabled={loading || success}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-600 rounded-xl transition-all text-xs outline-none font-mono font-medium placeholder:font-sans"
              />
              <p className="text-[10px] text-slate-400 mt-1.5">
                12 numeric digits linked to secure national biometric identifiers.
              </p>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Voter Registration EPIC Number (Voter ID)
              </label>
              <input
                id="verify-voterid-input"
                type="text"
                placeholder="e.g. ABC1234567"
                value={voterId}
                onChange={(e) => setVoterId(e.target.value)}
                disabled={loading || success}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-600 rounded-xl transition-all text-xs outline-none font-mono uppercase font-medium placeholder:font-sans"
              />
              <p className="text-[10px] text-slate-400 mt-1.5">
                Electoral Photo Identity Card (EPIC) issued by Commission.
              </p>
            </div>

            <button
              id="citizen-verify-submit-btn"
              type="submit"
              disabled={loading || success}
              className="w-full py-3 text-xs font-bold text-white uppercase tracking-wider bg-blue-600 hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-500/10 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>{loading ? 'Searching Registry...' : 'Search Roll & Validate'}</span>
            </button>
          </form>
        </motion.div>

        {/* Right Column: Interactive Real-time Stepper */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-5"
        >
          <VerificationProgress
            voter={success ? {
              id: '',
              name: '',
              aadhaar: '',
              voterId: '',
              photo: '',
              constituency: '',
              verificationStatus: 'Pending',
              votingStatus: 'Not Voted',
              irisVerified: false,
              fingerprintVerified: false,
              aadhaarVerified: true,
              voterIdVerified: true
            } : null}
            activeStepIndex={success ? 2 : 0}
          />
        </motion.div>

      </div>
    </div>
  );
}
