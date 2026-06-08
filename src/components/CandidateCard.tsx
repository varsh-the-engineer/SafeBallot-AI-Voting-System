import React from 'react';
import { motion } from 'motion/react';
import { Candidate } from '../types';
import { Check, Vote } from 'lucide-react';

interface CandidateCardProps {
  candidate: Candidate;
  onSelect: (candidate: Candidate) => void;
  isSelected?: boolean;
  key?: string | number;
}

export default function CandidateCard({ candidate, onSelect, isSelected = false }: CandidateCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      id={`candidate-card-${candidate.id}`}
      className={`relative bg-white rounded-2xl border-2 p-5 flex flex-col justify-between transition-all duration-300 shadow-sm ${
        isSelected
          ? 'border-blue-600 ring-2 ring-blue-100 shadow-md bg-blue-50/20'
          : 'border-slate-100 hover:border-slate-300 hover:shadow-md'
      }`}
    >
      {/* Selection Border Ribbon */}
      {isSelected && (
        <span className="absolute top-3 right-3 bg-blue-600 text-white rounded-full p-1.5 shadow-sm">
          <Check className="w-4 h-4 stroke-[3]" />
        </span>
      )}

      <div>
        {/* Upper Badge Info */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] bg-slate-100 text-slate-600 font-mono font-bold tracking-wider px-2.5 py-1 rounded-md uppercase">
            Ballot #{candidate.id.split('-')[1] || candidate.id}
          </span>
          <span className="text-2xl" title="Party Symbol">
            {candidate.partySymbol}
          </span>
        </div>

        {/* Candidate Portrait */}
        <div className="flex items-center space-x-4 mb-4">
          <img
            src={candidate.photo}
            alt={candidate.name}
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150';
            }}
            className="w-16 h-16 rounded-full object-cover border-2 border-slate-100 shadow-inner"
          />
          <div>
            <h3 className="font-sans font-bold text-slate-900 tracking-tight text-base">
              {candidate.name}
            </h3>
            <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">
              {candidate.partyName}
            </p>
            <p className="text-[10px] text-slate-500 font-medium">
              Constituency: {candidate.constituency}
            </p>
          </div>
        </div>
      </div>

      {/* Button Action */}
      <button
        id={`select-candidate-${candidate.id}`}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(candidate);
        }}
        className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-150 flex items-center justify-center space-x-2 border ${
          isSelected
            ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 shadow-md shadow-blue-600/10'
            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
        }`}
      >
        <Vote className="w-4 h-4" />
        <span>{isSelected ? 'Selected' : 'Press to Vote'}</span>
      </button>
    </motion.div>
  );
}
