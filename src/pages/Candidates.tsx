import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Trash2, 
  Edit, 
  Briefcase, 
  Flag, 
  X, 
  Check, 
  PlusCircle, 
  MapPin, 
  BookOpen,
  Image as ImageIcon
} from 'lucide-react';
import { useElection } from '../context/ElectionContext';
import { Candidate } from '../types';
import Sidebar from '../components/Sidebar';
import { useDialogToast } from '../components/DialogToastProvider';

export default function Candidates() {
  const { candidates, addCandidate, editCandidate, deleteCandidate } = useElection();
  const { showConfirm, showToast } = useDialogToast();
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);
  
  // Form submission states
  const [name, setName] = useState('');
  const [partyName, setPartyName] = useState('');
  const [partySymbol, setPartySymbol] = useState('🗳️');
  const [photo, setPhoto] = useState('');
  const [constituency, setConstituency] = useState('');
  
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) return setError('Candidate Name is required.');
    if (!partyName.trim()) return setError('Party Name is required.');
    if (!constituency.trim()) return setError('Constituency Seat is required.');

    // Smart photo URL sanitization
    let imageUri = photo.trim();
    if (imageUri) {
      if (!/^https?:\/\//i.test(imageUri)) {
        imageUri = `https://${imageUri}`;
      }
    } else {
      imageUri = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150';
    }

    if (editingCandidate) {
      // Update Mode
      await editCandidate({
        id: editingCandidate.id,
        name: name.trim(),
        partyName: partyName.trim(),
        partySymbol,
        photo: imageUri,
        constituency: constituency.trim(),
      });
      showToast('Candidate nomination updated.', 'success');
    } else {
      // Create Mode
      await addCandidate({
        name: name.trim(),
        partyName: partyName.trim(),
        partySymbol,
        photo: imageUri,
        constituency: constituency.trim(),
      });
      showToast('Candidate added successfully.', 'success');
    }

    // Reset Form Input Layout Panel
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setPartyName('');
    setPartySymbol('🗳️');
    setPhoto('');
    setConstituency('');
    setEditingCandidate(null);
    setShowForm(false);
    setError('');
  };

  const triggerEdit = (cand: Candidate) => {
    setEditingCandidate(cand);
    setName(cand.name);
    setPartyName(cand.partyName);
    setPartySymbol(cand.partySymbol);
    setPhoto(cand.photo);
    setConstituency(cand.constituency);
    setShowForm(true);
  };

  const handleDelete = (id: string, candName: string) => {
    showConfirm({
      title: 'Disqualify Candidate',
      message: `Are you absolutely sure you want to disqualify or remove Candidate "${candName}" from the electoral register? This removes them from digital ballot systems immediately.`,
      confirmText: 'Disqualify',
      cancelText: 'Cancel',
      onConfirm: async () => {
        await deleteCandidate(id, candName);
        showToast(`Candidate "${candName}" has been disqualified.`, 'warning');
      }
    });
  };

  const preLoadedSymbols = ['🪷', '✋', '🧹', '🌱', '🦁', '🏹', '🚲', '⚖️', '🚗', '🗳️'];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Sidebar */}
        <Sidebar />

        {/* Nominations Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto">
          
          {/* Header Actions banner */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                Electoral Roll Nominations
              </p>
              <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl uppercase">
                Candidate NOMINEES Roster
              </h1>
              <p className="text-xs text-slate-500 leading-normal max-w-lg">
                Manage registered political parties and nominee parameters. Adding or editing candidates here modifies active electronic balloting grids immediately.
              </p>
            </div>

            <button
              id="add-candidate-trigger-btn"
              onClick={() => {
                resetForm();
                setShowForm(!showForm);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-md shadow-blue-500/10 flex items-center space-x-2 transition-all cursor-pointer whitespace-nowrap self-start"
            >
              {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{showForm ? 'Cancel Form Panel' : 'Nominate Candidate'}</span>
            </button>
          </div>

          {/* Form Dialog Panel: Add / Edit Candidate */}
          {showForm && (
            <div className="bg-white p-6 rounded-2xl border border-slate-150 shadow-md space-y-5 animate-slide-down">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                  <h3 className="font-sans font-extrabold text-slate-900 text-sm uppercase tracking-wider">
                    {editingCandidate ? `Edit Nominee: ${editingCandidate.name}` : 'New Nomination Intake Form'}
                  </h3>
                </div>
                <button
                  onClick={resetForm}
                  className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl p-3.5 font-semibold text-center">
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleCreateOrUpdate} className="grid grid-cols-1 md:grid-cols-12 gap-5 leading-relaxed">
                
                {/* Candidate Name Input */}
                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Candidate Full Name
                  </label>
                  <input
                    id="nomination-name-input"
                    type="text"
                    placeholder="e.g. Varun Singh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-xs outline-none"
                  />
                </div>

                {/* Party Name Input */}
                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Political Party Name
                  </label>
                  <input
                    id="nomination-partyname-input"
                    type="text"
                    placeholder="e.g. Independent League (IPL)"
                    value={partyName}
                    onChange={(e) => setPartyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-xs outline-none"
                  />
                </div>

                {/* Constituency Location Input */}
                <div className="md:col-span-4">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Constituency Division Seat
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      id="nomination-constituency-input"
                      type="text"
                      placeholder="e.g. Wayanad"
                      value={constituency}
                      onChange={(e) => setConstituency(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-xs outline-none"
                    />
                  </div>
                </div>

                {/* Elector symbol quick chips */}
                <div className="md:col-span-6 space-y-2">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Electoral Ballot Party Symbol
                  </label>
                  <div className="flex flex-wrap gap-1 bg-slate-50 p-2.5 rounded-xl border border-slate-200 shadow-inner">
                    {preLoadedSymbols.map((sym) => (
                      <button
                        key={sym}
                        type="button"
                        onClick={() => setPartySymbol(sym)}
                        className={`text-base p-2 rounded-lg transition-all border ${
                          partySymbol === sym 
                            ? 'bg-blue-600 border-blue-600 filter drop-shadow-sm scale-110' 
                            : 'bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-350'
                        }`}
                      >
                        {sym}
                      </button>
                    ))}
                    {/* Custom input box symbol representation */}
                    <input
                      type="text"
                      maxLength={2}
                      placeholder="Or type emoji"
                      value={partySymbol}
                      onChange={(e) => setPartySymbol(e.target.value)}
                      className="w-20 px-2 py-1 border border-slate-200 text-xs text-center rounded-lg bg-white outline-none font-bold"
                    />
                  </div>
                </div>

                {/* Unsplash portrait photo link */}
                <div className="md:col-span-6 space-y-2">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">
                    Candidate Dossier Portrait link (Optional)
                  </label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      id="nomination-photo-input"
                      type="text"
                      placeholder="Paste image link, or leave empty for a clean smart fallback"
                      value={photo}
                      onChange={(e) => setPhoto(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 bg-slate-50 hover:bg-slate-50/50 focus:bg-white text-slate-900 border border-slate-200 focus:border-blue-500 rounded-xl transition-all text-xs outline-none"
                    />
                  </div>
                  <span className="text-[9px] text-slate-400 font-medium block">Default portrait is assigned if omitted or invalid.</span>
                </div>

                {/* Submissions Action triggers */}
                <div className="md:col-span-12 flex justify-end space-x-2 pt-3 border-t border-slate-150">
                  <button
                    id="nomination-reset-btn"
                    type="button"
                    onClick={resetForm}
                    className="py-2.5 px-4 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
                  >
                    Discard Changes
                  </button>
                  <button
                    id="nomination-submit-btn"
                    type="submit"
                    className="py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all uppercase tracking-wider cursor-pointer shadow-md shadow-blue-500/10 flex items-center space-x-1"
                  >
                    <Check className="w-4 h-4" />
                    <span>{editingCandidate ? 'Commit Updates' : 'Authorize nomination'}</span>
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* Nominated Candidates card display grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.map((cand) => (
              <div 
                key={cand.id}
                id={`admin-candidate-roster-card-${cand.id}`}
                className="bg-white rounded-2xl border border-slate-200 hover:border-slate-355 shadow-sm overflow-hidden flex flex-col justify-between transition-colors"
              >
                {/* Visual Upper Accent line - Clean Minimalism */}
                <div className="h-1 bg-blue-600 w-full" />

                <div className="p-5 space-y-4">
                  {/* Photo and basic info */}
                  <div className="flex items-start justify-between">
                    <img
                      src={cand.photo}
                      alt={cand.name}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150';
                      }}
                      className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 shadow-md"
                    />
                    <div className="text-right">
                      <span className="text-2xl" title="Nomination Symbol">
                        {cand.partySymbol}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono block mt-1 uppercase tracking-wider font-bold">
                        ID: {cand.id}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-sans font-extrabold text-slate-900 tracking-tight text-base">
                      {cand.name}
                    </h3>
                    <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mt-0.5">
                      {cand.partyName}
                    </p>

                    <div className="flex items-center space-x-1.5 text-slate-500 mt-2 text-xs">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Electoral Zone: <strong className="font-bold text-slate-700">{cand.constituency}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Edit and disqualify actions */}
                <div className="bg-slate-50/50 p-3 px-5 border-t border-slate-100 flex justify-between items-center gap-2">
                  <button
                    id={`edit-candidate-btn-${cand.id}`}
                    onClick={() => triggerEdit(cand)}
                    className="flex-1 py-1.5 px-3 border border-slate-200 hover:border-slate-350 bg-white text-slate-600 hover:text-slate-900 text-[11px] font-bold rounded-lg flex items-center justify-center space-x-1 transition-all cursor-pointer"
                  >
                    <Edit className="w-3.5 h-3.5 mr-1" />
                    <span>Resubmit Nominee</span>
                  </button>
                  
                  <button
                    id={`delete-candidate-btn-${cand.id}`}
                    onClick={() => handleDelete(cand.id, cand.name)}
                    className="p-1.5 border border-rose-150 bg-white hover:bg-rose-50 text-rose-600 rounded-lg transition-all cursor-pointer"
                    title="Disqualify nomination"
                  >
                    <Trash2 className="w-4 h-4 text-rose-500" />
                  </button>
                </div>

              </div>
            ))}
          </div>

        </main>
      </div>
    </div>
  );
}
