import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Voter, Candidate, AuditLog, VoteRecord } from '../types';

// ==========================================
// SEED DATA CONFIGURATION
// ==========================================

export const SEED_VOTERS: Voter[] = [
  {
    id: 'VOT-01',
    name: 'Rajesh Kumar',
    aadhaar: '123456789012',
    voterId: 'ABC1234567',
    photo: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150',
    constituency: 'Varanasi',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-02',
    name: 'Priya Sharma',
    aadhaar: '987654321098',
    voterId: 'XYZ9876543',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    constituency: 'New Delhi',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-03',
    name: 'Amit Patel',
    aadhaar: '555566667777',
    voterId: 'MNO5555666',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    constituency: 'Gandhinagar',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-04',
    name: 'Sunita Nair',
    aadhaar: '111122223333',
    voterId: 'STU1111222',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    constituency: 'Thiruvananthapuram',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-05',
    name: 'Arjun Singh',
    aadhaar: '444455556666',
    voterId: 'JKL4444555',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    constituency: 'Lucknow',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 3600000).toISOString(),
    votedAt: new Date(Date.now() - 3000000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-01',
  },
  {
    id: 'VOT-06',
    name: 'Meera Devi',
    aadhaar: '222233334444',
    voterId: 'PQR2222333',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    constituency: 'Varanasi',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 7200000).toISOString(),
    votedAt: new Date(Date.now() - 65 * 100000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-01',
  },
  {
    id: 'VOT-07',
    name: 'Sanjay Goel',
    aadhaar: '888899990000',
    voterId: 'DEF8888999',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    constituency: 'New Delhi',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 10000000).toISOString(),
    votedAt: new Date(Date.now() - 95 * 100000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-03',
  },
  {
    id: 'VOT-08',
    name: 'Sneha Reddy',
    aadhaar: '333344445555',
    voterId: 'GHI3333444',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    constituency: 'Gandhinagar',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 14000000).toISOString(),
    votedAt: new Date(Date.now() - 130 * 100000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-03',
  },
  {
    id: 'VOT-09',
    name: 'Vikram Malhotra',
    aadhaar: '777788889999',
    voterId: 'UVW7777888',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    constituency: 'Kolkata',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 18000000).toISOString(),
    votedAt: new Date(Date.now() - 170 * 100000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-04',
  },
  {
    id: 'VOT-10',
    name: 'Anita Desai',
    aadhaar: '121234345656',
    voterId: 'DES1212343',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    constituency: 'Varanasi',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-11',
    name: 'Devendra Yadav',
    aadhaar: '787890901212',
    voterId: 'YAD7878909',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    constituency: 'Lucknow',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  },
  {
    id: 'VOT-12',
    name: 'Rahul Mehta',
    aadhaar: '454556566767',
    voterId: 'MEH4545565',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    constituency: 'Gandhinagar',
    verificationStatus: 'Verified',
    votingStatus: 'Not Voted',
    verifiedAt: new Date(Date.now() - 5400000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
  },
  {
    id: 'VOT-13',
    name: 'Jyoti Prasad',
    aadhaar: '898990900101',
    voterId: 'PRA8989909',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150',
    constituency: 'Kolkata',
    verificationStatus: 'Verified',
    votingStatus: 'Not Voted',
    verifiedAt: new Date(Date.now() - 2700000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
  },
  {
    id: 'VOT-14',
    name: 'Suresh Babu',
    aadhaar: '565667677878',
    voterId: 'BAB5656676',
    photo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150',
    constituency: 'Thiruvananthapuram',
    verificationStatus: 'Verified',
    votingStatus: 'Voted',
    verifiedAt: new Date(Date.now() - 21600000).toISOString(),
    votedAt: new Date(Date.now() - 210 * 100000).toISOString(),
    irisVerified: true,
    fingerprintVerified: true,
    aadhaarVerified: true,
    voterIdVerified: true,
    votedCandidateId: 'CAND-02',
  },
  {
    id: 'VOT-15',
    name: 'Kavita Joshi',
    aadhaar: '909001011212',
    voterId: 'JOS9090010',
    photo: 'https://images.unsplash.com/photo-1548142813-c348350df52b?w=150',
    constituency: 'New Delhi',
    verificationStatus: 'Pending',
    votingStatus: 'Not Voted',
    irisVerified: false,
    fingerprintVerified: false,
    aadhaarVerified: false,
    voterIdVerified: false,
  }
];

export const SEED_CANDIDATES: Candidate[] = [
  {
    id: 'CAND-01',
    name: 'Narendra Modi',
    partyName: 'Bharatiya Janata Party (BJP)',
    partySymbol: '🪷',
    photo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=150&q=80',
    constituency: 'Varanasi',
  },
  {
    id: 'CAND-02',
    name: 'Rahul Gandhi',
    partyName: 'Indian National Congress (INC)',
    partySymbol: '✋',
    photo: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=150&q=80',
    constituency: 'Wayand',
  },
  {
    id: 'CAND-03',
    name: 'Arvind Kejriwal',
    partyName: 'Aam Aadmi Party (AAP)',
    partySymbol: '🧹',
    photo: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150&q=80',
    constituency: 'New Delhi',
  },
  {
    id: 'CAND-04',
    name: 'Mamata Banerjee',
    partyName: 'All India Trinamool Congress (AITC)',
    partySymbol: '🌱',
    photo: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&q=80',
    constituency: 'Kolkata',
  }
];

export const SEED_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-01',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    officerName: 'Sanjay Sharma (ID: OFF-901)',
    activity: 'Officer Login',
    result: 'Success',
    ipAddress: '192.168.1.14',
    category: 'LOGIN'
  },
  {
    id: 'LOG-02',
    timestamp: new Date(Date.now() - 5400000).toISOString(),
    officerName: 'Sanjay Sharma (ID: OFF-901)',
    activity: 'Citizen Verification Initialized',
    result: 'Success',
    ipAddress: '192.168.1.14',
    category: 'VERIFICATION'
  },
  {
    id: 'LOG-03',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    officerName: 'Sanjay Sharma (ID: OFF-901)',
    activity: 'Iris Verification Completed (Citizen: Arjun Singh)',
    result: 'Success',
    ipAddress: '192.168.1.14',
    category: 'VERIFICATION'
  },
  {
    id: 'LOG-04',
    timestamp: new Date(Date.now() - 3500000).toISOString(),
    officerName: 'Sanjay Sharma (ID: OFF-901)',
    activity: 'Fingerprint Verification Completed',
    result: 'Success',
    ipAddress: '192.168.1.14',
    category: 'VERIFICATION'
  },
  {
    id: 'LOG-05',
    timestamp: new Date(Date.now() - 3000000).toISOString(),
    officerName: 'System Core Engine',
    activity: 'Secure Session Completed & Encrypted Vote Cast (VOT-05)',
    result: 'Success',
    ipAddress: '127.0.0.1',
    category: 'VOTE_CAST'
  }
];

export const computeSeedVotes = (voters: Voter[], candidates: Candidate[]): VoteRecord[] => {
  const votedVoters = voters.filter(v => v.votingStatus === 'Voted' && v.votedCandidateId);
  return votedVoters.map(v => {
    const cand = candidates.find(c => c.id === v.votedCandidateId) || { name: 'Unknown Candidate', partyName: 'Unknown Party' };
    const txId = `HASH_SEC_${v.id}_${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      id: txId,
      hash: txId,
      candidateId: v.votedCandidateId!,
      candidateName: cand.name,
      partyName: cand.partyName,
      timestamp: v.votedAt || new Date().toISOString(),
      verificationStatus: 'Verified',
      voterId: v.id
    };
  });
};

const resolveDriveUrl = (url: string): string => {
  if (!url) return url;
  const trimmedUrl = url.trim();
  if (!trimmedUrl.includes('drive.google.com') && !trimmedUrl.includes('docs.google.com')) {
    return trimmedUrl;
  }
  let fileId = '';
  const fileDMatch = trimmedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch && fileDMatch[1]) {
    fileId = fileDMatch[1];
  } else {
    const idParamMatch = trimmedUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParamMatch && idParamMatch[1]) {
      fileId = idParamMatch[1];
    }
  }
  if (fileId) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`;
  }
  return trimmedUrl;
};

// ==========================================
// CONTEXT INTERFACE
// ==========================================

export interface ElectionContextProps {
  voters: Voter[];
  candidates: Candidate[];
  voteHistory: VoteRecord[];
  auditLogs: AuditLog[];
  activeVoterId: string;
  activeVoter: Voter | null;
  currentOfficer: { id: string; name: string; role: 'Officer' | 'Admin' } | null;
  stats: {
    registered: number;
    cast: number;
    verified: number;
    pending: number;
    rate: number;
    stations: number;
  };
  latestTxId: string;

  // Authorization routines
  loginOfficer: (officerId: string, passcode: string) => Promise<{ success: boolean; message?: string }>;
  logoutOfficer: () => Promise<void>;

  // Voter Verification & Voting Flow
  verifyCitizen: (aadhaar: string, voterId: string) => Promise<{ success: boolean; message?: string; citizen?: Voter }>;
  updateBiometricStatus: (type: 'iris' | 'fingerprint', verified: boolean) => Promise<{ success: boolean; citizen?: Voter }>;
  castVote: (candidateId: string) => Promise<{ success: boolean; txId?: string; message?: string }>;

  // Admin CRUD and System Operations
  resetVoter: (voterId: string) => Promise<void>;
  removeVoter: (voterId: string) => Promise<void>;
  clearAllAuditLogs: () => Promise<void>;
  resetElectionSimulation: () => Promise<void>;

  // Candidates CRUD
  addCandidate: (candidateData: Omit<Candidate, 'id'>) => Promise<void>;
  editCandidate: (candidate: Candidate) => Promise<void>;
  deleteCandidate: (id: string, name: string) => Promise<void>;
}

const ElectionContext = createContext<ElectionContextProps | undefined>(undefined);

export function useElection() {
  const context = useContext(ElectionContext);
  if (!context) {
    throw new Error('useElection must be used within an ElectionProvider');
  }
  return context;
}

export function ElectionProvider({ children }: { children: React.ReactNode }) {
  // --- Initialize States from localStorage or default SEEDs ---
  const [voters, setVotersState] = useState<Voter[]>(() => {
    const raw = localStorage.getItem('sb_voters');
    if (raw) return JSON.parse(raw);
    localStorage.setItem('sb_voters', JSON.stringify(SEED_VOTERS));
    return SEED_VOTERS;
  });

  const [candidates, setCandidatesState] = useState<Candidate[]>(() => {
    const raw = localStorage.getItem('sb_candidates');
    if (raw) return JSON.parse(raw);
    localStorage.setItem('sb_candidates', JSON.stringify(SEED_CANDIDATES));
    return SEED_CANDIDATES;
  });

  const [voteHistory, setVoteHistoryState] = useState<VoteRecord[]>(() => {
    const raw = localStorage.getItem('sb_vote_history');
    if (raw) return JSON.parse(raw);
    const initialVotes = computeSeedVotes(SEED_VOTERS, SEED_CANDIDATES);
    localStorage.setItem('sb_vote_history', JSON.stringify(initialVotes));
    localStorage.setItem('sb_total_votes_cast', initialVotes.length.toString());
    return initialVotes;
  });

  const [auditLogs, setAuditLogsState] = useState<AuditLog[]>(() => {
    const raw = localStorage.getItem('sb_audit_logs');
    if (raw) return JSON.parse(raw);
    localStorage.setItem('sb_audit_logs', JSON.stringify(SEED_AUDIT_LOGS));
    return SEED_AUDIT_LOGS;
  });

  const [activeVoterId, setActiveVoterIdState] = useState<string>(() => {
    return localStorage.getItem('sb_active_voter_id') || '';
  });

  const [latestTxId, setLatestTxId] = useState<string>(() => {
    return localStorage.getItem('sb_latest_tx_id') || '';
  });

  const [currentOfficer, setCurrentOfficer] = useState<{ id: string; name: string; role: 'Officer' | 'Admin' } | null>(() => {
    const id = localStorage.getItem('sb_officer_id');
    const name = localStorage.getItem('sb_officer_name');
    const role = localStorage.getItem('sb_role') as 'Officer' | 'Admin';
    if (id && name && role) return { id, name, role };
    return null;
  });

  // Listen to cross-tab/external changes that update localStorage cleanly
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      const rawVoters = localStorage.getItem('sb_voters');
      if (rawVoters) setVotersState(JSON.parse(rawVoters));
      const rawCandidates = localStorage.getItem('sb_candidates');
      if (rawCandidates) setCandidatesState(JSON.parse(rawCandidates));
      const rawHistory = localStorage.getItem('sb_vote_history');
      if (rawHistory) setVoteHistoryState(JSON.parse(rawHistory));
      const rawLogs = localStorage.getItem('sb_audit_logs');
      if (rawLogs) setAuditLogsState(JSON.parse(rawLogs));

      setActiveVoterIdState(localStorage.getItem('sb_active_voter_id') || '');
      setLatestTxId(localStorage.getItem('sb_latest_tx_id') || '');

      const oId = localStorage.getItem('sb_officer_id');
      const oName = localStorage.getItem('sb_officer_name');
      const oRole = localStorage.getItem('sb_role') as 'Officer' | 'Admin';
      if (oId && oName && oRole) {
        setCurrentOfficer({ id: oId, name: oName, role: oRole });
      } else {
        setCurrentOfficer(null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Compute stats on-the-fly dynamically
  const stats = useMemo(() => {
    const totalRegistered = voters.length;
    const verifiedCount = voters.filter(v => v.verificationStatus === 'Verified').length;
    const pendingCount = voters.filter(v => v.verificationStatus === 'Pending').length;
    const totalVotesCast = voters.filter(v => v.votingStatus === 'Voted').length;
    const turnoutPercentage = totalRegistered > 0 ? parseFloat(((totalVotesCast / totalRegistered) * 100).toFixed(1)) : 0.0;
    const activeStations = totalRegistered > 0 ? Array.from(new Set(voters.map(v => v.constituency))).length : 0;

    return {
      registered: totalRegistered,
      cast: totalVotesCast,
      verified: verifiedCount,
      pending: pendingCount,
      rate: turnoutPercentage,
      stations: activeStations
    };
  }, [voters]);

  const activeVoter = useMemo(() => {
    if (!activeVoterId) return null;
    return voters.find(v => v.id === activeVoterId) || null;
  }, [voters, activeVoterId]);

  // --- Helper to Push Audit Logs ---
  const pushAuditLogInternal = (activity: string, result: 'Success' | 'Failure' | 'Warning', category?: AuditLog['category'], inputLogs?: AuditLog[]) => {
    const currentOfficerName = currentOfficer?.name || localStorage.getItem('sb_officer_name') || 'Sanjay Sharma (OFF-901)';
    const logsToAppend = inputLogs || auditLogs;

    const newLog: AuditLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString(),
      officerName: currentOfficerName,
      activity,
      result,
      ipAddress: `192.168.1.${Math.floor(10 + Math.random() * 200)}`,
      category: category || 'GENERAL'
    };

    const updatedLogs = [newLog, ...logsToAppend];
    setAuditLogsState(updatedLogs);
    localStorage.setItem('sb_audit_logs', JSON.stringify(updatedLogs));
    window.dispatchEvent(new Event('storage'));
  };

  // --- Authorization ---
  const loginOfficer = async (officerId: string, passcode: string) => {
    const adminMode = officerId.toLowerCase() === 'admin' || officerId.toLowerCase() === 'admin123';
    const role: 'Officer' | 'Admin' = adminMode ? 'Admin' : 'Officer';
    const officerName = adminMode ? 'Chief Admin (Election Commissioner Panel)' : `Election Officer (ID: ${officerId})`;

    localStorage.setItem('sb_officer_id', officerId);
    localStorage.setItem('sb_officer_name', officerName);
    localStorage.setItem('sb_role', role);

    const officerObj = { id: officerId, name: officerName, role };
    setCurrentOfficer(officerObj);

    pushAuditLogInternal('Session login completed via Portal', 'Success', 'LOGIN');

    return { success: true, officer: officerObj };
  };

  const logoutOfficer = async () => {
    pushAuditLogInternal('Session logout triggered', 'Success', 'LOGOUT');
    localStorage.removeItem('sb_officer_id');
    localStorage.removeItem('sb_officer_name');
    localStorage.removeItem('sb_role');
    localStorage.removeItem('sb_active_voter_id');
    localStorage.removeItem('sb_latest_tx_id');

    setCurrentOfficer(null);
    setActiveVoterIdState('');
    setLatestTxId('');
    window.dispatchEvent(new Event('storage'));
  };

  // --- Citizen Flows ---
  const verifyCitizen = async (aadhaar: string, voterId: string) => {
    const cleanAadhaar = aadhaar.replace(/\s/g, '');
    const cleanVoterId = voterId.trim().toUpperCase();

    const citizenIndex = voters.findIndex(
      v => v.aadhaar === cleanAadhaar && v.voterId.toUpperCase() === cleanVoterId
    );

    if (citizenIndex === -1) {
      pushAuditLogInternal(`Validation failed for Aadhaar ${aadhaar.slice(0, 4)}... / Voter ID: ${voterId}`, 'Failure', 'VERIFICATION');
      return { success: false, message: 'Citizen credentials do not match active electoral registry.' };
    }

    const citizen = voters[citizenIndex];

    if (citizen.votingStatus === 'Voted') {
      pushAuditLogInternal(`Double voting attempt blocked for Citizen Name: ${citizen.name}`, 'Warning', 'VERIFICATION');
      return { success: false, message: 'This citizen has already cast their vote.' };
    }

    const updatedVoters = voters.map((v, idx) => {
      if (idx === citizenIndex) {
        return {
          ...v,
          aadhaarVerified: true,
          voterIdVerified: true,
          verificationStatus: 'Pending' as const
        };
      }
      return v;
    });

    setVotersState(updatedVoters);
    localStorage.setItem('sb_voters', JSON.stringify(updatedVoters));

    setActiveVoterIdState(citizen.id);
    localStorage.setItem('sb_active_voter_id', citizen.id);

    pushAuditLogInternal(`Citizen database integrity cleared: ${citizen.name} (${citizen.voterId})`, 'Success', 'VERIFICATION', auditLogs);

    return { success: true, citizen: updatedVoters[citizenIndex] };
  };

  const updateBiometricStatus = async (type: 'iris' | 'fingerprint', verified: boolean) => {
    if (!activeVoterId) {
      return { success: false, message: 'No active verification session.' };
    }

    const citizenIndex = voters.findIndex(v => v.id === activeVoterId);
    if (citizenIndex === -1) {
      return { success: false, message: 'Citizen not found in system state.' };
    }

    const updatedVoters = voters.map((v, idx) => {
      if (idx === citizenIndex) {
        const u = { ...v };
        if (type === 'iris') {
          u.irisVerified = verified;
        } else {
          u.fingerprintVerified = verified;
        }

        // If both verified, update final status
        if (u.irisVerified && u.fingerprintVerified) {
          u.verificationStatus = 'Verified' as const;
          u.verifiedAt = new Date().toISOString();
        }
        return u;
      }
      return v;
    });

    setVotersState(updatedVoters);
    localStorage.setItem('sb_voters', JSON.stringify(updatedVoters));

    const updatedCitizen = updatedVoters[citizenIndex];

    if (updatedCitizen.irisVerified && updatedCitizen.fingerprintVerified) {
      pushAuditLogInternal(`Dual biometric validation success: ${updatedCitizen.name}`, 'Success', 'VERIFICATION');
    } else {
      pushAuditLogInternal(`Biometric update [${type.toUpperCase()}]: ${verified ? 'Verified' : 'Unverified'} for ${updatedCitizen.name}`, 'Success', 'VERIFICATION');
    }

    return { success: true, citizen: updatedCitizen };
  };

  const castVote = async (candidateId: string) => {
    if (!activeVoterId) {
      return { success: false, message: 'Session session has expired.' };
    }

    const citizenIndex = voters.findIndex(v => v.id === activeVoterId);
    if (citizenIndex === -1) {
      return { success: false, message: 'Voter verification record not found.' };
    }

    const citizenObj = voters[citizenIndex];
    if (citizenObj.votingStatus === 'Voted') {
      return { success: false, message: 'Vote has already been securely logged.' };
    }

    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) {
      return { success: false, message: 'Selected candidate is invalid.' };
    }

    // Update Voter voting status
    const updatedVoters = voters.map((v, idx) => {
      if (idx === citizenIndex) {
        return {
          ...v,
          votingStatus: 'Voted' as const,
          votedAt: new Date().toISOString(),
          votedCandidateId: candidate.id
        };
      }
      return v;
    });

    setVotersState(updatedVoters);
    localStorage.setItem('sb_voters', JSON.stringify(updatedVoters));

    // Generate Transaction Hash
    const chars = '0123456789ABCDEF';
    let hexString = '';
    for (let i = 0; i < 16; i++) {
      hexString += chars[Math.floor(Math.random() * 16)];
    }
    const txId = `HASH_SEC_${hexString}`;

    setLatestTxId(txId);
    localStorage.setItem('sb_latest_tx_id', txId);

    // Record Vote Record list
    const newRecord: VoteRecord = {
      id: txId,
      hash: txId,
      candidateId: candidate.id,
      candidateName: candidate.name,
      partyName: candidate.partyName,
      timestamp: new Date().toISOString(),
      verificationStatus: 'Verified',
      voterId: activeVoterId
    };

    const updatedHistory = [newRecord, ...voteHistory];
    setVoteHistoryState(updatedHistory);
    localStorage.setItem('sb_vote_history', JSON.stringify(updatedHistory));
    localStorage.setItem('sb_total_votes_cast', updatedHistory.length.toString());

    pushAuditLogInternal(`Ballot securely sealed: Cryptographic Tx logged (${txId})`, 'Success', 'VOTE_CAST');

    return { success: true, txId };
  };

  // --- Admin Elector Operations ---
  const resetVoter = async (voterId: string) => {
    const index = voters.findIndex(v => v.id === voterId);
    if (index === -1) return;

    const hadVoted = voters[index].votingStatus === 'Voted';
    const candidateId = voters[index].votedCandidateId;

    const updatedVoters = voters.map((v, idx) => {
      if (idx === index) {
        return {
          ...v,
          votingStatus: 'Not Voted' as const,
          verificationStatus: 'Pending' as const,
          irisVerified: false,
          fingerprintVerified: false,
          aadhaarVerified: false,
          voterIdVerified: false,
          votedAt: undefined,
          verifiedAt: undefined,
          votedCandidateId: undefined
        };
      }
      return v;
    });

    setVotersState(updatedVoters);
    localStorage.setItem('sb_voters', JSON.stringify(updatedVoters));

    // Delete matching voting history records to deduct candidate votes
    let updatedHistory = voteHistory;
    const hasDirectMatch = voteHistory.some(h => h.voterId === voterId);
    if (hasDirectMatch) {
      updatedHistory = voteHistory.filter(h => h.voterId !== voterId);
    } else if (hadVoted && candidateId) {
      const idxHistory = voteHistory.findIndex(h => h.candidateId === candidateId);
      if (idxHistory !== -1) {
        const copy = [...voteHistory];
        copy.splice(idxHistory, 1);
        updatedHistory = copy;
      }
    }

    setVoteHistoryState(updatedHistory);
    localStorage.setItem('sb_vote_history', JSON.stringify(updatedHistory));
    localStorage.setItem('sb_total_votes_cast', updatedHistory.length.toString());

    if (activeVoterId === voterId) {
      setActiveVoterIdState('');
      localStorage.setItem('sb_active_voter_id', '');
    }

    // "Does not create audit log entry" as explicitly requested.
    window.dispatchEvent(new Event('storage'));
  };

  const removeVoter = async (voterId: string) => {
    const voter = voters.find(v => v.id === voterId);
    if (!voter) return;

    const hadVoted = voter.votingStatus === 'Voted';
    const candidateId = voter.votedCandidateId;

    const updatedVoters = voters.filter(v => v.id !== voterId);
    setVotersState(updatedVoters);
    localStorage.setItem('sb_voters', JSON.stringify(updatedVoters));

    let updatedHistory = voteHistory;
    const hasDirectMatch = voteHistory.some(h => h.voterId === voterId);
    if (hasDirectMatch) {
      updatedHistory = voteHistory.filter(h => h.voterId !== voterId);
    } else if (hadVoted && candidateId) {
      const idxHistory = voteHistory.findIndex(h => h.candidateId === candidateId);
      if (idxHistory !== -1) {
        const copy = [...voteHistory];
        copy.splice(idxHistory, 1);
        updatedHistory = copy;
      }
    }

    setVoteHistoryState(updatedHistory);
    localStorage.setItem('sb_vote_history', JSON.stringify(updatedHistory));
    localStorage.setItem('sb_total_votes_cast', updatedHistory.length.toString());

    if (activeVoterId === voterId) {
      setActiveVoterIdState('');
      localStorage.setItem('sb_active_voter_id', '');
    }

    pushAuditLogInternal('Elector removed by Chief Admin', 'Success', 'GENERAL');
    window.dispatchEvent(new Event('storage'));
  };

  const clearAllAuditLogs = async () => {
    setAuditLogsState([]);
    localStorage.setItem('sb_audit_logs', JSON.stringify([]));
    window.dispatchEvent(new Event('storage'));
  };

  const resetElectionSimulation = async () => {
    console.log("RESET STARTED");
    const appStateBefore = {
      voters,
      candidates,
      voteHistory,
      auditLogs,
      activeVoterId,
      latestTxId
    };
    console.log("STATE BEFORE RESET", appStateBefore);

    // Reset voters to default seed structure, but set all biometric and vote status fields to default / clean!
    const cleanVoters = SEED_VOTERS.map(v => ({
      ...v,
      votingStatus: 'Not Voted' as const,
      verificationStatus: 'Pending' as const,
      irisVerified: false,
      fingerprintVerified: false,
      aadhaarVerified: false,
      voterIdVerified: false,
      votedAt: undefined,
      verifiedAt: undefined,
      votedCandidateId: undefined
    }));

    // Filter out candidates added during the current session, keeping only original 4 default candidates
    const defaultCandidates = SEED_CANDIDATES;

    // Audit logs reset to default startup logs only, excluding any voting/verification logs
    const defaultStartupLogs: AuditLog[] = [
      {
        id: 'LOG-INIT-01',
        timestamp: new Date().toISOString(),
        officerName: 'System Core Engine',
        activity: 'SafeBallot Cryptographic Node Initialized',
        result: 'Success',
        ipAddress: '127.0.0.1',
        category: 'GENERAL'
      },
      {
        id: 'LOG-INIT-02',
        timestamp: new Date(Date.now() + 1000).toISOString(),
        officerName: 'System Core Engine',
        activity: 'Secure Electoral Database Sync Completed',
        result: 'Success',
        ipAddress: '127.0.0.1',
        category: 'GENERAL'
      },
      {
        id: 'LOG-INIT-03',
        timestamp: new Date(Date.now() + 2000).toISOString(),
        officerName: 'Chief Admin (Election Commissioner Panel)',
        activity: 'Centralized Audit Logs Channel Synchronized',
        result: 'Success',
        ipAddress: '192.168.1.1',
        category: 'LOGIN'
      }
    ];

    localStorage.setItem('sb_voters', JSON.stringify(cleanVoters));
    localStorage.setItem('sb_candidates', JSON.stringify(defaultCandidates));
    localStorage.setItem('sb_audit_logs', JSON.stringify(defaultStartupLogs));
    localStorage.setItem('sb_vote_history', JSON.stringify([]));
    localStorage.setItem('sb_total_votes_cast', '0');
    localStorage.setItem('sb_active_voter_id', '');
    localStorage.setItem('sb_latest_tx_id', '');

    setVotersState(cleanVoters);
    setCandidatesState(defaultCandidates);
    setVoteHistoryState([]);
    setAuditLogsState(defaultStartupLogs);
    setActiveVoterIdState('');
    setLatestTxId('');

    const appStateAfter = {
      voters: cleanVoters,
      candidates: defaultCandidates,
      voteHistory: [],
      auditLogs: defaultStartupLogs,
      activeVoterId: '',
      latestTxId: ''
    };
    console.log("STATE AFTER RESET", appStateAfter);
    
    console.log("Election simulation fully reset");
    window.dispatchEvent(new Event('storage'));
  };

  // --- Admin Candidate CRUD ---
  const addCandidate = async (candidateData: Omit<Candidate, 'id'>) => {
    const rawPhoto = resolveDriveUrl(candidateData.photo);
    const newCandidate: Candidate = {
      id: `CAND-${Math.floor(100 + Math.random() * 900)}`,
      ...candidateData,
      photo: rawPhoto
    };

    const updated = [...candidates, newCandidate];
    setCandidatesState(updated);
    localStorage.setItem('sb_candidates', JSON.stringify(updated));

    pushAuditLogInternal(`Admin: Candidate added (${newCandidate.name} - ${newCandidate.partyName})`, 'Success', 'CANDIDATE_CREATED');
    
    console.log("Candidate added:", newCandidate.id);
    window.dispatchEvent(new Event('storage'));
  };

  const editCandidate = async (candidate: Candidate) => {
    const rawPhoto = resolveDriveUrl(candidate.photo);
    const updatedCandidate = { ...candidate, photo: rawPhoto };

    const updated = candidates.map(c => c.id === candidate.id ? updatedCandidate : c);
    setCandidatesState(updated);
    localStorage.setItem('sb_candidates', JSON.stringify(updated));

    pushAuditLogInternal(`Admin: Candidate details updated for ${candidate.name}`, 'Success', 'CANDIDATE_UPDATED');
    window.dispatchEvent(new Event('storage'));
  };

  const deleteCandidate = async (id: string, name: string) => {
    const updated = candidates.filter(c => c.id !== id);
    setCandidatesState(updated);
    localStorage.setItem('sb_candidates', JSON.stringify(updated));

    // Push the audit log entry as required
    pushAuditLogInternal(`Candidate ${name} removed by Chief Admin`, 'Warning', 'CANDIDATE_DELETED');

    console.log("Candidate deleted:", id);
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <ElectionContext.Provider
      value={{
        voters,
        candidates,
        voteHistory,
        auditLogs,
        activeVoterId,
        activeVoter,
        currentOfficer,
        stats,
        latestTxId,
        loginOfficer,
        logoutOfficer,
        verifyCitizen,
        updateBiometricStatus,
        castVote,
        resetVoter,
        removeVoter,
        clearAllAuditLogs,
        resetElectionSimulation,
        addCandidate,
        editCandidate,
        deleteCandidate
      }}
    >
      {children}
    </ElectionContext.Provider>
  );
}
