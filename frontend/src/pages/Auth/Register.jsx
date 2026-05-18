import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Globe, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Home from '../Home';
import '../../styles/Auth.css';
import '../../styles/Home.css';

const Register = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const role = queryParams.get('role') || 'student';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Verify name contains only letters and spaces
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(formData.name.trim())) {
      const errorMsg = 'Full name must contain only letters';
      toast.error(errorMsg);
      setError(errorMsg);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      const errorMsg = 'Passwords do not match';
      toast.error(errorMsg);
      setError(errorMsg);
      return;
    }

    try {
      const response = await axios.post('http://localhost:5001/api/auth/register', {
        name: formData.name.trim(),
        email: formData.email,
        password: formData.password,
        role: role
      });
      toast.success(response.data.message || 'Registration successful! Wait for admin approval.');
      navigate('/login', { state: { message: response.data.message } });
    } catch (err) {
      const errMsg = err.response?.data?.error || 'Registration failed';
      toast.error(errMsg);
      setError(errMsg);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-background-wrapper">
        <Home />
      </div>
      <div className="auth-page">
        <Link to="/register-selection" className="back-btn">
          <ArrowLeft size={18} /> Back to selection
        </Link>
      <div className="auth-card card">
        <div className="auth-header">
          <h2>Create {role.charAt(0).toUpperCase() + role.slice(1)} Account</h2>
          <p>{role === 'instructor' ? 'Start sharing your knowledge today' : 'Join our community of lifelong learners'}</p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-with-icon">
              <User size={18} />
              <input 
                type="text" 
                placeholder="John Doe" 
                value={formData.name}
                onChange={(e) => {
                  const val = e.target.value;
                  const filtered = val.replace(/[^a-zA-Z\s]/g, '');
                  if (val !== filtered) {
                    toast.error('Full name can only contain letters and spaces');
                  }
                  setFormData({...formData, name: filtered});
                }}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} />
              <input 
                type="email" 
                placeholder="name@company.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required 
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <div className="input-with-icon">
              <Lock size={18} />
              <input 
                type={showConfirmPassword ? "text" : "password"} 
                placeholder="••••••••" 
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required 
              />
              <button 
                type="button" 
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Create Account <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-divider">
          <span>Or sign up with</span>
        </div>

        <div className="social-auth">
          <button className="btn btn-outline w-full">
            <Globe size={18} /> GitHub
          </button>
          <button className="btn btn-outline w-full">
            <img src="https://www.svgrepo.com/show/355037/google.svg" width="18" alt="Google" /> Google
          </button>
        </div>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
