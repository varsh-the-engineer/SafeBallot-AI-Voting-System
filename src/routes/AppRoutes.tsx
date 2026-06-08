import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DialogToastProvider } from '../components/DialogToastProvider';
import { ElectionProvider } from '../context/ElectionContext';

// Import Global Layout Components
import Navbar from '../components/Navbar';
import ProtectedRoute from '../components/ProtectedRoute';

// Import All Individual Routing Screens
import Login from '../pages/Login';
import Verification from '../pages/Verification';
import Fingerprint from '../pages/Fingerprint';
import Success from '../pages/Success';
import Voting from '../pages/Voting';
import ThankYou from '../pages/ThankYou';

import AdminLogin from '../pages/AdminLogin';
import Dashboard from '../pages/Dashboard';
import AuditLogs from '../pages/AuditLogs';
import Voters from '../pages/Voters';
import Candidates from '../pages/Candidates';
import Results from '../pages/Results';

// Unified Layout wrapper to include the persistent Security Navbar
function Layouter({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <DialogToastProvider>
      <ElectionProvider>
        <BrowserRouter>
        <Routes>
        
        {/* ========================================================
            ELECTION OFFICERS SUB-SYSTEM (PUBLIC PORTAL & VERIFICATION FLOWS)
            ======================================================== */}
        
        {/* Page 1: Login.jsx */}
        <Route path="/" element={<Login />} />
        
        {/* Page 2: Verification.jsx */}
        <Route path="/verification" element={
          <ProtectedRoute requireRole="Officer">
            <Layouter>
              <Verification />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 3: Fingerprint.jsx */}
        <Route path="/fingerprint" element={
          <ProtectedRoute requireRole="Officer">
            <Layouter>
              <Fingerprint />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 4: Success.jsx */}
        <Route path="/success" element={
          <ProtectedRoute requireRole="Officer">
            <Layouter>
              <Success />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 5: Voting.jsx */}
        <Route path="/voting" element={
          <ProtectedRoute requireRole="Officer">
            <Layouter>
              <Voting />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 6: ThankYou.jsx */}
        <Route path="/thankyou" element={
          <ProtectedRoute requireRole="Officer">
            <Layouter>
              <ThankYou />
            </Layouter>
          </ProtectedRoute>
        } />

        {/* ========================================================
            ADMINISTRATIVE COUNCIL SUB-SYSTEM (REGISTRY & TELEMETRY CONTROLS)
            ======================================================== */}
        
        {/* Page 7: AdminLogin.jsx */}
        <Route path="/admin-login" element={<AdminLogin />} />
        
        {/* Page 8: Dashboard.jsx */}
        <Route path="/dashboard" element={
          <ProtectedRoute requireRole="Admin">
            <Layouter>
              <Dashboard />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 9: AuditLogs.jsx */}
        <Route path="/audit-logs" element={
          <ProtectedRoute requireRole="Admin">
            <Layouter>
              <AuditLogs />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 10: Voters.jsx */}
        <Route path="/voters" element={
          <ProtectedRoute requireRole="Admin">
            <Layouter>
              <Voters />
            </Layouter>
          </ProtectedRoute>
        } />
        
        {/* Page 11: Candidates.jsx */}
        <Route path="/candidates" element={
          <ProtectedRoute requireRole="Admin">
            <Layouter>
              <Candidates />
            </Layouter>
          </ProtectedRoute>
        } />

        {/* Page 12: Results.tsx */}
        <Route path="/results" element={
          <ProtectedRoute requireRole="Admin">
            <Layouter>
              <Results />
            </Layouter>
          </ProtectedRoute>
        } />

        {/* Catcher fallback redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  </ElectionProvider>
</DialogToastProvider>
  );
}
