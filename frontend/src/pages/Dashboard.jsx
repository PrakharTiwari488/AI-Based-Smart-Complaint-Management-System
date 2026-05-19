import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const { data } = await API.get('/complaints');
        setComplaints(data);
      } catch (error) {
        console.error('Failed to fetch complaints', error);
      } finally {
        setLoading(false);
      }
    };
    fetchComplaints();
  }, []);

  if (loading) return <div className='container'>Loading complaints...</div>;

  return (
    <div className='container fade-in'>
      <div className='dashboard-header'>
        <h2>All Complaints</h2>
        <Link to='/create-complaint' className='btn btn-primary'>+ New Complaint</Link>
      </div>
      <div className='grid'>
        {complaints.map(comp => (
          <div key={comp._id} className='card complaint-card'>
            <h3>{comp.title}</h3>
            <p><strong>Category:</strong> {comp.category}</p>
            <p><strong>Status:</strong> <span className={`badge badge-${comp.status.replace(' ', '-').toLowerCase()}`}>{comp.status}</span></p>
            <p><strong>Priority:</strong> {comp.aiAnalysis?.priority || 'Pending'}</p>
            <Link to={`/complaint/${comp._id}`} className='btn btn-outline'>View Details</Link>
          </div>
        ))}
      </div>
      {complaints.length === 0 && <p className='text-center'>No complaints found.</p>}
    </div>
  );
};

export default Dashboard;
