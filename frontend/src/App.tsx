import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Topology from './pages/Topology';
import Security from './pages/Security';
import PacketAnalysis from './pages/PacketAnalysis';
import Simulation from './pages/Simulation';
import Monitoring from './pages/Monitoring';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="topology" element={<Topology />} />
          <Route path="security" element={<Security />} />
          <Route path="packets" element={<PacketAnalysis />} />
          <Route path="simulation" element={<Simulation />} />
          <Route path="monitoring" element={<Monitoring />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
