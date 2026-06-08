import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Landmark, Vote, X, ShieldAlert, CheckSquare, HelpCircle, HeartHandshake } from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import { Candidate, Voter } from '../types';
import CandidateCard from '../components/CandidateCard';
import { useDialogToast } from '../components/DialogToastProvider';

export default function Voting() {
  const navigate = useNavigate();
  const { showToast } = useDialogToast();
  const { activeVoter: citizen, candidates, castVote } = useElection();
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!citizen) {
      navigate('/verification');
    }
  }, [citizen, navigate]);

  const handleSelectCandidate = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    setShowModal(true);
  };

  const handleConfirmVote = async () => {
    if (!selectedCandidate || !citizen) return;

    try {
      setSubmitting(true);
      const res = await castVote(selectedCandidate.id);
      if (res.success) {
        setShowModal(false);
        navigate('/thankyou');
      } else {
        showToast(res.message || 'Ballot registration failed. Please report to the officer.', 'destructive');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!citizen) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* State Commission Header Seal */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-blue-900/10">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 bg-white/15 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest text-cyan-200">
                <Landmark className="w-3.5 h-3.5" />
                <span>Authorized Ballot Module</span>
              </div>
              <h1 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight uppercase leading-tight">
                Secure Electronic Voting Terminal
              </h1>
              <p className="text-xs text-blue-100 font-medium">
                Please review the candidate nominations and tap the respective box to lock your selection. Secret ballot provisions apply.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shrink-0">
              <span className="text-[10px] font-bold text-blue-200 uppercase tracking-widest block mb-1">BOOTH IDENTIFIER</span>
              <p className="text-xs font-mono font-bold leading-normal">
                OFFICER ID: {localStorage.getItem('sb_officer_id') || 'OFF-901'}<br />
                VOTER REGISTRAR ID: {citizen.voterId}
              </p>
            </div>
          </div>
        </div>

        {/* Voting Secrecy Shield Guard Banner */}
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 flex items-start space-x-3 shadow-inner">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-xs font-bold uppercase tracking-wider block">🔒 CITIZEN CONFIDENTIALITY PROTOCOL ENGAGED</strong>
            <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
              Under Electoral Code regulations, this digital device disables logging, storing, reporting, or displaying running ballot totals or candidate statistics. This terminal displays the active candidates.
            </p>
          </div>
        </div>

        {/* Digital Grid of Nominated Candidates */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          {candidates.map((cand) => (
            <CandidateCard
              key={cand.id}
              candidate={cand}
              onSelect={handleSelectCandidate}
              isSelected={selectedCandidate?.id === cand.id}
            />
          ))}
        </div>

      </div>

      {/* SECURE BALLOT CONFIRMATION MODAL */}
      {showModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Overlay scrim backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => !submitting && setShowModal(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal layout card container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 z-55 space-y-6"
          >
            {/* Modal header warning symbol */}
            <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-100">
              <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl">
                <CheckSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-sans font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
                  Confirm Balloting Decision
                </h3>
                <p className="text-[11px] text-slate-500 font-medium">Verify your selection before recording securely</p>
              </div>
            </div>

            {/* Candidate and Party Info detail panel */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex items-center space-x-4">
              <div className="text-3xl bg-white p-3 rounded-xl border border-slate-150 shadow-inner shrink-0">
                {selectedCandidate.partySymbol}
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">NOMINATED CANDIDATE</span>
                <h4 className="font-sans font-bold text-slate-900 text-sm leading-tight">{selectedCandidate.name}</h4>
                <p className="text-xs text-blue-600 font-bold uppercase tracking-wider font-sans mt-0.5">{selectedCandidate.partyName}</p>
                <p className="text-[10px] text-slate-500 font-medium">Constituency: {selectedCandidate.constituency}</p>
              </div>
            </div>

            {/* Legal prompt notice */}
            <p className="text-xs text-slate-500 leading-relaxed bg-amber-50/50 p-4 rounded-xl border border-amber-100/60 font-medium text-center">
              ⚠️ By confirming, you record this cryptographic ballot vote to the electoral directory. Your session closes immediately and cannot be recalled.
            </p>

            {/* Control buttons */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <button
                id="cancel-vote-modal-btn"
                type="button"
                disabled={submitting}
                onClick={() => setShowModal(false)}
                className="py-3 px-4 border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-bold rounded-xl transition-all uppercase tracking-wider cursor-pointer text-center"
              >
                Go Back
              </button>
              <button
                id="confirm-submit-vote-btn"
                type="button"
                disabled={submitting}
                onClick={handleConfirmVote}
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all uppercase tracking-wider cursor-pointer shadow-md shadow-emerald-600/10 text-center"
                style={{ contentVisibility: 'auto' }}
              >
                {submitting ? 'Sealing Ballot...' : 'Confirm Vote'}
              </button>
            </div>

          </motion.div>
        </div>
      )}

    </div>
  );
}
