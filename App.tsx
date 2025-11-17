import React from 'react';
import { HashRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import AdminPortal from './components/AdminPortal';
import UserPortal from './components/UserPortal';
import Login from './components/Login';
import AdminLogin from './components/AdminLogin';
import { BotIcon, SettingsIcon } from './components/icons/Icons';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 p-4">
      <div className="text-center">
        <BotIcon className="w-24 h-24 text-cyan-400 mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Gemini Voice Agent</h1>
        <p className="text-lg text-slate-400 mb-8">Your AI-powered conversational partner.</p>
      </div>
      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
        <Link
          to="/admin/login"
          className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition-transform transform hover:scale-105"
        >
          <SettingsIcon className="w-6 h-6 mr-2" />
          Admin Portal
        </Link>
        <Link
          to="/voiceagent"
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center transition-transform transform hover:scale-105"
        >
          <BotIcon className="w-6 h-6 mr-2" />
          Launch Voice Agent
        </Link>
      </div>
    </div>
  );
};

const VoiceAgentRoute: React.FC = () => {
  const [user, setUser] = React.useState<any>(null);

  const handleLogin = (loggedInUser: any) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} onBack={() => window.location.href = '/'} />;
  }

  return <UserPortal user={user} onLogout={handleLogout} />;
};

const ProtectedAdminRoute: React.FC = () => {
  const hasToken = !!localStorage.getItem('admin_token');

  if (!hasToken) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminPortal onBack={() => window.location.href = '/'} />;
};

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/voiceagent" element={<VoiceAgentRoute />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedAdminRoute />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
