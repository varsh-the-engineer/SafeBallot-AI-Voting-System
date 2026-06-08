import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  ChevronLeft, 
  ChevronRight, 
  Trash2, 
  RefreshCw,
  Computer,
  FileCheck,
  AlertTriangle
} from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import Sidebar from '../components/Sidebar';
import { useDialogToast } from '../components/DialogToastProvider';

export default function AuditLogs() {
  const { auditLogs: logs, clearAllAuditLogs } = useElection();
  const { showConfirm, showToast } = useDialogToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterResult, setFilterResult] = useState<'All' | 'Success' | 'Failure' | 'Warning'>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const handleClearLogs = () => {
    showConfirm({
      title: 'Delete All Audit Logs',
      message: 'Are you absolutely sure you want to delete all audit logs? This action is irreversible and will permanently empty the audit table.',
      confirmText: 'Delete Logs',
      cancelText: 'Cancel',
      onConfirm: async () => {
        await clearAllAuditLogs();
        showToast('Audit logs emptied successfully.', 'success');
      }
    });
  };

  // Searching & Filtering
  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.officerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipAddress.includes(searchTerm);
    
    const matchesFilter = filterResult === 'All' || log.result === filterResult;
    const matchesCategory = categoryFilter === 'All' || log.category === categoryFilter;
    
    return matchesSearch && matchesFilter && matchesCategory;
  });

  // Calculate Paginated Chunk
  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentLogs = filteredLogs.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (direction: 'prev' | 'next') => {
    if (direction === 'prev' && currentPage > 1) {
      setCurrentPage(currentPage - 1);
    } else if (direction === 'next' && currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Admin Rail */}
        <Sidebar />

        {/* Audit Log Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto">
          
          {/* Section banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                Security Operations
              </p>
              <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl uppercase">
                Auditor Cryptographic Logs
              </h1>
              <p className="text-xs text-slate-500 leading-normal max-w-lg">
                Sealed log sequences for all terminal checkups, fingerprint captures, officer operations, and ballot locks. Runs on read-only cryptographic storage.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <button
                id="refresh-audit-logs-btn"
                onClick={() => showToast('Audit logs synchronized.', 'success')}
                className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold py-2.5 px-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-slate-400" />
                <span>Sync Logs</span>
              </button>
              
              <button
                id="clear-audit-logs-btn"
                onClick={handleClearLogs}
                className="bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold py-2.5 px-3.5 rounded-xl border border-rose-150/40 flex items-center space-x-1.5 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4 text-rose-500" />
                <span className="hidden sm:inline">Delete Logs</span>
              </button>
            </div>
          </div>

          {/* Filters Matrix */}
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Find Search Input Box */}
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
              <input
                id="audit-search-input"
                type="text"
                placeholder="Search action, officer, IP..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1); // reset page
                }}
                className="w-full pl-8 pr-3 py-2 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-[11px] outline-none font-medium"
              />
            </div>

            {/* Category Dropdown Filter */}
            <div className="md:col-span-4 flex items-center space-x-2 justify-start md:justify-center">
              <span className="text-[9px] uppercase font-mono font-bold text-slate-400 flex items-center shrink-0">
                Category:
              </span>
              <select
                id="audit-filter-category"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full max-w-[190px] bg-slate-50 hover:bg-slate-100/80 text-slate-700 text-[11px] py-1.5 px-2 rounded-xl border border-slate-200 outline-none font-bold cursor-pointer transition-all"
              >
                <option value="All">All Categories</option>
                <option value="LOGIN">LOGIN</option>
                <option value="LOGOUT">LOGOUT</option>
                <option value="VERIFICATION">VERIFICATION</option>
                <option value="VOTE_CAST">VOTE_CAST</option>
                <option value="RESET_ELECTOR">RESET_ELECTOR</option>
                <option value="CANDIDATE_CREATED">CANDIDATE_CREATED</option>
                <option value="CANDIDATE_UPDATED">CANDIDATE_UPDATED</option>
                <option value="CANDIDATE_DELETED">CANDIDATE_DELETED</option>
              </select>
            </div>

            {/* Filter Toggle Pills */}
            <div className="md:col-span-4 flex flex-wrap gap-1 items-center justify-start md:justify-end">
              <span className="text-[9px] uppercase font-mono font-bold text-slate-400 mr-1 hidden lg:flex items-center">
                Outcome:
              </span>
              {(['All', 'Success', 'Failure', 'Warning'] as const).map((opt) => (
                <button
                  key={opt}
                  id={`filter-log-btn-${opt}`}
                  onClick={() => {
                    setFilterResult(opt);
                    setCurrentPage(1);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer uppercase tracking-wider ${
                    filterResult === opt
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-500 border border-slate-200/40'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

          </div>

          {/* Auditing Sheet Grid */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                    <th className="py-4 px-5">Hash ID</th>
                    <th className="py-4 px-5">UTC Timestamp</th>
                    <th className="py-4 px-5">Officer Signature</th>
                    <th className="py-4 px-5">Activity Details</th>
                    <th className="py-4 px-5 text-center">Outcome Status</th>
                    <th className="py-4 px-5 text-right font-mono">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentLogs.length > 0 ? (
                    currentLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/40 transition-colors">
                        <td className="py-4 px-5 font-mono text-slate-400 whitespace-nowrap">
                          {log.id}
                        </td>
                        <td className="py-4 px-5 font-mono text-slate-500 whitespace-nowrap">
                          {new Date(log.timestamp).toLocaleString(undefined, { hourCycle: 'h23' })}
                        </td>
                        <td className="py-4 px-5 font-bold text-slate-800 whitespace-nowrap">
                          {log.officerName}
                        </td>
                        <td className="py-4 px-5 text-slate-600 leading-normal max-w-xs sm:max-w-md truncate" title={log.activity}>
                          {log.activity}
                        </td>
                        <td className="py-4 px-5 text-center whitespace-nowrap">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider ${
                            log.result === 'Success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                            log.result === 'Warning' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                            'bg-rose-50 text-rose-700 border border-rose-100'
                          }`}>
                            {log.result}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-right font-mono text-slate-400 whitespace-nowrap">
                          {log.ipAddress}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-12 px-4 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <Computer className="w-10 h-10 text-slate-300 mb-2" />
                          <p className="text-sm font-semibold text-slate-400">No cryptographic logs found</p>
                          <p className="text-[11px] text-slate-400 mt-0.5">Refine searching keys or filter choices to query data.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Segment footer */}
            <div className="bg-slate-50/50 px-5 py-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">
                Showing{' '}
                <strong className="font-bold text-slate-700">
                  {totalItems === 0 ? 0 : startIndex + 1}
                </strong>{' '}
                to{' '}
                <strong className="font-bold text-slate-700">
                  {Math.min(startIndex + itemsPerPage, totalItems)}
                </strong>{' '}
                of <strong className="font-bold text-slate-700">{totalItems}</strong> entries
              </span>

              <div className="flex items-center space-x-1">
                <button
                  id="prev-logs-page"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange('prev')}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 disabled:opacity-40 select-none cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-bold text-slate-600 px-3">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  id="next-logs-page"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange('next')}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 disabled:opacity-40 select-none cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
