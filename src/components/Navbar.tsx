import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, LogOut, User, Menu, X, Landmark, Activity } from 'lucide-react';
import { useElection } from '../context/ElectionContext';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentOfficer: officer, logoutOfficer } = useElection();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await logoutOfficer();
    navigate('/');
  };

  const isAdminRoute = location.pathname.startsWith('/dashboard') || 
                      location.pathname.startsWith('/audit-logs') || 
                      location.pathname.startsWith('/voters') || 
                      location.pathname.startsWith('/candidates');

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm' 
        : 'bg-white border-b border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 bg-blue-600 text-white p-2.5 rounded-lg flex items-center justify-center shadow-md shadow-blue-500/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-sans font-extrabold tracking-tight text-slate-950 text-lg uppercase">
                  Safe<span className="text-blue-600">Ballot</span>
                </span>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-100 uppercase tracking-wider">
                  Biometric v2.0
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide">
                Election Commission Panel Portal
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {officer ? (
              <div className="flex items-center space-x-3">
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-xs font-semibold text-slate-900 flex items-center justify-end space-x-1">
                    <span className={`w-2 h-2 rounded-full mr-1.5 ${officer.role === 'Admin' ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                    {officer.name}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono font-medium tracking-widest uppercase">
                    {officer.role} Portal Active
                  </span>
                </div>

                <div className="h-8 w-px bg-slate-200 hidden md:block" />

                <button
                  id="navbar-logout-btn"
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3.5 py-2 rounded-lg transition-all border border-rose-100/30"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Terminate Session</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-lg">
                <Activity className="w-4 h-4 text-slate-400 animate-pulse" />
                <span className="text-xs font-semibold text-slate-500 tracking-wider">SECURE LINK</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
