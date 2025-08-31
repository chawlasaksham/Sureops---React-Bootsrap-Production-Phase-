import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import MenuMaintenance from './pages/MenuMaintenance';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import UserMaintenance from './pages/UserMaintenance';
import Setup from './pages/Setup';
import UserGroupMaintenance from './pages/UserGroupMaintenance';
import MenuAccessControl from './pages/MenuAccessControl';
import SystemParameter from './pages/SystemParameter';
import AccessType from './pages/AccessType';
import Modules from './pages/Modules';
import SequenceGenerator from './pages/SequenceGenerator';
import Report from './pages/Report';
import ReportRunner from './pages/ReportRunner';
import ReportBuilderURL from './pages/ReportBuilderURL';
import MainLayout from './components/MainLayout';
import DashboardRunner from './pages/dashboard/dasboardrunner';
import DashboardBuilder from './pages/DashboardBuilder';
import SubMenuMaintenance from './pages/SubMenuMaintenance';
import APIRegistry from './pages/APIRegistry';
import Profile from './pages/Profile';
import ResetPassword from './pages/ResetPassword';
import DashboardNewAll from './pages/dashboard/dashboardnewall';
import DashboardbuilderAdd from './pages/dashboard/dashboardbuilderadd';
import EditFormNewDash from './pages/dashboard/editformnewdash';
import EditNewDash from './pages/dashboard/editnewdash';
import Dasboardrunnerall from './pages/dashboard/dasboardrunnerall';

const isAuthenticated = () => !!localStorage.getItem('CurrentUser');

const PrivateRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/SignIn" />;
  }
  return <MainLayout>{children}</MainLayout>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/SignIn" element={<SignIn />} />
        <Route path="/SignUp" element={<SignUp />} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/dashboardrunner" element={<PrivateRoute><DashboardRunner /></PrivateRoute>} />
        <Route path="/dashboardbuilder" element={<PrivateRoute><DashboardBuilder /></PrivateRoute>} />
        <Route path="/admin/dashboard-new-all" element={<PrivateRoute><DashboardNewAll /></PrivateRoute>} />
        <Route path="/admin/dashboard-builder-add" element={<PrivateRoute><DashboardbuilderAdd /></PrivateRoute>} />
        <Route path="/admin/edit-form-new-dash/:id" element={<PrivateRoute><EditFormNewDash /></PrivateRoute>} />
        <Route path="/admin/edit-new-dash/:id" element={<PrivateRoute><EditNewDash /></PrivateRoute>} />
        <Route path="/admin/dashboard-runner/:id" element={<PrivateRoute><DashboardRunner /></PrivateRoute>} />
        <Route path="/admin/dashboard-runner-all" element={<PrivateRoute><Dasboardrunnerall /></PrivateRoute>} />
        <Route path="/projects" element={<PrivateRoute><Projects /></PrivateRoute>} />
        <Route path="/MenuMaintenance" element={<PrivateRoute><MenuMaintenance /></PrivateRoute>} />
        <Route path="/UserMaintenance" element={<PrivateRoute><UserMaintenance /></PrivateRoute>} />
        <Route path="/setup" element={<PrivateRoute><Setup /></PrivateRoute>} />
        <Route path="/usergroupmaintenance" element={<PrivateRoute><UserGroupMaintenance /></PrivateRoute>} />
        <Route path="/menuaccesscontrol" element={<PrivateRoute><MenuAccessControl /></PrivateRoute>} />
        <Route path="/system-parameter" element={<PrivateRoute><SystemParameter /></PrivateRoute>} />
        <Route path="/access-type" element={<PrivateRoute><AccessType /></PrivateRoute>} />
        <Route path="/modules" element={<PrivateRoute><Modules /></PrivateRoute>} />
        <Route path="/sequencegenerator" element={<PrivateRoute><SequenceGenerator /></PrivateRoute>} />
        <Route path="/report" element={<PrivateRoute><Report /></PrivateRoute>} />
        <Route path="/reportbuilderurl" element={<PrivateRoute><ReportBuilderURL /></PrivateRoute>} />
        <Route path="/reportrunner" element={<PrivateRoute><ReportRunner /></PrivateRoute>} />
        <Route path="/submenu" element={<PrivateRoute><SubMenuMaintenance /></PrivateRoute>} />
        <Route path="/api-registry" element={<PrivateRoute><APIRegistry /></PrivateRoute>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/reset-password" element={<ResetPassword />} />
         {/* buildercomponents */}




         
        <Route path="*" element={<Navigate to="/SignIn" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
