import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Users,
  ShieldCheck,
  BookOpen,
  LayoutDashboard,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Target
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    admins: 0,
    instructors: 0,
    enrollments: 0,
    courses: 0
  });

  const chartData = [
    { name: 'Mon', enrollments: 400 },
    { name: 'Tue', enrollments: 600 },
    { name: 'Wed', enrollments: 500 },
    { name: 'Thu', enrollments: 900 },
    { name: 'Fri', enrollments: 800 },
    { name: 'Sat', enrollments: 1200 },
    { name: 'Sun', enrollments: 1100 },
  ];

  const pieData = [
    { name: 'Full Stack', value: 400 },
    { name: 'Python', value: 300 },
    { name: 'Cloud', value: 300 },
    { name: 'AI/ML', value: 200 },
  ];

  const COLORS = ['#8b5cf6', '#10b981', '#3b82f6', '#ec4899'];

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5001/api/auth/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching admin stats', err);
    }
  };

  const statCards = [
    { title: 'Total Students', value: stats.users, icon: Users, color: '#8b5cf6', trend: '+12%' },
    { title: 'Administrators', value: stats.admins, icon: ShieldCheck, color: '#10b981', trend: 'Active' },
    { title: 'Enrollments', value: stats.enrollments, icon: BookOpen, color: '#3b82f6', trend: '+8%' },
    { title: 'Courses Hosted', value: stats.courses, icon: LayoutDashboard, color: '#f59e0b', trend: '+2 this week' },
  ];

  const userDistributionData = [
    { name: 'Students', value: stats.users },
    { name: 'Instructors', value: stats.instructors || 0 },
    { name: 'Admins', value: stats.admins },
  ];

  const USER_COLORS = ['#8b5cf6', '#10b981', '#ec4899'];

  return (
    <div className="admin-dashboard">
      <div className="admin-header-row">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
          <p className="text-gray-500">Welcome to UptoSkills administrative control center</p>
        </div>
      </div>

      {/* Horizontal Stats Cards */}
      <div className="stats-grid-horizontal mb-10">
        {statCards.map((stat, i) => (
          <div key={i} className="stat-card-new card glass group">
            <div className="stat-icon-new" style={{ background: `${stat.color}15`, color: stat.color }}>
              <stat.icon size={24} />
            </div>
            <div className="stat-info-new">
              <span className="stat-label-new">{stat.title}</span>
              <div className="stat-value-container">
                <span className="stat-value-new">{stat.value}</span>
                <span className="stat-trend-new">{stat.trend}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-charts-grid">
        <div className="chart-container-large card glass">
          <div className="chart-title-row">
            <TrendingUp size={20} className="text-primary-color" />
            <h2>Daily Enrollment Metrics</h2>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
                  itemStyle={{color: '#fff'}}
                />
                <Bar 
                  dataKey="enrollments" 
                  fill="#8b5cf6" 
                  radius={[6, 6, 0, 0]} 
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="chart-container-small card glass">
          <div className="chart-title-row">
            <Target size={20} className="text-primary-color" />
            <h2>Course Categories</h2>
          </div>
          <div className="chart-wrapper h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
                  itemStyle={{color: '#fff'}}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pie-center-label">
              <BookOpen size={24} className="text-primary-color" />
            </div>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{background: COLORS[index]}}></div>
                  <span className="text-xs font-medium text-gray-400">{entry.name}</span>
                </div>
                <span className="text-xs font-bold text-white">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container-small card glass">
          <div className="chart-title-row">
            <Users size={20} className="text-primary-color" />
            <h2>User Roles</h2>
          </div>
          <div className="chart-wrapper h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={userDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={0}
                  outerRadius={80}
                  dataKey="value"
                  stroke="none"
                >
                  {userDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={USER_COLORS[index % USER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
                  itemStyle={{color: '#fff'}}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            {userDistributionData.map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{background: USER_COLORS[index]}}></div>
                  <span className="text-xs font-medium text-gray-400">{entry.name}</span>
                </div>
                <span className="text-xs font-bold text-white">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
