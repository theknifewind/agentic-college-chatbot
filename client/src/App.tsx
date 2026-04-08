import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Programs from './pages/Programs';
import Stats from './pages/Stats';
import Events from './pages/Events';
import ChatWidget from './components/ChatWidget';

// Removed unused ProtectedRoute completely.

const AppRoutes = () => {
  const { user } = useContext(AuthContext);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/events" element={<Events />} />
      </Routes>
      {user && <ChatWidget />}
    </>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
