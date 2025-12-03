import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Missions from './pages/Missions';
import Notifications from './pages/Notifications';
import PointsDetail from './pages/PointsDetail';
import More from './pages/More';
import Wallet from './pages/Wallet';
import RewardsCatalog from './pages/RewardsCatalog';
import RewardDetail from './pages/RewardDetail';
import Movements from './pages/Movements';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Terms from './pages/Terms';
import About from './pages/About';
import BottomNav from './components/BottomNav';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="max-w-md mx-auto h-[100dvh] bg-gray-50 relative shadow-2xl flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto no-scrollbar relative bg-gray-50">
        {children}
      </div>
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/missions" element={<Missions />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/points/success" element={<PointsDetail />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/rewards" element={<RewardsCatalog />} />
          <Route path="/rewards/:id" element={<RewardDetail />} />
          <Route path="/history" element={<Movements />} />
          <Route path="/more" element={<More />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;