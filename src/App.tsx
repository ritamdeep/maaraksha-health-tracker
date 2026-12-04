import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AppProvider } from './context/AppContext';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AshaTeamPage } from './pages/AshaTeamPage';
import { MapPage } from './pages/MapPage';
import { MotherDetailPage } from './pages/MotherDetailPage';
import { MothersPage } from './pages/MothersPage';
import { OverviewPage } from './pages/OverviewPage';
import { ReferralsPage } from './pages/ReferralsPage';
import { SystemPage } from './pages/SystemPage';

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/mothers" element={<MothersPage />} />
            <Route path="/mothers/:id" element={<MotherDetailPage />} />
            <Route path="/referrals" element={<ReferralsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/asha-team" element={<AshaTeamPage />} />
            <Route path="/system" element={<SystemPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
