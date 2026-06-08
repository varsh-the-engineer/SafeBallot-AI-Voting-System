import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Eye, 
  Fingerprint as FingerprintIcon, 
  Video, 
  Camera, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import VerificationProgress from '../components/VerificationProgress';
import { Voter } from '../types';

export default function Fingerprint() {
  const navigate = useNavigate();
  const { activeVoter, updateBiometricStatus } = useElection();
  const [citizen, setCitizen] = useState<Voter | null>(null);
  
  // Biometric state tracking
  const [irisStatus, setIrisStatus] = useState<'Unverified' | 'Scanning' | 'Verified'>('Unverified');
  const [fingerprintStatus, setFingerprintStatus] = useState<'Unverified' | 'Scanning' | 'Verified'>('Unverified');
  
  // Camera feed bindings
  const [streamActive, setStreamActive] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Scan simulated timers & values
  const [irisProgress, setIrisProgress] = useState(0);
  const [fingerProgress, setFingerProgress] = useState(0);

  useEffect(() => {
    if (!activeVoter) {
      navigate('/verification');
      return;
    }
    setCitizen(activeVoter);

    // Sync state in case browser refreshes
    if (activeVoter.irisVerified) setIrisStatus('Verified');
    if (activeVoter.fingerprintVerified) setFingerprintStatus('Verified');
  }, [activeVoter, navigate]);

  // Request & Bind camera permission for Iris Scanner
  const startIrisScannerStream = async () => {
    setIrisStatus('Scanning');
    setIrisProgress(0);
    setCameraError(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 320, height: 240, facingMode: 'user' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setStreamActive(true);
      }
    } catch (err) {
      console.warn('Camera capture blocked or unavailable. Falling back to radar scan.', err);
      setCameraError(true);
    }

    // Capture progress simulation (1.5 seconds)
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setIrisProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        completeIrisVerification();
      }
    }, 150);
  };

  const completeIrisVerification = () => {
    setIrisStatus('Verified');
    
    // Stop camera track safely
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setStreamActive(false);
    }

    updateBiometricStatus('iris', true).then(res => {
      if (res.success && res.citizen) {
        setCitizen(res.citizen);
        checkDualCompletion(res.citizen);
      }
    });
  };

  const startFingerprintScanning = () => {
    setFingerprintStatus('Scanning');
    setFingerProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 12;
      setFingerProgress(Math.min(progress, 100));
      if (progress >= 100) {
        clearInterval(interval);
        setFingerprintStatus('Verified');
        updateBiometricStatus('fingerprint', true).then(res => {
          if (res.success && res.citizen) {
            setCitizen(res.citizen);
            checkDualCompletion(res.citizen);
          }
        });
      }
    }, 150);
  };

  const checkDualCompletion = (currentCitizen: Voter) => {
    if (currentCitizen.irisVerified && currentCitizen.fingerprintVerified) {
      // Trigger instant redirect delay for perfect cinematic spacing
      setTimeout(() => {
        navigate('/success');
      }, 1000);
    }
  };

  const resetVerificationState = () => {
    setIrisStatus('Unverified');
    setFingerprintStatus('Unverified');
    setIrisProgress(0);
    setFingerProgress(0);
    if (citizen) {
      updateBiometricStatus('iris', false);
      updateBiometricStatus('fingerprint', false).then(res => {
        if (res.success && res.citizen) {
          setCitizen(res.citizen);
        }
      });
    }
  };

  if (!citizen) return null;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Banner / Citizen Metadata Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center space-x-4">
            <img 
              src={citizen.photo} 
              alt={citizen.name} 
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shadow-sm"
            />
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest font-mono">
                Citizen Selected for Verification
              </p>
              <h2 className="font-sans font-extrabold text-slate-900 tracking-tight text-lg leading-tight">
                {citizen.name}
              </h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-1">
                <span className="text-xs text-slate-500 font-medium">Aadhaar: <span className="font-mono text-slate-700">{citizen.aadhaar.replace(/.(?=.{4})/g, '•')}</span></span>
                <span className="text-xs text-slate-300">•</span>
                <span className="text-xs text-slate-500 font-medium">Election Card: <span className="font-mono text-slate-700">{citizen.voterId}</span></span>
              </div>
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-500 font-medium md:text-right block">Electoral Region:</span>
            <span className="bg-blue-50 text-blue-800 text-xs font-bold px-3 py-1 rounded-lg border border-blue-100 block mt-1 uppercase text-center md:text-right">
              {citizen.constituency} Division
            </span>
          </div>
        </div>

        {/* Workspace Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Biometric Scanning Controls: Double Panels */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* PANEL 1: Iris Ocular Verification */}
            <div id="iris-scanner-panel" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Eye className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">Iris Scanner</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    irisStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                    irisStatus === 'Scanning' ? 'bg-blue-50 text-blue-700 border border-blue-100 animate-pulse' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {irisStatus}
                  </span>
                </div>

                {/* Viewport Frame */}
                <div className="aspect-[4/3] bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800 shadow-inner">
                  
                  {/* Real video feed or fallback animation */}
                  {irisStatus === 'Scanning' && streamActive && !cameraError ? (
                    <video 
                      ref={videoRef} 
                      className="absolute inset-0 w-full h-full object-cover transform scale-x-[-1]"
                      muted 
                    />
                  ) : null}

                  {/* OpenCV Laser alignment over layer */}
                  {irisStatus === 'Scanning' && (
                    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 z-20">
                      {/* Corners corners indicators */}
                      <div className="flex justify-between">
                        <div className="w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
                        <div className="w-4 h-4 border-t-2 border-r-2 border-cyan-400" />
                      </div>

                      {/* Moving Scan laser line */}
                      <motion.div 
                        animate={{ top: ['10%', '90%', '10%'] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                        className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400/20 via-cyan-400 to-cyan-400/20 shadow-md shadow-cyan-400/80"
                      />

                      {/* Computer vision scanning reticle circles */}
                      <div className="absolute inset-1/2 -mt-10 -ml-10 w-20 h-20 border border-dashed border-cyan-400/60 rounded-full flex items-center justify-center animate-spin">
                        <div className="w-14 h-14 border border-cyan-400 rounded-full" />
                      </div>

                      <div className="flex justify-between">
                        <div className="w-4 h-4 border-b-2 border-l-2 border-cyan-400" />
                        <div className="w-4 h-4 border-b-2 border-r-2 border-cyan-400" />
                      </div>
                    </div>
                  )}

                  {irisStatus === 'Scanning' && (
                    <div className="absolute bottom-3 left-3 bg-black/80 text-[10px] font-semibold text-cyan-400 px-2.5 py-1 rounded border border-cyan-400/40 font-mono tracking-widest z-30 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
                      <span>IRIS_MAP_CONTOUR_{irisProgress}%</span>
                    </div>
                  )}

                  {/* Static states inside display */}
                  {irisStatus === 'Unverified' && (
                    <div className="text-center p-4">
                      <div className="bg-slate-800 text-slate-400 p-4 rounded-full inline-flex mb-3">
                        <Camera className="w-6 h-6 text-slate-500" />
                      </div>
                      <p className="text-xs font-semibold text-slate-400 font-mono">OPENCV DEPLOYS ACTIVE FEED</p>
                      <p className="text-[10px] text-slate-500 mt-1">Status: Hardware Standby</p>
                    </div>
                  )}

                  {irisStatus === 'Verified' && (
                    <div className="text-center p-4">
                      <div className="bg-emerald-500/10 text-emerald-500 p-4 rounded-full inline-flex mb-3">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <p className="text-xs font-bold text-emerald-400 font-mono">IRIS PROFILE MATCHED</p>
                      <p className="text-[10px] text-emerald-500 font-medium mt-1">Authenticity verified: 99.85%</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                {irisStatus === 'Unverified' && (
                  <button
                    id="start-iris-scan-btn"
                    onClick={startIrisScannerStream}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Engage Iris Scan</span>
                  </button>
                )}
                {irisStatus === 'Scanning' && (
                  <div className="w-full bg-slate-100 rounded-xl p-3 border border-slate-200">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">
                      <span>Analyzing Capture</span>
                      <span>{irisProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 transition-all duration-150" style={{ width: `${irisProgress}%` }} />
                    </div>
                  </div>
                )}
                {irisStatus === 'Verified' && (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl p-3.5 text-xs font-medium flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>Iris scan secured and written to local block registry.</span>
                  </div>
                )}
              </div>
            </div>

            {/* PANEL 2: Fingerprint Biometrics */}
            <div id="fingerprint-scanner-panel" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between min-h-[380px]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <FingerprintIcon className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-800">Fingerprint Sensor</span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    fingerprintStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                    fingerprintStatus === 'Scanning' ? 'bg-blue-50 text-blue-700 border border-blue-100 animate-pulse' :
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {fingerprintStatus}
                  </span>
                </div>

                {/* Viewport Frame */}
                <div className="aspect-[4/3] bg-slate-900 rounded-xl relative overflow-hidden flex items-center justify-center border border-slate-800 shadow-inner">
                  
                  {/* Computer vision scanning animations */}
                  {fingerprintStatus === 'Scanning' && (
                    <div className="absolute inset-x-0 bottom-0 pointer-events-none z-20">
                      {/* Laser beam */}
                      <motion.div 
                        animate={{ top: ['10%', '90%', '10%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-emerald-500/10 via-emerald-400 to-emerald-500/10 shadow-lg shadow-emerald-400"
                      />
                    </div>
                  )}

                  {/* Fingerprint Outline / State render */}
                  <div className="text-center p-4 relative z-10">
                    <div className={`p-5 rounded-full inline-flex mb-3 transition-colors ${
                      fingerprintStatus === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                      fingerprintStatus === 'Scanning' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 animate-pulse' :
                      'bg-slate-800 text-slate-500 border border-slate-700/50'
                    }`}>
                      <FingerprintIcon className={`w-10 h-10 ${fingerprintStatus === 'Scanning' ? 'animate-pulse' : ''}`} />
                    </div>
                    {fingerprintStatus === 'Unverified' && (
                      <>
                        <p className="text-xs font-semibold text-slate-400 font-mono uppercase">Sensor Acknowledged</p>
                        <p className="text-[10px] text-slate-500 mt-1">Status: Device Online</p>
                      </>
                    )}
                    {fingerprintStatus === 'Scanning' && (
                      <>
                        <p className="text-xs font-bold text-emerald-400 font-mono uppercase">COMPARING MINUTIAE...</p>
                        <p className="text-[10px] text-slate-400 mt-1">Placing matching nodes ({fingerProgress}%)</p>
                      </>
                    )}
                    {fingerprintStatus === 'Verified' && (
                      <>
                        <p className="text-xs font-bold text-emerald-400 font-mono uppercase">FINGERPRINT AUTHENTICATED</p>
                        <p className="text-[10px] text-emerald-500 font-medium mt-1">Electoral Registry matched completely</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                {fingerprintStatus === 'Unverified' && (
                  <button
                    id="start-fingerprint-scan-btn"
                    onClick={startFingerprintScanning}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wider uppercase rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <FingerprintIcon className="w-4 h-4" />
                    <span>Capture Fingerprint</span>
                  </button>
                )}
                {fingerprintStatus === 'Scanning' && (
                  <div className="w-full bg-slate-100 rounded-xl p-3 border border-slate-200">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">
                      <span>Sensor Pressure</span>
                      <span>{fingerProgress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 transition-all duration-150" style={{ width: `${fingerProgress}%` }} />
                    </div>
                  </div>
                )}
                {fingerprintStatus === 'Verified' && (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl p-3.5 text-xs font-medium flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>Core friction ridge data securely verified.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Manual Verification Override Reset */}
            <div className="md:col-span-2 flex justify-between items-center bg-slate-100 p-4 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-500 font-mono leading-normal">
                📍 <strong>OFFICER ACTION required if biometrics repeat failure.</strong> Reset to test scan progression again.
              </span>
              <button
                id="reset-biometrics-btn"
                onClick={resetVerificationState}
                className="bg-white border border-slate-300 hover:border-slate-400 text-slate-700 text-xs py-1.5 px-3 rounded-lg flex items-center space-x-1.5 font-bold transition-all shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Capture</span>
              </button>
            </div>

          </div>

          {/* Right Column: Tracker status */}
          <div className="lg:col-span-4">
            <VerificationProgress
              voter={citizen}
              activeStepIndex={
                irisStatus !== 'Verified' ? 2 : 3
              }
            />
          </div>

        </div>

      </div>
    </div>
  );
}
