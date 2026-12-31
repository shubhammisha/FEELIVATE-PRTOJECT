import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import GuestGate from './GuestGate';

// Demo build: no sign-up, no login. The landing page is the front door and
// every call to action walks straight into the workspace, where GuestGate
// quietly creates a throwaway account for this browser.
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route
          path="/app"
          element={
            <GuestGate>
              <WorkspacePage />
            </GuestGate>
          }
        />
        <Route path="/auth-callback" element={<AuthCallbackPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
