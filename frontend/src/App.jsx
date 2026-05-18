import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import ForgotPassword from './pages/Auth/ForgotPassword';
import CourseList from './pages/Courses/CourseList';
import CourseDetail from './pages/Courses/CourseDetail';
import Celebrities from './pages/Celebrities';
import AboutUs from './pages/AboutUs';
import Dashboard from './pages/Dashboard/Dashboard';
import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminApproval from './pages/Admin/AdminApproval';
import AdminProfile from './pages/Admin/AdminProfile';
import UserManagement from './pages/Admin/UserManagement';
import ManageInstructors from './pages/Admin/ManageInstructors';
import MyLearning from './pages/Dashboard/MyLearning';
import Certificates from './pages/Dashboard/Certificates';
import LoginSelection from './pages/Auth/LoginSelection';
import AdminLogin from './pages/Auth/AdminLogin';
import StudentLogin from './pages/Auth/StudentLogin';
import InstructorLogin from './pages/Auth/InstructorLogin';
import RegisterSelection from './pages/Auth/RegisterSelection';
import InstructorLayout from './layouts/InstructorLayout';
import InstructorDashboard from './pages/Instructor/InstructorDashboard';
import InstructorCourseManagement from './pages/Instructor/CourseManagement';
import axios from 'axios';
import { Toaster } from 'react-hot-toast';

// Axios Interceptor for Auth
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      // Clear storage and redirect on token expiration or unauthorized
      if (error.response.data?.error !== 'Your account is pending admin approval') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login?error=Session expired. Please login again.';
      }
    }
    return Promise.reject(error);
  }
);

import StudentLayout from './layouts/StudentLayout';

function App() {
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Routes>
      {/* Public Routes - Using MainLayout (Navbar) */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<CourseList />} />
        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="celebrities" element={<Celebrities />} />
        <Route path="about" element={<AboutUs />} />
      </Route>

      {/* Student Routes - Using StudentLayout (Sidebar) */}
      <Route path="/" element={<StudentLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="student/explore" element={<CourseList />} />
        <Route path="student/course/:id" element={<CourseDetail />} />
        <Route path="student/profile" element={<AdminProfile />} />
        <Route path="my-learning" element={<MyLearning />} />
        <Route path="certificates" element={<Certificates />} />
      </Route>

      {/* Admin Routes - Using AdminLayout (Sidebar) */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="approvals" element={<AdminApproval />} />
        <Route path="instructors" element={<ManageInstructors />} />
        <Route path="explore" element={<CourseList />} />
        <Route path="course/:id" element={<CourseDetail />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
      
      {/* Instructor Routes - Using InstructorLayout (Sidebar) */}
      <Route path="/instructor" element={<InstructorLayout />}>
        <Route path="dashboard" element={<InstructorDashboard />} />
        <Route path="courses" element={<InstructorCourseManagement />} />
        <Route path="profile" element={<AdminProfile />} />
      </Route>
      
      <Route path="/login" element={<LoginSelection />} />
      <Route path="/login/admin" element={<AdminLogin />} />
      <Route path="/login/student" element={<StudentLogin />} />
      <Route path="/login/instructor" element={<InstructorLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register-selection" element={<RegisterSelection />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
    </Routes>
    </>
  );
}

export default App;
