import React from 'react';
import { Check, Loader2, ShieldCheck, HeartPulse, UserCheck, Eye, Fingerprint } from 'lucide-react';
import { Voter } from '../types';

interface VerificationProgressProps {
  voter: Voter | null;
  activeStepIndex: number; // 0: Aadhaar, 1: Voter ID, 2: Iris, 3: Fingerprint
}

export default function VerificationProgress({ voter, activeStepIndex }: VerificationProgressProps) {
  const steps = [
    {
      title: 'National Identity Registry (Simulated)',
      desc: 'Citizen Database Validation',
      icon: ShieldCheck,
      isVerified: voter?.aadhaarVerified || false,
    },
    {
      title: 'EPIC Voter ID Check',
      desc: 'Checking registration status with CID database',
      icon: UserCheck,
      isVerified: voter?.voterIdVerified || false,
    },
    {
      title: 'Biometric Iris Verification (OpenCV Prototype)',
      desc: 'Computer Vision Ocular Pattern Analysis',
      icon: Eye,
      isVerified: voter?.irisVerified || false,
    },
    {
      title: 'Fingerprint Biometrics',
      desc: 'Biometric capture matched against electoral vault',
      icon: Fingerprint,
      isVerified: voter?.fingerprintVerified || false,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
      <div className="flex items-center space-x-2.5 mb-6">
        <HeartPulse className="w-5 h-5 text-blue-600 animate-pulse" />
        <h4 className="font-sans font-bold text-slate-800 text-sm uppercase tracking-wider">
          Biometric Verification Progress
        </h4>
      </div>

      <div className="relative space-y-8">
        {/* Progress Line Tracker */}
        <div className="absolute left-[21px] top-4 bottom-4 w-0.5 bg-slate-100" />

        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = step.isVerified;
          const isActive = idx === activeStepIndex;
          const isUpcoming = idx > activeStepIndex && !isCompleted;

          return (
            <div key={idx} className="flex items-start space-x-4 relative group">
              {/* Stepper Dot Circle */}
              <div
                className={`relative z-10 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                  isCompleted
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/25'
                    : isActive
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/25 animate-pulse'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5 stroke-[3]" />
                ) : isActive ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>

              {/* Step Info Content */}
              <div className="flex-1 pt-1.5">
                <div className="flex items-center space-x-2">
                  <h5
                    className={`font-sans font-bold text-xs tracking-wide transition-colors ${
                      isCompleted
                        ? 'text-slate-900 line-through decoration-slate-300/60'
                        : isActive
                        ? 'text-blue-600'
                        : 'text-slate-400 font-medium'
                    }`}
                  >
                    {step.title}
                  </h5>
                  {isCompleted && (
                    <span className="text-[9px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200/50 uppercase tracking-widest leading-none">
                      Secured
                    </span>
                  )}
                  {isActive && (
                    <span className="text-[9px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-200/50 uppercase tracking-widest leading-none animate-bounce">
                      Active Scan
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs mt-0.5 leading-relaxed tracking-normal font-sans ${
                    isActive ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  {step.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
