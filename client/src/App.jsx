import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import TeacherLogin from "./pages/TeacherLogin";
import AdminLogin from "./pages/AdminLogin"; // ✅ ADD THIS
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard"; // ✅
import ProtectedRoute from "./components/ProtectedRoute";

import StudentRegister from "./pages/StudentRegister";
import TeacherRegister from "./pages/TeacherRegister";
import Notices from "./pages/Notices";
import Resources from "./pages/Resources";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Login Pages */}
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Register Pages */}
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/teacher-register" element={<TeacherRegister />} />

        {/* Dashboards (Protected) */}
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Notices (Shared) */}
        <Route
          path="/notices"
          element={
            <ProtectedRoute role={['admin', 'teacher', 'student']}>
              <Notices />
            </ProtectedRoute>
          }
        />

        {/* Resources (Shared) */}
        <Route
          path="/resources"
          element={
            <ProtectedRoute role={['admin', 'teacher', 'student']}>
              <Resources />
            </ProtectedRoute>
          }
        />

        {/* Profile (Shared) */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute role={['admin', 'teacher', 'student']}>
              <Profile />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
