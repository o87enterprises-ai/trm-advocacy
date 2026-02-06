import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { ClientPortal } from './pages/ClientPortal';
import { Messaging } from './pages/Messaging';
import { AdminDashboard } from './pages/AdminDashboard';
import { DocumentManager } from './pages/DocumentManager';
import { Pricing } from './pages/Pricing';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<Pricing />} />

        {/* Client Portal Routes */}
        <Route path="/dashboard" element={<ClientPortal />} />
        <Route path="/messages" element={<Messaging />} />
        <Route path="/documents" element={<DocumentManager />} />

        {/* Internal Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
