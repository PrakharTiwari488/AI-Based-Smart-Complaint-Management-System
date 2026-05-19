import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className='navbar'>
      <div className='nav-brand'><Link to='/'>Smart Complaints</Link></div>
      <div className='nav-links'>
        {user ? (
          <>
            <span className='welcome'>Welcome, {user.name}</span>
            <Link to='/dashboard'>Dashboard</Link>
            <Link to='/create-complaint'>New Complaint</Link>
            <button onClick={handleLogout} className='btn btn-logout'>Logout</button>
          </>
        ) : (
          <>
            <Link to='/login'>Login</Link>
            <Link to='/signup'>Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
