import React, { useMemo } from 'react';
import { 
  Users, 
  CheckCircle2, 
  Flag, 
  Activity, 
  TrendingUp, 
  Clock, 
  ShieldCheck, 
  AlertCircle,
  BarChart3
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip as ChartTooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { useElection } from '../context/ElectionContext';
import { AuditLog, Voter } from '../types';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {
  const { voters, auditLogs, stats } = useElection();

  const recentLogs = useMemo(() => auditLogs.slice(0, 5), [auditLogs]);

  // Compute stats details
  const votedCount = voters.filter(v => v.votingStatus === 'Voted').length;
  const notVotedCount = voters.filter(v => v.votingStatus === 'Not Voted').length;

  // Pie chart participation ratio
  const pieData = [
    { name: 'Voted Citizens', value: stats.cast, color: '#2563EB' },
    { name: 'Not Yet Voted', value: Math.max(0, stats.registered - stats.cast), color: '#CBD5E1' }
  ];

  // Bar Chart mapping registration, verification, and turnout ratios dynamically across divisions
  const getDynamicBarData = () => {
    const dict: Record<string, { Registered: number; Verified: number; Voted: number }> = {};

    voters.forEach(voter => {
      const b = dict[voter.constituency] || { Registered: 0, Verified: 0, Voted: 0 };
      dict[voter.constituency] = b;
      
      b.Registered += 1;
      if (voter.verificationStatus === 'Verified') {
        b.Verified += 1;
      }
      if (voter.votingStatus === 'Voted') {
        b.Voted += 1;
      }
    });

    return Object.entries(dict).map(([constituency, val]) => ({
      constituency,
      ...val
    }));
  };

  const barData = getDynamicBarData();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Dashboard Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* Header Banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                Centralized Admin Portal
              </p>
              <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl uppercase">
                System Telemetry Dashboard
              </h1>
              <p className="text-xs text-slate-500 leading-normal max-w-lg">
                Real-time security logs, telemetry checks, biometric analysis, and registration trends across polling loops.
              </p>
            </div>
            
            <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center space-x-2.5 text-xs text-slate-600 shadow-sm leading-normal">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold tracking-wide">SHIELD_SERVER_ONLINE</span>
            </div>
          </div>

          {/* Analytics Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* CARD 1: Total Registered */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-blue-50 text-blue-600 p-3.5 rounded-xl">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Total Registered</span>
                <span className="text-2xl font-black text-slate-900 block leading-tight mt-0.5">{stats.registered}</span>
                <span className="text-[10px] text-slate-500 font-medium">Eligible Voters Directory</span>
              </div>
            </div>

            {/* CARD 2: Total Votes Cast */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-cyan-50 text-cyan-600 p-3.5 rounded-xl">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Total Votes Cast</span>
                <span className="text-2xl font-black text-slate-900 block leading-tight mt-0.5">{stats.cast}</span>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center mt-0.5 select-none">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" />
                  {stats.registered > 0 ? ((stats.cast / stats.registered) * 100).toFixed(1) : '0.0'}% Turnout Rate
                </span>
              </div>
            </div>

            {/* CARD 3: Verified Count */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-emerald-50 text-emerald-600 p-3.5 rounded-xl">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Verified Count</span>
                <span className="text-2xl font-black text-slate-900 block leading-tight mt-0.5">{stats.verified}</span>
                <span className="text-[10px] text-slate-500 font-medium">Status: VERIFIED</span>
              </div>
            </div>

            {/* CARD 4: Pending Count */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-amber-50 text-amber-600 p-3.5 rounded-xl">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Pending Count</span>
                <span className="text-2xl font-black text-slate-900 block leading-tight mt-0.5">{stats.pending}</span>
                <span className="text-[10px] text-slate-500 font-medium">Status: PENDING</span>
              </div>
            </div>

          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Bar Chart Panel */}
            <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 pb-2 mr-auto">
                <BarChart3 className="w-5 h-5 text-slate-700" />
                <h3 className="font-sans font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                  Registration & turnout ratios per Division
                </h3>
              </div>
              
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="105%" key={`rc-bar-${barData.length}-${stats.registered}-${stats.cast}`}>
                  <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                    <XAxis dataKey="constituency" tick={{ fill: '#64748B', fontSize: 10, fontWeight: 500 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <ChartTooltip 
                      contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="Registered" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Verified" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="Voted" fill="#2563EB" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart Panel */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-sans font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-4">
                  Turnout participation share
                </h3>
                
                <div className="h-[200px] w-full flex items-center justify-center relative">
                  <ResponsiveContainer width="105%" height="105%" key={`rc-pie-${pieData.length}-${stats.registered}-${stats.cast}`}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip wrapperStyle={{ fontSize: '10px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  {/* Absolute Center total turnout indicator */}
                  <div className="absolute text-center mt-[-10px]">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Turnout</span>
                    <span className="text-lg font-black text-slate-900">{stats.registered > 0 ? ((stats.cast / stats.registered) * 100).toFixed(1) : '0.0'}%</span>
                  </div>
                </div>
              </div>

              {/* Legends list */}
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                    <span>Ballots Cast (True)</span>
                  </div>
                  <span className="font-mono font-bold text-slate-950">{stats.cast}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2 text-slate-600">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" />
                    <span>Outstanding Electors</span>
                  </div>
                  <span className="font-mono font-bold text-slate-950">{stats.registered - stats.cast}</span>
                </div>
              </div>

            </div>

          </div>

          {/* Recent Operations log table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-slate-700" />
                <h3 className="font-sans font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                  Active Security Activity Logs
                </h3>
              </div>
              <span className="text-[10px] bg-slate-50 border border-slate-200 text-slate-600 font-mono font-bold px-3 py-1 rounded-lg">
                LAST 5 ACTIONS
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-4">Timestamp</th>
                    <th className="py-3 px-4">Authorized Signature</th>
                    <th className="py-3 px-4">Activity Description</th>
                    <th className="py-3 px-4 text-center">Result</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {recentLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-slate-500 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800 whitespace-nowrap">
                        {log.officerName}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {log.activity}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                          log.result === 'Success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                          log.result === 'Warning' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                          'bg-rose-50 text-rose-700 border border-rose-100'
                        }`}>
                          {log.result}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
