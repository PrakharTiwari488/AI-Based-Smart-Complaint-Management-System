import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';

const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const { data } = await API.get('/complaints');
        const found = data.find(c => c._id === id);
        if (found) {
          setComplaint(found);
          setStatus(found.status);
        }
      } catch (err) {
        setMessage('Error fetching complaint details');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.put(`/complaints/${id}`, { status });
      setComplaint(data);
      setMessage('Status updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Failed to update status');
    }
  };

  const handleAnalyze = async () => {
    try {
      setMessage('Analyzing with Gemini AI...');
      const { data } = await API.post('/ai/analyze', { complaintId: id });
      setComplaint(data);
      setMessage('AI Analysis complete!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      const errMsg = err.response?.data?.message || err.response?.data?.error || 'AI Analysis failed.';
      setMessage(`Error: ${errMsg}`);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this complaint?')) {
      try {
        await API.delete(`/complaints/${id}`);
        navigate('/dashboard');
      } catch (err) {
        setMessage('Failed to delete complaint');
      }
    }
  };

  if (loading) return <div className='container'>Loading...</div>;
  if (!complaint) return <div className='container'>Complaint not found</div>;

  return (
    <div className='container fade-in'>
      <div className='card'>
        <div className='flex-between'>
          <h2>{complaint.title}</h2>
          <button onClick={handleDelete} className='btn btn-danger'>Delete</button>
        </div>
        {message && <div className={`alert ${message.startsWith('Error') ? 'alert-danger' : 'alert-info'}`}>{message}</div>}
        
        <div className='grid' style={{ gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h3>Details</h3>
            <p><strong>Reported By:</strong> {complaint.name} ({complaint.email})</p>
            <p><strong>Category:</strong> {complaint.category}</p>
            <p><strong>Location:</strong> {complaint.location}</p>
            <p><strong>Date:</strong> {new Date(complaint.createdAt).toLocaleDateString()}</p>
            <p><strong>Description:</strong></p>
            <div className='well'>{complaint.description}</div>
            
            <form onSubmit={handleStatusUpdate} className='mt-2'>
              <h4>Update Status</h4>
              <div className='flex-row'>
                <select value={status} onChange={e => setStatus(e.target.value)}>
                  <option value='Pending'>Pending</option>
                  <option value='In Progress'>In Progress</option>
                  <option value='Resolved'>Resolved</option>
                  <option value='Rejected'>Rejected</option>
                </select>
                <button type='submit' className='btn btn-primary'>Update</button>
              </div>
            </form>
          </div>

          <div className='ai-panel'>
            <div className='flex-between'>
              <h3>🤖 AI Analysis</h3>
              {(!complaint.aiAnalysis || complaint.aiAnalysis.priority === 'Not Analyzed') && (
                 <button onClick={handleAnalyze} className='btn btn-outline'>Analyze Now</button>
              )}
            </div>
            
            <div className='ai-results'>
              <p><strong>Priority:</strong> <span className={`badge priority-${complaint.aiAnalysis?.priority?.toLowerCase()}`}>{complaint.aiAnalysis?.priority}</span></p>
              <p><strong>Assigned Dept:</strong> {complaint.aiAnalysis?.department}</p>
              <p><strong>Summary:</strong></p>
              <p className='well'>{complaint.aiAnalysis?.summary || 'N/A'}</p>
              <p><strong>Auto Response:</strong></p>
              <p className='well italic'>"{complaint.aiAnalysis?.autoResponse || 'N/A'}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
