import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Standings from './pages/Standings';
import TeamProfile from './pages/TeamProfile';
import Schedule from './pages/Schedule';
import Register from './pages/Register';
import Admin from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/standings" element={<Standings />} />
        <Route path="/team/:id"  element={<TeamProfile />} />
        <Route path="/schedule"  element={<Schedule />} />
        <Route path="/register"  element={<Register />} />
        <Route path="/admin"     element={<Admin />} />
      </Routes>
      <BottomNav />
    </BrowserRouter>
  );
}
