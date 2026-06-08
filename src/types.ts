export interface Voter {
  id: string; // Voter ID
  name: string;
  aadhaar: string; // 12 digits
  voterId: string; // Format like ABC1234567
  photo: string;
  constituency: string;
  verificationStatus: 'Pending' | 'Verified' | 'Failed';
  votingStatus: 'Not Voted' | 'Voted';
  verifiedAt?: string;
  votedAt?: string;
  irisVerified: boolean;
  fingerprintVerified: boolean;
  aadhaarVerified: boolean;
  voterIdVerified: boolean;
  votedCandidateId?: string;
}

export interface Candidate {
  id: string;
  name: string;
  partyName: string;
  partySymbol: string; // Icon or emoji or symbol path
  photo: string;
  constituency: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  officerName: string;
  activity: string;
  result: 'Success' | 'Failure' | 'Warning';
  ipAddress: string;
  category?: 'LOGIN' | 'LOGOUT' | 'VERIFICATION' | 'VOTE_CAST' | 'RESET_ELECTOR' | 'CANDIDATE_CREATED' | 'CANDIDATE_UPDATED' | 'CANDIDATE_DELETED' | 'GENERAL';
}

export interface ElectionOfficer {
  id: string;
  name: string;
  role: 'Officer' | 'Admin';
}

export interface VoteRecord {
  id: string;
  hash: string;
  candidateId: string;
  candidateName: string;
  partyName: string;
  timestamp: string;
  verificationStatus: 'Verified' | 'Pending' | 'Failed';
  voterId?: string;
}
