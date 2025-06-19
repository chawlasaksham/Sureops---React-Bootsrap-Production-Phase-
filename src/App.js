import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import MenuMaintenance from './pages/MenuMaintenance';
import { getToken } from './services/authService';

const PrivateRoute = ({ children }) => {
  return getToken() ? children : <Navigate to="/SignIn" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/MenuMaintenance" element={<PrivateRoute><MenuMaintenance /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/MenuMaintenance" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
