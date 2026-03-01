import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RoboticsPage from './pages/RoboticsPage';
import Interactive from './pages/Interactive';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import StarField from './components/StarField';
import { useEffect } from 'react';
import './index.css';

// Component to handle scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <StarField />
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/robotics" element={<RoboticsPage />} />
            <Route path="/interactive" element={<Interactive />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <footer style={{ padding: '2rem', textAlign: 'center', color: '#555', borderTop: '1px solid #111' }}>
          <p>&copy; 2026 Quantum Spark Labs. All systems nominal.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App;
