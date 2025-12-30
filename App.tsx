
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Committees from './pages/Committees';
import Calendar from './pages/Calendar';
import Administration from './pages/Administration';
import Legislation from './pages/Legislation';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/committees" element={<Committees />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/administration" element={<Administration />} />
          <Route path="/legislation" element={<Legislation />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
