import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/UI';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Compare from './pages/Compare';

export default function App() {
  const savedTheme = localStorage.getItem('gitpulse-theme');
  const [darkMode, setDarkMode] = useState(savedTheme !== 'light');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('gitpulse-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('gitpulse-theme', 'light');
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode(!darkMode);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile/:username" element={<Profile />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>

        <footer className="border-t border-white/[0.04] py-5 text-center text-xs text-slate-600">
          <span>Built with GitHub REST API · </span>
          <span className="gradient-text font-semibold">GitPulse</span>
        </footer>
      </div>
    </BrowserRouter>
  );
}

function NotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center gap-4 text-center px-4">
      <h1 className="text-4xl font-black gradient-text">404</h1>
      <p className="text-slate-400 text-sm">Page not found.</p>
      <a href="/" className="btn-primary mt-2 text-sm">Back to Home</a>
    </div>
  );
}
