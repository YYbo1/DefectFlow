import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import CustomerLayout from '@/layouts/CustomerLayout';
import AdminLayout from '@/layouts/AdminLayout';
import Login from '@/pages/Login';
import CustomerLogin from '@/pages/CustomerLogin';
import MyTickets from '@/pages/MyTickets';
import TicketList from '@/pages/TicketList';
import TicketDetail from '@/pages/TicketDetail';
import TicketCreate from '@/pages/TicketCreate';
import CustomerTickets from '@/pages/CustomerTickets';
import DepartmentBoard from '@/pages/DepartmentBoard';
import Kanban from '@/pages/Kanban';
import Defects from '@/pages/Defects';
import Versions from '@/pages/Versions';
import Quality from '@/pages/Quality';
import SLA from '@/pages/SLA';
import Notifications from '@/pages/Notifications';
import AdminUsers from '@/pages/Admin/Users';
import AdminDepartments from '@/pages/Admin/Departments';
import AdminSLAConfig from '@/pages/Admin/SLAConfig';
import AdminVersions from '@/pages/Admin/Versions';
import AdminAlerts from '@/pages/Admin/Alerts';
import AdminIntegration from '@/pages/Admin/Integration';

function App() {
  return (
    <Routes>
      {/* 登录页面 */}
      <Route path="/login" element={<Login />} />
      <Route path="/customer/login" element={<CustomerLogin />} />

      {/* 客户布局 */}
      <Route path="/customer" element={<CustomerLayout />}>
        <Route path="tickets" element={<CustomerTickets />} />
      </Route>

      {/* 主布局 */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/my-tickets" replace />} />
        <Route path="my-tickets" element={<MyTickets />} />
        <Route path="tickets" element={<TicketList />} />
        <Route path="tickets/new" element={<TicketCreate />} />
        <Route path="tickets/:id" element={<TicketDetail />} />
        <Route path="department" element={<DepartmentBoard />} />
        <Route path="kanban" element={<Kanban />} />
        <Route path="defects" element={<Defects />} />
        <Route path="versions" element={<Versions />} />
        <Route path="quality" element={<Quality />} />
        <Route path="sla" element={<SLA />} />
        <Route path="notifications" element={<Notifications />} />

        {/* 管理后台 */}
        <Route path="admin" element={<AdminLayout />}>
          <Route path="users" element={<AdminUsers />} />
          <Route path="departments" element={<AdminDepartments />} />
          <Route path="sla" element={<AdminSLAConfig />} />
          <Route path="versions" element={<AdminVersions />} />
          <Route path="alerts" element={<AdminAlerts />} />
          <Route path="integration" element={<AdminIntegration />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
