import { Route, Routes } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { ThankYouPage } from './pages/ThankYouPage';
import { WaitlistPage } from './pages/WaitlistPage';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/waitlist" element={<WaitlistPage />} />
      <Route path="/obrigado" element={<ThankYouPage />} />
    </Routes>
  );
}
