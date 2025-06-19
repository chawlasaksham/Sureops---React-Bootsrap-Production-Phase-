import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import MenuMaintenance from './pages/MenuMaintenance';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';

const isAuthenticated = () => !!localStorage.getItem('CurrentUser');

const PrivateRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/SignIn" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/projects" element={<PrivateRoute><Projects /></PrivateRoute>} />
        <Route path="/MenuMaintenance" element={<PrivateRoute><MenuMaintenance /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
