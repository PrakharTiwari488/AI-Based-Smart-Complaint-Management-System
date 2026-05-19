import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/signup', formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className='auth-container'>
      <form onSubmit={handleSubmit} className='card'>
        <h2>Create Account</h2>
        {error && <div className='alert alert-danger'>{error}</div>}
        <div className='form-group'>
          <label>Name</label>
          <input type='text' required onChange={e => setFormData({...formData, name: e.target.value})} />
        </div>
        <div className='form-group'>
          <label>Email</label>
          <input type='email' required onChange={e => setFormData({...formData, email: e.target.value})} />
        </div>
        <div className='form-group'>
          <label>Password</label>
          <input type='password' required onChange={e => setFormData({...formData, password: e.target.value})} />
        </div>
        <button type='submit' className='btn btn-primary btn-block'>Sign Up</button>
        <p className='mt-2'>Already have an account? <Link to='/login'>Login</Link></p>
      </form>
    </div>
  );
};

export default Signup;
