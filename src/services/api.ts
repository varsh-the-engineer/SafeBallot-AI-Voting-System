import axios from 'axios';
import { Voter, Candidate, AuditLog, VoteRecord } from '../types';

// Retrieve Helper functions
export const getVoters = (): Voter[] => JSON.parse(localStorage.getItem('sb_voters') || '[]');
export const saveVoters = (voters: Voter[]) => {
  localStorage.setItem('sb_voters', JSON.stringify(voters));
  window.dispatchEvent(new Event('storage'));
};

export const getVoteHistory = (): VoteRecord[] => JSON.parse(localStorage.getItem('sb_vote_history') || '[]');
export const saveVoteHistory = (votes: VoteRecord[]) => {
  localStorage.setItem('sb_vote_history', JSON.stringify(votes));
  localStorage.setItem('sb_total_votes_cast', votes.length.toString());
  window.dispatchEvent(new Event('storage'));
};

// Helper to initialize Local Storage
const initStorage = () => {
  // Clear old storage version with only 5 voters to migrate cleanly
  try {
    const existingVoters = localStorage.getItem('sb_voters');
    if (existingVoters) {
      const parsed = JSON.parse(existingVoters);
      if (parsed.length <= 5) {
        localStorage.removeItem('sb_voters');
        localStorage.removeItem('sb_vote_history');
        localStorage.removeItem('sb_total_votes_cast');
      }
    }
  } catch (e) {
    console.error('Error migrating old storage:', e);
  }

  // Mock Voters
  if (!localStorage.getItem('sb_voters')) {
    const initialVoters: Voter[] = [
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
    localStorage.setItem('sb_voters', JSON.stringify(initialVoters));
  }

  // Mock Candidates
  if (!localStorage.getItem('sb_candidates')) {
    const initialCandidates: Candidate[] = [
      {
        id: 'CAND-01',
        name: 'Narendra Modi',
        partyName: 'Bharatiya Janata Party (BJP)',
        partySymbol: '🪷',
        photo: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=150&q=80', // Politician illustration proxy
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
    localStorage.setItem('sb_candidates', JSON.stringify(initialCandidates));
  } else {
    // Migration: Update photo for existing clients to guarantee Arvind Kejriwal has the correct male portrait
    try {
      const stored = localStorage.getItem('sb_candidates');
      if (stored) {
        const parsed = JSON.parse(stored);
        let updatedNecessary = false;
        const updated = parsed.map((c: any) => {
          if (c.id === 'CAND-03' || (c.name && c.name.toLowerCase().includes('arvind'))) {
            if (c.photo !== 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150&q=80') {
              updatedNecessary = true;
              return { ...c, photo: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=150&q=80' };
            }
          }
          return c;
        });
        if (updatedNecessary) {
          localStorage.setItem('sb_candidates', JSON.stringify(updated));
        }
      }
    } catch (e) {
      console.error('Error migrating Arvind Kejriwal photo:', e);
    }
  }

  // Mock Audit Logs
  if (!localStorage.getItem('sb_audit_logs')) {
    const initialLogs: AuditLog[] = [
      {
        id: 'LOG-01',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        officerName: 'Sanjay Sharma (ID: OFF-901)',
        activity: 'Officer Login',
        result: 'Success',
        ipAddress: '192.168.1.14',
      },
      {
        id: 'LOG-02',
        timestamp: new Date(Date.now() - 5400000).toISOString(),
        officerName: 'Sanjay Sharma (ID: OFF-901)',
        activity: 'Citizen Verification Initialized',
        result: 'Success',
        ipAddress: '192.168.1.14',
      },
      {
        id: 'LOG-03',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        officerName: 'Sanjay Sharma (ID: OFF-901)',
        activity: 'Iris Verification Completed (Citizen: Arjun Singh)',
        result: 'Success',
        ipAddress: '192.168.1.14',
      },
      {
        id: 'LOG-04',
        timestamp: new Date(Date.now() - 3500000).toISOString(),
        officerName: 'Sanjay Sharma (ID: OFF-901)',
        activity: 'Fingerprint Verification Completed',
        result: 'Success',
        ipAddress: '192.168.1.14',
      },
      {
        id: 'LOG-05',
        timestamp: new Date(Date.now() - 3000000).toISOString(),
        officerName: 'System Core Engine',
        activity: 'Secure Session Completed & Encrypted Vote Cast (VOT-05)',
        result: 'Success',
        ipAddress: '127.0.0.1',
      }
    ];
    localStorage.setItem('sb_audit_logs', JSON.stringify(initialLogs));
  }

  // Vote History Seeding - dynamically sync with active voted electors to have zero hardcoding
  if (!localStorage.getItem('sb_vote_history')) {
    const voters = JSON.parse(localStorage.getItem('sb_voters') || '[]');
    const candidates = JSON.parse(localStorage.getItem('sb_candidates') || '[]');
    const votedVoters = voters.filter((v: any) => v.votingStatus === 'Voted' && v.votedCandidateId);

    const initialVotes: VoteRecord[] = votedVoters.map((v: any) => {
      const cand = candidates.find((c: any) => c.id === v.votedCandidateId) || { name: 'Unknown Candidate', partyName: 'Unknown Party' };
      const txId = `HASH_SEC_${v.id}_${Math.floor(1000 + Math.random() * 9000)}`;
      return {
        id: txId,
        hash: txId,
        candidateId: v.votedCandidateId,
        candidateName: cand.name,
        partyName: cand.partyName,
        timestamp: v.votedAt || new Date().toISOString(),
        verificationStatus: 'Verified',
        voterId: v.id
      };
    });

    localStorage.setItem('sb_vote_history', JSON.stringify(initialVotes));
    localStorage.setItem('sb_total_votes_cast', initialVotes.length.toString());
  }

  // Officer session & Admin session
  if (!localStorage.getItem('sb_active_voter_id')) {
    localStorage.setItem('sb_active_voter_id', '');
  }
};

initStorage();

// Resolve Google Drive sharing links to display direct image thumbnails securely
export const resolveDriveUrl = (url: string): string => {
  if (!url) return url;
  const trimmedUrl = url.trim();
  
  // Only proceed if it is a Google Drive or Google Docs URL
  if (!trimmedUrl.includes('drive.google.com') && !trimmedUrl.includes('docs.google.com')) {
    return trimmedUrl;
  }
  
  let fileId = '';
  // 1. Match standard file view: /file/d/FILE_ID/view...
  const fileDMatch = trimmedUrl.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileDMatch && fileDMatch[1]) {
    fileId = fileDMatch[1];
  } else {
    // 2. Match open queries: ?id=FILE_ID or &id=FILE_ID
    const idParamMatch = trimmedUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (idParamMatch && idParamMatch[1]) {
      fileId = idParamMatch[1];
    }
  }

  if (fileId) {
    // The Google Drive thumbnail service bypasses access limits, iframe restrictions, and cookies beautifully
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w600`;
  }
  
  return trimmedUrl;
};

export const getCandidates = (): Candidate[] => {
  const list: Candidate[] = JSON.parse(localStorage.getItem('sb_candidates') || '[]');
  return list.map(c => ({
    ...c,
    photo: resolveDriveUrl(c.photo)
  }));
};

export const saveCandidates = (candidates: Candidate[]) => {
  const resolved = candidates.map(c => ({
    ...c,
    photo: resolveDriveUrl(c.photo)
  }));
  localStorage.setItem('sb_candidates', JSON.stringify(resolved));
};

export const getAuditLogs = (): AuditLog[] => {
  const list: AuditLog[] = JSON.parse(localStorage.getItem('sb_audit_logs') || '[]');
  return list.map(log => {
    if (log.category) return log;
    const actLower = log.activity.toLowerCase();
    let cat: AuditLog['category'] = 'GENERAL';
    if (actLower.includes('login')) {
      cat = 'LOGIN';
    } else if (actLower.includes('logout')) {
      cat = 'LOGOUT';
    } else if (actLower.includes('reset elector') || actLower.includes('elector reset')) {
      cat = 'RESET_ELECTOR';
    } else if (actLower.includes('candidate added') || actLower.includes('candidate created') || actLower.includes('added (')) {
      cat = 'CANDIDATE_CREATED';
    } else if (actLower.includes('candidate details updated') || actLower.includes('candidate updated') || actLower.includes('details updated')) {
      cat = 'CANDIDATE_UPDATED';
    } else if (actLower.includes('candidate removed') || actLower.includes('candidate deleted') || actLower.includes('removed (id')) {
      cat = 'CANDIDATE_DELETED';
    } else if (actLower.includes('ballot securely sealed') || actLower.includes('vote cast') || actLower.includes('encrypted vote cast')) {
      cat = 'VOTE_CAST';
    } else if (actLower.includes('verification') || actLower.includes('verified') || actLower.includes('biometric') || actLower.includes('iris') || actLower.includes('fingerprint') || actLower.includes('integrity check')) {
      cat = 'VERIFICATION';
    }
    return { ...log, category: cat };
  });
};

export const saveAuditLogs = (logs: AuditLog[]) => {
  localStorage.setItem('sb_audit_logs', JSON.stringify(logs));
  window.dispatchEvent(new Event('storage'));
};

export const pushAuditLog = (activity: string, result: 'Success' | 'Failure' | 'Warning', officerName?: string, category?: AuditLog['category']) => {
  const logs = getAuditLogs();
  const currentOfficer = localStorage.getItem('sb_officer_name') || 'Sanjay Sharma (OFF-901)';
  
  let finalCategory = category;
  if (!finalCategory) {
    const actLower = activity.toLowerCase();
    if (actLower.includes('login')) {
      finalCategory = 'LOGIN';
    } else if (actLower.includes('logout')) {
      finalCategory = 'LOGOUT';
    } else if (actLower.includes('reset elector') || actLower.includes('elector reset')) {
      finalCategory = 'RESET_ELECTOR';
    } else if (actLower.includes('candidate added') || actLower.includes('candidate created') || actLower.includes('added (')) {
      finalCategory = 'CANDIDATE_CREATED';
    } else if (actLower.includes('candidate details updated') || actLower.includes('candidate updated') || actLower.includes('details updated')) {
      finalCategory = 'CANDIDATE_UPDATED';
    } else if (actLower.includes('candidate removed') || actLower.includes('candidate deleted') || actLower.includes('removed (id')) {
      finalCategory = 'CANDIDATE_DELETED';
    } else if (actLower.includes('ballot securely sealed') || actLower.includes('vote cast') || actLower.includes('encrypted vote cast')) {
      finalCategory = 'VOTE_CAST';
    } else if (actLower.includes('verification') || actLower.includes('verified') || actLower.includes('biometric') || actLower.includes('iris') || actLower.includes('fingerprint') || actLower.includes('integrity check')) {
      finalCategory = 'VERIFICATION';
    } else {
      finalCategory = 'GENERAL';
    }
  }

  const newLog: AuditLog = {
    id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toISOString(),
    officerName: officerName || currentOfficer,
    activity,
    result,
    ipAddress: `${Math.floor(192)}.${Math.floor(168)}.${Math.floor(Math.random() * 5)}.${Math.floor(10 + Math.random() * 200)}`,
    category: finalCategory,
  };
  localStorage.setItem('sb_audit_logs', JSON.stringify([newLog, ...logs]));
};

// Simulated latency standard wrapper to mock Axios HTTP request behaviour
const simulateNetwork = <T>(data: T, shouldSucceed = true, delay = 600): Promise<{ data: T }> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldSucceed) {
        resolve({ data });
      } else {
        reject(new Error('Network operation failed'));
      }
    }, delay);
  });
};

export const api = {
  // Officers Authentication
  loginOfficer: (officerId: string, passcode: string) => {
    if (!officerId || !passcode) {
      return simulateNetwork({ success: false, message: 'All fields are required.' }, false);
    }
    const adminMode = officerId.toLowerCase() === 'admin' || officerId.toLowerCase() === 'admin123';
    
    // Simple validation rules
    localStorage.setItem('sb_officer_id', officerId);
    localStorage.setItem('sb_officer_name', adminMode ? 'Chief Admin (Election Commissioner Panel)' : `Election Officer (ID: ${officerId})`);
    localStorage.setItem('sb_role', adminMode ? 'Admin' : 'Officer');
    
    pushAuditLog('Session login completed via Portal', 'Success', adminMode ? 'Chief Admin' : `Officer: ${officerId}`);
    return simulateNetwork({ 
      success: true, 
      officer: { id: officerId, name: adminMode ? 'Chief Admin' : 'Officer', role: adminMode ? 'Admin' : 'Officer' } 
    });
  },

  getCurrentOfficer: () => {
    const id = localStorage.getItem('sb_officer_id');
    const name = localStorage.getItem('sb_officer_name');
    const role = localStorage.getItem('sb_role');
    if (!id) return null;
    return { id, name, role };
  },

  logoutOfficer: () => {
    const currentName = localStorage.getItem('sb_officer_name') || 'Officer';
    pushAuditLog('Session logout triggered', 'Success', currentName);
    localStorage.removeItem('sb_officer_id');
    localStorage.removeItem('sb_officer_name');
    localStorage.removeItem('sb_role');
    localStorage.removeItem('sb_active_voter_id');
    return Promise.resolve();
  },

  // Citizen Identification Check (Aadhaar & Voter ID)
  verifyCitizen: (aadhaar: string, voterId: string) => {
    const voters = getVoters();
    const citizen = voters.find(
      v => v.aadhaar === aadhaar.replace(/\s/g, '') && v.voterId.toUpperCase() === voterId.toUpperCase().trim()
    );

    if (!citizen) {
      pushAuditLog(`Validation failed for Aadhaar ${aadhaar.slice(0,4)}... / Voter ID: ${voterId}`, 'Failure');
      return simulateNetwork({ success: false, message: 'Citizen credentials do not match active electoral registry.' });
    }

    if (citizen.votingStatus === 'Voted') {
      pushAuditLog(`Double voting attempt blocked for Citizen Name: ${citizen.name}`, 'Warning');
      return simulateNetwork({ success: false, message: 'This citizen has already cast their vote.' });
    }

    // Set updated status
    citizen.aadhaarVerified = true;
    citizen.voterIdVerified = true;
    citizen.verificationStatus = 'Pending';
    saveVoters(voters);

    localStorage.setItem('sb_active_voter_id', citizen.id);
    pushAuditLog(`Citizen database integrity cleared: ${citizen.name} (${citizen.voterId})`, 'Success');
    
    return simulateNetwork({ success: true, citizen });
  },

  getActiveCitizen: () => {
    const activeId = localStorage.getItem('sb_active_voter_id');
    if (!activeId) return null;
    const voters = getVoters();
    return voters.find(v => v.id === activeId) || null;
  },

  // Simulated biometric verification
  updateBiometricStatus: (type: 'iris' | 'fingerprint', verified: boolean) => {
    const activeId = localStorage.getItem('sb_active_voter_id');
    if (!activeId) return simulateNetwork({ success: false, message: 'No active verification session.' });

    const voters = getVoters();
    const citizenIdx = voters.findIndex(v => v.id === activeId);
    
    if (citizenIdx === -1) return simulateNetwork({ success: false, message: 'Citizen not found.' });

    if (type === 'iris') {
      voters[citizenIdx].irisVerified = verified;
    } else {
      voters[citizenIdx].fingerprintVerified = verified;
    }

    // If both verified, update final status
    if (voters[citizenIdx].irisVerified && voters[citizenIdx].fingerprintVerified) {
      voters[citizenIdx].verificationStatus = 'Verified';
      voters[citizenIdx].verifiedAt = new Date().toISOString();
      pushAuditLog(`Dual biometric validation success: ${voters[citizenIdx].name}`, 'Success');
    } else {
      pushAuditLog(`Biometric update [${type.toUpperCase()}]: ${verified ? 'Verified' : 'Unverified'} for ${voters[citizenIdx].name}`, 'Success');
    }

    saveVoters(voters);
    return simulateNetwork({ success: true, citizen: voters[citizenIdx] });
  },

  // Cast vote
  castVote: (candidateId: string) => {
    const activeId = localStorage.getItem('sb_active_voter_id');
    if (!activeId) return simulateNetwork({ success: false, message: 'Session session has expired.' });

    const voters = getVoters();
    const citizenIdx = voters.findIndex(v => v.id === activeId);

    if (citizenIdx === -1) return simulateNetwork({ success: false, message: 'Voter verification record not found.' });

    if (voters[citizenIdx].votingStatus === 'Voted') {
      return simulateNetwork({ success: false, message: 'Vote has already been securely logged.' });
    }

    const candidates = getCandidates();
    const candidate = candidates.find(c => c.id === candidateId);
    
    if (!candidate) return simulateNetwork({ success: false, message: 'Selected candidate is invalid.' });

    // Mark voted state
    voters[citizenIdx].votingStatus = 'Voted';
    voters[citizenIdx].votedAt = new Date().toISOString();
    voters[citizenIdx].votedCandidateId = candidate.id;
    saveVoters(voters);

    // Generate transaction hash matching HASH_SEC_8F14E45FCEEA167A format
    const genVoteHash = () => {
      const chars = '0123456789ABCDEF';
      let hexString = '';
      for (let i = 0; i < 16; i++) {
        hexString += chars[Math.floor(Math.random() * 16)];
      }
      return `HASH_SEC_${hexString}`;
    };
    const txId = genVoteHash();
    localStorage.setItem('sb_latest_tx_id', txId);

    // Record to vote history
    const history = getVoteHistory();
    const newRecord: VoteRecord = {
      id: txId,
      hash: txId,
      candidateId: candidate.id,
      candidateName: candidate.name,
      partyName: candidate.partyName,
      timestamp: new Date().toISOString(),
      verificationStatus: 'Verified',
      voterId: activeId,
    };
    history.unshift(newRecord);
    saveVoteHistory(history);

    // Store in Audit Logs using the new hash
    pushAuditLog(`Ballot securely sealed: Cryptographic Tx logged (${txId})`, 'Success', undefined, 'VOTE_CAST');
    return simulateNetwork({ success: true, txId });
  },

  // Reset elector record and session
  resetVoter: (voterId: string) => {
    const voters = getVoters();
    const index = voters.findIndex(v => v.id === voterId);
    if (index !== -1) {
      const voter = voters[index];
      const hadVoted = voter.votingStatus === 'Voted';
      const candidateId = voter.votedCandidateId;

      voters[index].votingStatus = 'Not Voted';
      voters[index].verificationStatus = 'Pending';
      voters[index].irisVerified = false;
      voters[index].fingerprintVerified = false;
      voters[index].aadhaarVerified = false;
      voters[index].voterIdVerified = false;
      voters[index].votedAt = undefined;
      voters[index].verifiedAt = undefined;
      voters[index].votedCandidateId = undefined;
      saveVoters(voters);

      // Decrement candidate vote count if voter had voted
      const history = getVoteHistory();
      let updatedHistory = history;
      
      const hasDirectVoterMatch = history.some(v => v.voterId === voterId);
      if (hasDirectVoterMatch) {
        updatedHistory = history.filter(v => v.voterId !== voterId);
      } else if (hadVoted && candidateId) {
        const voteIndex = history.findIndex(v => v.candidateId === candidateId);
        if (voteIndex !== -1) {
          history.splice(voteIndex, 1);
          updatedHistory = history;
        }
      }
      
      saveVoteHistory(updatedHistory);

      // Reset Active session if this voter was currently authenticated
      if (localStorage.getItem('sb_active_voter_id') === voterId) {
        localStorage.setItem('sb_active_voter_id', '');
      }

      // No audit log pushed for voter reset as requested: "does not Create audit log entry"
      return simulateNetwork({ success: true, voter: voters[index] });
    }
    return simulateNetwork({ success: false, message: 'Citizen not found.' });
  },

  removeVoter: (voterId: string) => {
    const voters = getVoters();
    const index = voters.findIndex(v => v.id === voterId);
    if (index !== -1) {
      const voter = voters[index];
      const hadVoted = voter.votingStatus === 'Voted';
      const candidateId = voter.votedCandidateId;

      const updatedVoters = voters.filter(v => v.id !== voterId);
      saveVoters(updatedVoters);

      const history = getVoteHistory();
      let updatedHistory = history;
      const hasDirectVoterMatch = history.some(v => v.voterId === voterId);
      if (hasDirectVoterMatch) {
        updatedHistory = history.filter(v => v.voterId !== voterId);
      } else if (hadVoted && candidateId) {
        const voteIndex = history.findIndex(v => v.candidateId === candidateId);
        if (voteIndex !== -1) {
          history.splice(voteIndex, 1);
          updatedHistory = history;
        }
      }
      saveVoteHistory(updatedHistory);

      if (localStorage.getItem('sb_active_voter_id') === voterId) {
        localStorage.setItem('sb_active_voter_id', '');
      }

      pushAuditLog('Elector removed by Chief Admin', 'Success', undefined, 'GENERAL');
      return simulateNetwork({ success: true });
    }
    return simulateNetwork({ success: false, message: 'Citizen not found.' });
  },

  clearAllAuditLogs: () => {
    saveAuditLogs([]);
    return simulateNetwork({ success: true });
  },

  resetElectionSimulation: () => {
    localStorage.removeItem('sb_voters');
    localStorage.removeItem('sb_candidates');
    localStorage.removeItem('sb_audit_logs');
    localStorage.removeItem('sb_vote_history');
    localStorage.removeItem('sb_total_votes_cast');
    localStorage.removeItem('sb_active_voter_id');
    localStorage.removeItem('sb_latest_tx_id');
    initStorage();
    window.dispatchEvent(new Event('storage'));
    return simulateNetwork({ success: true });
  },

  // Admin Candidate CRUD
  addCandidate: (candidateData: Omit<Candidate, 'id'>) => {
    const candidates = getCandidates();
    const newCandidate: Candidate = {
      id: `CAND-${Math.floor(100 + Math.random() * 900)}`,
      ...candidateData,
    };
    const updated = [...candidates, newCandidate];
    saveCandidates(updated);
    pushAuditLog(`Admin: Candidate added (${newCandidate.name} - ${newCandidate.partyName})`, 'Success');
    return simulateNetwork({ success: true, candidate: newCandidate });
  },

  editCandidate: (candidate: Candidate) => {
    const candidates = getCandidates();
    const index = candidates.findIndex(c => c.id === candidate.id);
    if (index !== -1) {
      candidates[index] = candidate;
      saveCandidates(candidates);
      pushAuditLog(`Admin: Candidate details updated for ${candidate.name}`, 'Success');
      return simulateNetwork({ success: true, candidate });
    }
    return simulateNetwork({ success: false, message: 'Candidate not found' });
  },

  deleteCandidate: (id: string) => {
    const candidates = getCandidates();
    const filtered = candidates.filter(c => c.id !== id);
    saveCandidates(filtered);
    pushAuditLog(`Admin: Candidate removed (ID: ${id})`, 'Warning');
    return simulateNetwork({ success: true });
  },

  // Admin Dashboard Statistics
  getDashboardStats: () => {
    const voters = getVoters();
    const totalRegistered = voters.length;
    const verifiedCount = voters.filter(v => v.verificationStatus === 'Verified').length;
    const pendingCount = voters.filter(v => v.verificationStatus === 'Pending').length;
    const totalVotesCast = voters.filter(v => v.votingStatus === 'Voted').length;
    
    // Dynamic Aadhaar/biometric verification integrity rate & Turnout
    const turnoutPercentage = totalRegistered > 0 ? parseFloat(((totalVotesCast / totalRegistered) * 100).toFixed(1)) : 0.0;
    const activeStations = totalRegistered > 0 ? Array.from(new Set(voters.map(v => v.constituency))).length : 0;

    // Distribution metrics for simple visualization
    const votersStats = {
      registered: totalRegistered,
      cast: totalVotesCast,
      verified: verifiedCount,
      pending: pendingCount,
      rate: turnoutPercentage,
      stations: activeStations,
    };

    return simulateNetwork({
      stats: votersStats,
      recentLogs: getAuditLogs().slice(0, 5),
    });
  },

  getCandidates: () => {
    return getCandidates();
  },

  getVoters: () => {
    return getVoters();
  }
};
