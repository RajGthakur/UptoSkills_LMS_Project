import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BookOpen, 
  Clock, 
  Award, 
  ChevronRight, 
  TrendingUp, 
  Target, 
  PlayCircle,
  Trophy,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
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
  Cell
} from 'recharts';
import '../../styles/Dashboard.css';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    inProgress: 0,
    learningTime: '0h',
    certificates: 0
  });

  const learningData = [
    { day: 'Mon', hours: 1.5 },
    { day: 'Tue', hours: 2.3 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 3.5 },
    { day: 'Fri', hours: 2.1 },
    { day: 'Sat', hours: 4.2 },
    { day: 'Sun', hours: 3.8 },
  ];

  const skillData = [
    { name: 'Java', value: 40 },
    { name: 'Python', value: 30 },
    { name: 'AI', value: 20 },
    { name: 'Web', value: 10 },
  ];

  const COLORS = ['#8b5cf6', '#ec4899', '#3b82f6', '#10b981'];

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5001/api/courses/my-enrollments', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEnrolledCourses(res.data);
      
      const inProgress = res.data.filter(c => c.progress < 100).length;
      const certificates = res.data.filter(c => c.progress === 100).length;
      setStats({
        inProgress,
        learningTime: `${res.data.length * 5}h`, 
        certificates
      });
    } catch (err) {
      console.error('Error fetching dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { title: 'Courses in Progress', value: stats.inProgress, icon: BookOpen, color: '#8b5cf6', trend: 'Active' },
    { title: 'Hours Learned', value: stats.learningTime, icon: Clock, color: '#3b82f6', trend: '+2.4h today' },
    { title: 'Certificates', value: stats.certificates, icon: Trophy, color: '#f59e0b', trend: 'Verified' },
    { title: 'Knowledge Points', value: '1,250', icon: Target, color: '#10b981', trend: 'Top 5%' },
  ];

  return (
    <div className="student-dashboard">
      <div className="admin-header-row mb-10">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-white">Welcome back, {user?.name}! 👋</h1>
          <p className="text-gray-500">You've reached 85% of your weekly learning goal. Keep pushing!</p>
        </div>
      </div>

      {/* Horizontal Stats Grid */}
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

      <div className="dashboard-charts-grid mb-10">
        <div className="chart-container-large card glass p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary-color" />
            Learning Activity (Weekly)
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={learningData}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{background: '#1c1c1e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px'}}
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="hours" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="chart-container-small card glass p-6">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Award size={20} className="text-primary-color" />
            Skill Distribution
          </h2>
          <div className="h-64 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  animationBegin={0}
                  animationDuration={1500}
                >
                  {skillData.map((entry, index) => (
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
              <Trophy size={24} className="text-primary-color" />
            </div>
          </div>
          <div className="flex flex-col gap-4 mt-6">
            {skillData.map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{background: COLORS[index]}}></div>
                  <span className="text-xs font-medium text-gray-400">{entry.name}</span>
                </div>
                <span className="text-xs font-bold text-white">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="dashboard-section mt-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Continue Learning</h2>
          <Link to="/courses" className="text-primary-color text-sm font-bold hover:underline">View All Courses</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <div className="loading p-10 text-center col-span-2">
              <Loader2 className="animate-spin inline mr-2 text-primary-color" /> 
              <span className="text-gray-500">Preparing your personalized content...</span>
            </div>
          ) : enrolledCourses.length > 0 ? (
            enrolledCourses.map(course => (
              <div key={course.id} className="card glass p-6 flex flex-col gap-4 group">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{course.title}</h3>
                    <p className="text-xs text-gray-500">{course.level} • {course.category}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary-color/10 text-primary-color group-hover:bg-primary-color group-hover:text-white transition-all">
                    <PlayCircle size={24} />
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{course.progress}% Complete</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary-gradient rounded-full transition-all duration-1000" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                <Link to={`/course/${course.id}`} className="btn btn-primary-small mt-2 py-3 text-sm font-bold">
                  {course.progress === 100 ? 'Review Course' : 'Resume Lessons'}
                </Link>
              </div>
            ))
          ) : (
            <div className="empty-state card glass p-12 text-center col-span-2">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen size={32} className="text-gray-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Start Your Learning Journey</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Explore our extensive library of world-class technical courses and build your future today.</p>
              <Link to="/courses" className="btn btn-primary px-10 py-4 font-bold">Browse All Courses</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
