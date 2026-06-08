import React from 'react';
import { 
  BarChart3, 
  Flag, 
  TrendingUp, 
  Users, 
  Award, 
  Trophy, 
  Activity,
  UserCheck,
  CheckCircle2,
  Inbox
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
import Sidebar from '../components/Sidebar';

export default function Results() {
  const { candidates, voteHistory, voters } = useElection();

  // Compute stats dynamically
  const totalRegistered = voters.length;
  const totalVotesCast = voteHistory.length;
  const turnoutPercentage = totalRegistered > 0 ? (totalVotesCast / totalRegistered) * 100 : 0;

  // Compile votes per candidate
  const candidateResults = candidates.map((candidate) => {
    const votes = voteHistory.filter(v => v.candidateId === candidate.id).length;
    const percentage = totalVotesCast > 0 ? (votes / totalVotesCast) * 100 : 0;
    return {
      ...candidate,
      votes,
      percentage: parseFloat(percentage.toFixed(1))
    };
  });

  // Sort by votes descending to calculate Rank
  const sortedResults = [...candidateResults].sort((a, b) => b.votes - a.votes);

  // Add rank rank computation (handles ties beautifully)
  const rankedResults = sortedResults.map((r, index) => {
    // If same votes as previous, share same rank
    let rank = index + 1;
    if (index > 0 && r.votes === sortedResults[index - 1].votes) {
      rank = index; // Simple tie handling
    }
    return {
      ...r,
      rank
    };
  });

  const leadingCandidate = rankedResults[0] && rankedResults[0].votes > 0 ? rankedResults[0] : null;

  // Chart data preps
  const barChartData = candidateResults.map(r => ({
    name: r.name,
    Votes: r.votes,
    percentage: r.percentage
  }));

  const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#06B6D4'];

  const pieChartData = candidateResults.map((r, idx) => ({
    name: `${r.name} (${r.partySymbol})`,
    value: r.votes,
    color: COLORS[idx % COLORS.length]
  })).filter(item => item.value > 0);

  // Fallback if no votes cast yet
  const holdsVotesExist = totalVotesCast > 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation Admin Rail */}
        <Sidebar />

        {/* Results Workspace */}
        <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto">
          
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest font-mono">
                Electoral Council Analytics
              </p>
              <h1 className="font-sans font-extrabold text-slate-900 tracking-tight text-2xl sm:text-3xl uppercase">
                Dynamic Election Results
              </h1>
              <p className="text-xs text-slate-500 leading-normal max-w-lg">
                Sealed ballot tabulations computed dynamically in real-time from secure voter transaction receipts. Total secrecy preserved.
              </p>
            </div>
            
            <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center space-x-2.5 text-xs text-slate-600 shadow-sm leading-normal">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold tracking-wide">TABULATOR_ONLINE</span>
            </div>
          </div>

          {/* KPI Dashboard Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Card 1: Total Votes Cast */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-blue-50 text-blue-600 p-3.5 rounded-xl">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Total Ballots Cast</span>
                <span className="text-2xl font-black text-slate-900 block leading-tight mt-0.5 font-mono">
                  {totalVotesCast}
                </span>
                <span className="text-[10px] text-slate-500 font-medium">Valid Cryptographic Seals</span>
              </div>
            </div>

            {/* Card 2: Turnout rate */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-emerald-50 text-emerald-600 p-3.5 rounded-xl">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Voter Turnout Rate</span>
                <div className="flex items-baseline space-x-1 mt-0.5">
                  <span className="text-2xl font-black text-slate-900 font-mono">
                    {turnoutPercentage.toFixed(1)}%
                  </span>
                  <span className="text-[9px] text-slate-400 font-medium">
                    of {totalRegistered} eligible
                  </span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(turnoutPercentage, 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Card 3: Leading Candidate */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className="bg-amber-50 text-amber-600 p-3.5 rounded-xl">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Current Frontrunner</span>
                {leadingCandidate ? (
                  <div>
                    <span className="text-base font-black text-slate-900 block leading-tight mt-0.5 truncate max-w-[150px]">
                      {leadingCandidate.partySymbol} {leadingCandidate.name}
                    </span>
                    <span className="text-[10px] text-blue-600 font-bold block uppercase truncate">
                      {leadingCandidate.votes} votes ({leadingCandidate.percentage}%)
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="text-sm font-bold text-slate-400 block mt-1 leading-normal">
                      No ballots cast yet
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Polling in progress</span>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Visualized Charts row */}
          {holdsVotesExist ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Leaderboard Chart (Bar) */}
              <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 mr-auto border-b border-slate-100 pb-3">
                  <BarChart3 className="w-5 h-5 text-slate-700" />
                  <h3 className="font-sans font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">
                    Candidate Absolute Vote Shares
                  </h3>
                </div>
                
                <div className="h-[280px] w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                      <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10, fontWeight: 600 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: '#64748B', fontSize: 10, fontWeight: 500 }} axisLine={false} tickLine={false} />
                      <ChartTooltip 
                        contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '11px' }}
                      />
                      <Bar dataKey="Votes" fill="#2563EB" radius={[6, 6, 0, 0]}>
                        {barChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart Representation */}
              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-2 mr-auto border-b border-slate-100 pb-3 mb-4">
                    <Activity className="w-4.5 h-4.5 text-slate-700" />
                    <h3 className="font-sans font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">
                      Electoral Vote Spread
                    </h3>
                  </div>
                  
                  <div className="h-[190px] w-full flex items-center justify-center relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {pieChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <ChartTooltip wrapperStyle={{ fontSize: '10px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    
                    <div className="absolute text-center mt-[-4px]">
                      <span className="text-[8px] text-slate-400 font-bold uppercase tracking-widest block">Cast Total</span>
                      <span className="text-base font-black text-slate-900 font-mono">{totalVotesCast}</span>
                    </div>
                  </div>
                </div>

                {/* Legends stack */}
                <div className="space-y-1.5 pt-4 border-t border-slate-100">
                  {pieChartData.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-[11px] font-medium">
                      <div className="flex items-center space-x-2 text-slate-600 truncate max-w-[190px]">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                        <span className="truncate">{item.name}</span>
                      </div>
                      <span className="font-mono font-bold text-slate-900 shrink-0">
                        {item.value} ({((item.value / totalVotesCast) * 100).toFixed(1)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white p-12 text-center rounded-3xl border border-dashed border-slate-200">
              <Inbox className="w-12 h-12 text-slate-350 mx-auto mb-3" />
              <h3 className="font-bold text-slate-800 text-sm">Waiting for Ballot Inputs</h3>
              <p className="text-[11px] text-slate-400 mt-1 max-w-sm mx-auto">
                No ballots have been dynamic logged on this secure node yet. Cast standard ballots from the Electronic Voting Terminal to populate.
              </p>
            </div>
          )}

          {/* Ranked Leaderboard Roster Table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden pb-2">
            <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/55 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-slate-700" />
                <h3 className="font-sans font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wider">
                  Official Candidates Leaderboard Standings
                </h3>
              </div>
              <span className="text-[9px] uppercase font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded">
                SECURE AGGREGATION
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50/40 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                    <th className="py-4 px-6 text-center w-16">Rank</th>
                    <th className="py-4 px-5">Nominee Details</th>
                    <th className="py-4 px-5">Constituency</th>
                    <th className="py-4 px-5 text-right w-36">Votes Count</th>
                    <th className="py-4 px-5 text-right w-36">Vote percentage</th>
                    <th className="py-4 px-6 text-right w-48">Constituency share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rankedResults.map((candidate, idx) => {
                    const isWinner = candidate.rank === 1 && candidate.votes > 0;
                    return (
                      <tr key={candidate.id} className="hover:bg-slate-50/30 transition-colors">
                        {/* Display Rank Badge */}
                        <td className="py-4 px-6 text-center whitespace-nowrap">
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-bold font-mono text-[11px] ${
                            candidate.rank === 1 && candidate.votes > 0 ? 'bg-amber-100 text-amber-800 ring-2 ring-amber-400/40' :
                            candidate.rank === 2 && candidate.votes > 0 ? 'bg-slate-100 text-slate-700 ring-1 ring-slate-300/30' :
                            'bg-slate-50 text-slate-500'
                          }`}>
                            {candidate.votes > 0 ? `#${candidate.rank}` : '-'}
                          </span>
                        </td>
                        
                        {/* Nominee details info */}
                        <td className="py-4 px-5 whitespace-nowrap">
                          <div className="flex items-center space-x-3.5">
                            <img
                              src={candidate.photo}
                              alt={candidate.name}
                              onError={(e) => {
                                // Default image fallback
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=150&q=80';
                              }}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-sm"
                            />
                            <div>
                              <div className="font-bold text-slate-800 text-xs flex items-center">
                                <span>{candidate.name}</span>
                                {isWinner && (
                                  <Trophy className="w-3.5 h-3.5 text-amber-500 ml-1.5" />
                                )}
                              </div>
                              <span className="text-[10px] text-blue-600 font-bold block uppercase leading-none mt-0.5">
                                {candidate.partySymbol} {candidate.partyName}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Constituency row */}
                        <td className="py-4 px-5 text-slate-550 font-bold whitespace-nowrap">
                          {candidate.constituency} Division
                        </td>

                        {/* Votes Count */}
                        <td className="py-4 px-5 text-right font-mono font-extrabold text-slate-900 whitespace-nowrap">
                          {candidate.votes}
                        </td>

                        {/* Percentage */}
                        <td className="py-4 px-5 text-right font-mono font-bold text-slate-950 whitespace-nowrap">
                          {candidate.votes > 0 ? `${candidate.percentage}%` : '0.0%'}
                        </td>

                        {/* Constituency Share Bar */}
                        <td className="py-4 px-6 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end space-x-3">
                            <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all duration-500" 
                                style={{ 
                                  width: `${candidate.percentage}%`,
                                  backgroundColor: COLORS[idx % COLORS.length]
                                }}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 w-8 text-right font-mono block">
                              {candidate.percentage.toFixed(0)}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
