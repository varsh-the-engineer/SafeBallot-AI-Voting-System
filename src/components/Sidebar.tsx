import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShieldAlert, 
  Users, 
  GraduationCap, 
  Settings, 
  ChevronRight,
  Database,
  ShieldAlert as AuditIcon,
  Flag,
  BarChart3,
  RotateCcw
} from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import { useDialogToast } from './DialogToastProvider';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { showConfirm, showToast } = useDialogToast();
  const { currentOfficer, resetElectionSimulation } = useElection();

  const isAdmin = currentOfficer?.role === 'Admin';

  const handleMasterReset = () => {
    showConfirm({
      title: 'Reset Election Simulation',
      message: '🚨 CRITICAL ACTION 🚨\n\nAre you absolutely sure you want to reset the election simulation? This will:\n\n- Reset all voters to original state\n- Reset all database records & biometrics\n- Erase all vote histories and turnouts\n- Reset candidate votes & election results\n- Clear cryptographic audit logs\n- Restore the initial demo dataset\n\nThis action cannot be undone.',
      confirmText: 'Confirm Reset',
      cancelText: 'Cancel',
      onConfirm: async () => {
        await resetElectionSimulation();
        showToast('Election simulation reset successfully.', 'success');
      }
    });
  };

  const menuItems = [
    {
      name: 'System Overview',
      path: '/dashboard',
      icon: LayoutDashboard,
      description: 'Analytics & telemetry'
    },
    {
      name: 'Election Results',
      path: '/results',
      icon: BarChart3,
      description: 'Live balloting count'
    },
    {
      name: 'Audit Security Logs',
      path: '/audit-logs',
      icon: ShieldAlert,
      description: 'Real-time security logs'
    },
    {
      name: 'Voter Directory',
      path: '/voters',
      icon: Users,
      description: 'Review voting state'
    },
    {
      name: 'Candidate Roster',
      path: '/candidates',
      icon: Flag,
      description: 'Manage nominations'
    }
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col justify-between p-4 flex-shrink-0">
      <div className="space-y-6">
        <div>
          <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase block px-3">
            ADMINISTRATOR MENU
          </span>
          <nav className="mt-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.path}
                  id={`sidebar-link-${item.path.replace('/', '')}`}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-left transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border border-blue-100 font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <div>
                      <span className="text-xs tracking-wide">{item.name}</span>
                      <span className="text-[9px] text-slate-400 font-normal block">
                        {item.description}
                      </span>
                    </div>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-500" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <div className="flex items-center space-x-2 text-slate-700 mb-1">
            <Database className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Secure Vault Status</span>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed font-mono">
            SHIELDv2 Core • OK<br />
            IP: Secured Sandbox<br />
            Encryption: AES-256-GCM
          </p>
        </div>

        {isAdmin && (
          <button
            id="master-reset-simulation-btn"
            onClick={handleMasterReset}
            className="w-full flex items-center justify-center space-x-2 px-3 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] rounded-lg transition-all shadow-md shadow-rose-600/10 cursor-pointer mt-4 uppercase tracking-wider font-sans border border-rose-700/10"
          >
            <RotateCcw className="w-3.5 h-3.5 text-rose-50" />
            <span>Reset Election Simulation</span>
          </button>
        )}
      </div>

      <div className="pt-4 border-t border-slate-100">
        <p className="text-[9px] text-slate-400 font-medium text-center tracking-wider uppercase">
          SafeBallot Portal Corp &copy; 2026
        </p>
      </div>
    </aside>
  );
}
