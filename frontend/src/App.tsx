import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import WorkspacePage from './pages/WorkspacePage';
import AuthCallbackPage from './pages/AuthCallbackPage';
import GuestGate from './GuestGate';

// Demo build: no sign-up, no login. Opening the site drops you straight into
// your own empty workspace — GuestGate creates the throwaway account for you.
function App() {
  return (
    <Router>
      <Routes>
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
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
