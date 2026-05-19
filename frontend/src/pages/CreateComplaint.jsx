import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

const CreateComplaint = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    title: '',
    description: '',
    category: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/complaints', formData);
      await API.post('/ai/analyze', { complaintId: data._id });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting complaint');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='container'>
      <div className='card fade-in'>
        <h2>Register a Complaint</h2>
        {error && <div className='alert alert-danger'>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className='form-group'>
            <label>Name</label>
            <input type='text' required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className='form-group'>
            <label>Email</label>
            <input type='email' required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
          </div>
          <div className='form-group'>
            <label>Title</label>
            <input type='text' required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div className='form-group'>
            <label>Category</label>
            <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
              <option value=''>Select Category</option>
              <option value='Infrastructure'>Infrastructure</option>
              <option value='Sanitation'>Sanitation</option>
              <option value='Water Supply'>Water Supply</option>
              <option value='Electricity'>Electricity</option>
              <option value='Other'>Other</option>
            </select>
          </div>
          <div className='form-group'>
            <label>Location</label>
            <input type='text' required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
          </div>
          <div className='form-group'>
            <label>Description</label>
            <textarea rows='5' required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
          <button type='submit' className='btn btn-primary' disabled={loading}>
            {loading ? 'Submitting & Analyzing...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateComplaint;
