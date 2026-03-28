import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import StudentArea from './pages/StudentArea';
import Login from './pages/Login';
import MembersArea from './pages/MembersArea';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/alunas" element={<StudentArea />} />
        <Route path="/login" element={<Login />} />
        <Route path="/app" element={<MembersArea />} />
      </Routes>
    </Router>
  );
}
