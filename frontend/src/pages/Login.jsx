import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='auth-container'>
      <form onSubmit={handleSubmit} className='card'>
        <h2>Login</h2>
        {error && <div className='alert alert-danger'>{error}</div>}
        <div className='form-group'>
          <label>Email</label>
          <input type='email' required onChange={e => setFormData({...formData, email: e.target.value})} />
        </div>
        <div className='form-group'>
          <label>Password</label>
          <input type='password' required onChange={e => setFormData({...formData, password: e.target.value})} />
        </div>
        <button type='submit' className='btn btn-primary btn-block'>Login</button>
        <p className='mt-2'>Don't have an account? <Link to='/signup'>Sign up</Link></p>
      </form>
    </div>
  );
};

export default Login;
