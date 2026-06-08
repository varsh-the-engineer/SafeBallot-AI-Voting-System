import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  UserCheck, 
  UserX,
  X,
  Fingerprint,
  FileCheck2,
  FileHeart
} from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import { Voter } from '../types';
import Sidebar from '../components/Sidebar';
import { useDialogToast } from '../components/DialogToastProvider';

export default function Voters() {
  const { voters, resetVoter, removeVoter } = useElection();
  const { showConfirm, showToast } = useDialogToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [voteFilter, setVoteFilter] = useState<'All' | 'Voted' | 'Not Voted'>('All');
  const [verificationFilter, setVerificationFilter] = useState<'All' | 'Verified' | 'Pending' | 'Failed'>('All');
  const [selectedVoter, setSelectedVoter] = useState<Voter | null>(null);

  useEffect(() => {
    if (selectedVoter) {
      const updated = voters.find(v => v.id === selectedVoter.id);
      setSelectedVoter(updated || null);
    }
  }, [voters, selectedVoter]);

  const handleResetVoterState = (voterId: string) => {
    showConfirm({
      title: 'Reset Elector State',
      message: 'Are you sure you want to reset this elector? This will clear their recorded vote, biometrics, and credentials verification, without writing an audit log entry.',
      confirmText: 'Reset Elector',
      cancelText: 'Cancel',
      onConfirm: async () => {
        await resetVoter(voterId);
        showToast('Elector voter state has been reset.', 'info');
      }
    });
  };

  const handleRemoveVoter = (voterId: string) => {
    showConfirm({
      title: 'Remove Elector',
      message: 'Are you sure you want to permanently remove this elector from the Voter Directory? This action will permanently remove this citizen and update statistics.',
      confirmText: 'Remove Elector',
      cancelText: 'Cancel',
      onConfirm: async () => {
        await removeVoter(voterId);
        showToast('Elector removed by Chief Admin.', 'destructive');
      }
    });
  };

  // Searching & Filtering
  const filteredVoters = voters.filter((v) => {
    const matchesSearch = 
      v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.voterId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.constituency.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesVote = voteFilter === 'All' || v.votingStatus === voteFilter;
    const matchesVerification = verificationFilter === 'All' || v.verificationStatus === verificationFilter;

    return matchesSearch && matchesVote && matchesVerification;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Voters Management Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto">
          
          {/* Top heading */}
          <div>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
              Electoral Roll Controls
            </p>
            <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl uppercase">
              Voter Roll Directory
            </h1>
            <p className="text-xs text-slate-500 leading-normal max-w-lg">
              Search and inspect citizens registered under the central constituency rolls. Audit individual verification steps and balloting status logs.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            
            {/* Search list sidebar */}
            <div className={`${selectedVoter ? 'xl:col-span-8' : 'xl:col-span-12'} space-y-6 transition-all duration-300`}>
              
              {/* Dynamic Filtering Panel */}
              <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                
                {/* Text Filter Search */}
                <div className="relative w-full md:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    id="voter-search-input"
                    type="text"
                    placeholder="Search voter by name, ID, or district..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-xs outline-none"
                  />
                </div>

                {/* Status selection filters */}
                <div className="flex flex-wrap gap-4 items-center w-full md:w-auto justify-end">
                  
                  {/* Verification filter drop */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Verification:</span>
                    <select
                      id="voter-filter-verification"
                      value={verificationFilter}
                      onChange={(e) => setVerificationFilter(e.target.value as any)}
                      className="bg-slate-50 border border-slate-200 text-slate-700 text-xs py-1.5 px-2.5 rounded-lg outline-none font-semibold cursor-pointer"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Verified">Verified Only</option>
                      <option value="Pending">Pending Only</option>
                      <option value="Failed">Failed Only</option>
                    </select>
                  </div>

                  {/* Voted filter drop */}
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Ballot:</span>
                    <select
                      id="voter-filter-voting"
                      value={voteFilter}
                      onChange={(e) => setVoteFilter(e.target.value as any)}
                      className="bg-slate-50 border border-slate-200 text-slate-700 text-xs py-1.5 px-2.5 rounded-lg outline-none font-semibold cursor-pointer"
                    >
                      <option value="All">All States</option>
                      <option value="Voted">Voted Only</option>
                      <option value="Not Voted">Abstained Only</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* Voter Records Table */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                        <th className="py-4 px-5">Elector ID</th>
                        <th className="py-4 px-5">Citizen Photo</th>
                        <th className="py-4 px-5">Elector Name</th>
                        <th className="py-4 px-5">Constituency</th>
                        <th className="py-4 px-5 text-center">Biometric Check</th>
                        <th className="py-4 px-5 text-center">Vote Status</th>
                        <th className="py-4 px-5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredVoters.length > 0 ? (
                        filteredVoters.map((voter) => (
                          <tr key={voter.id} className="hover:bg-slate-50/40 transition-colors">
                            <td className="py-4 px-5 font-mono text-slate-900 font-semibold whitespace-nowrap">
                              {voter.voterId}
                            </td>
                            <td className="py-4 px-5">
                              <img 
                                src={voter.photo} 
                                alt={voter.name} 
                                referrerPolicy="no-referrer"
                                className="w-9 h-9 rounded-full object-cover border border-slate-100 shadow-inner" 
                              />
                            </td>
                            <td className="py-4 px-5 font-bold text-slate-800 whitespace-nowrap">
                              {voter.name}
                            </td>
                            <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                              {voter.constituency}
                            </td>
                            <td className="py-4 px-5 text-center whitespace-nowrap">
                              <span className={`inline-flex px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                                voter.verificationStatus === 'Verified' ? 'bg-emerald-50 text-emerald-700 border border-emerald-150' :
                                voter.verificationStatus === 'Pending' ? 'bg-amber-50 text-amber-700 border border-amber-150' :
                                'bg-rose-50 text-rose-700 border border-rose-150'
                              }`}>
                                {voter.verificationStatus}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-center whitespace-nowrap">
                              <span className={`inline-flex px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                                voter.votingStatus === 'Voted' ? 'bg-blue-100 text-blue-800 border border-blue-200' :
                                'bg-slate-150 text-slate-600 border border-slate-200'
                              }`}>
                                {voter.votingStatus}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <div className="flex items-center justify-end space-x-2">
                                <button
                                  id={`inspect-voter-${voter.id}`}
                                  onClick={() => setSelectedVoter(voter)}
                                  className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer"
                                  title="View dossier records"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                
                                <button
                                  id={`reset-elector-${voter.id}`}
                                  onClick={() => handleResetVoterState(voter.id)}
                                  className="text-[10px] font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-2.5 py-1.5 rounded-lg border border-rose-100/30 transition-all cursor-pointer whitespace-nowrap"
                                  title="Wipe verification/voting records"
                                >
                                  Reset Elector
                                </button>

                                <button
                                  id={`remove-elector-${voter.id}`}
                                  onClick={() => handleRemoveVoter(voter.id)}
                                  className="text-[10px] font-bold text-red-650 hover:text-red-755 bg-red-50 hover:bg-red-100 px-2.5 py-1.5 rounded-lg border border-red-100/30 transition-all cursor-pointer whitespace-nowrap font-sans"
                                  title="Permanently remove citizen"
                                >
                                  Remove Elector
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={7} className="py-12 px-4 text-center">
                            <div className="flex flex-col items-center justify-center">
                              <Users className="w-10 h-10 text-slate-300 mb-2" />
                              <p className="text-sm font-semibold text-slate-400">No registered electors found</p>
                              <p className="text-[11px] text-slate-400 mt-0.5">Refine text inputs or filter settings to query electors database.</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Voter details overlay dossier (Drawer layout style) */}
            {selectedVoter && (
              <div className="col-span-1 xl:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-lg p-6 space-y-6 relative">
                
                {/* Close handle button */}
                <button
                  id="close-voter-dossier-btn"
                  onClick={() => setSelectedVoter(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                {/* Profile Header card info */}
                <div className="text-center pt-2">
                  <img
                    src={selectedVoter.photo}
                    alt={selectedVoter.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-full object-cover border-2 border-blue-105 mx-auto shadow-md"
                  />
                  <h3 className="font-sans font-extrabold text-slate-900 text-base mt-3 leading-tight">
                    {selectedVoter.name}
                  </h3>
                  <span className="text-[10px] bg-slate-100 text-slate-600 font-mono font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mt-1 inline-block">
                     ID: {selectedVoter.id}
                  </span>
                </div>

                <div className="h-px bg-slate-100" />

                {/* Database specs block */}
                <div className="space-y-4">
                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-widest block pb-1 border-b border-dashed border-slate-100">
                    Electoral Dossier Specifications
                  </span>

                  <div className="grid grid-cols-2 gap-4 text-xs font-medium">
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-mono block">EPIC Card Number</span>
                      <span className="text-slate-800 block mt-0.5 font-bold font-mono">{selectedVoter.voterId}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-mono block">Aadhaar Map UID</span>
                      <span className="text-slate-800 block mt-0.5 font-mono">{selectedVoter.aadhaar.slice(0, 4)} XXXX {selectedVoter.aadhaar.slice(8)}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-mono block">District Zone</span>
                      <span className="text-slate-800 block mt-0.5 font-bold">{selectedVoter.constituency} Division</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-400 uppercase font-mono block">Constituency Row</span>
                      <span className="text-slate-800 block mt-0.5">Seat #{selectedVoter.id.split('-')[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Biometric verification details checklists */}
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase font-mono font-bold tracking-widest block">
                    Telemetry Scans Checklist
                  </span>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="flex items-center text-slate-600 font-medium">
                        <FileCheck2 className="w-4 h-4 text-slate-400 mr-2" /> Aadhaar Match
                      </span>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        selectedVoter.aadhaarVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {selectedVoter.aadhaarVerified ? 'OK_VERIFIED' : 'PENDING'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="flex items-center text-slate-600 font-medium">
                        <FileCheck2 className="w-4 h-4 text-slate-400 mr-2" /> Voter ID Status
                      </span>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        selectedVoter.voterIdVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {selectedVoter.voterIdVerified ? 'OK_VERIFIED' : 'PENDING'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="flex items-center text-slate-600 font-medium">
                        <UserCheck className="w-4 h-4 text-slate-400 mr-2" /> OpenCV Iris Scan
                      </span>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        selectedVoter.irisVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {selectedVoter.irisVerified ? 'OK_VERIFIED' : 'PENDING'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="flex items-center text-slate-600 font-medium">
                        <Fingerprint className="w-4 h-4 text-slate-400 mr-2" /> Fingerprint Minutiae
                      </span>
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                        selectedVoter.fingerprintVerified ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {selectedVoter.fingerprintVerified ? 'OK_VERIFIED' : 'PENDING'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Session telemetry dates */}
                {(selectedVoter.verifiedAt || selectedVoter.votedAt) && (
                  <div className="p-3.5 bg-blue-50/50 rounded-xl border border-blue-100/55 space-y-1 text-[11px] text-slate-600 leading-normal font-mono">
                    {selectedVoter.verifiedAt && (
                      <div className="flex justify-between">
                        <span>Biometrics Verified:</span>
                        <span>{new Date(selectedVoter.verifiedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    )}
                    {selectedVoter.votedAt && (
                      <div className="flex justify-between">
                        <span>Ballot Sealed:</span>
                        <span>{new Date(selectedVoter.votedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                    )}
                  </div>
                )}

              </div>
            )}

          </div>

        </main>
      </div>
    </div>
  );
}
