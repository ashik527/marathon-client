// src/components/Navbar.jsx
import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success('Logout successful');
      navigate('/');
    } catch (err) {
      toast.error(`Logout failed: ${err.message}`);
    }
  };

  const baseLinkStyle =
    "px-3 py-2 rounded-xl text-primary-content transition-colors duration-200 hover:bg-primary-focus hover:text-primary-content";

  const navLinks = (
    <>
      <li><NavLink to="/" className={baseLinkStyle}>Home</NavLink></li>
      <li><NavLink to="/marathons" className={baseLinkStyle}>Marathons</NavLink></li>
      {user && (
        <>
          <li><NavLink to="/add-marathon" className={baseLinkStyle}>Add Marathon</NavLink></li>
          <li><NavLink to="/dashboard/my-marathons" className={baseLinkStyle}>Dashboard</NavLink></li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-primary shadow-md sticky top-0 z-50">
      <div className="navbar container mx-auto px-4">
        {/* Logo */}
        <div className="navbar-start">
          <Link to="/" className="text-3xl font-bold text-primary-content">🏃 Marathon Manager</Link>
        </div>

        {/* Nav Links */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navLinks}</ul>
        </div>

        {/* User Menu */}
        <div className="navbar-end">
          {user ? (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full bg-primary-content text-primary flex items-center justify-center font-bold">
                  {user.photoURL
                    ? <img src={user.photoURL} alt="avatar" className="w-full rounded-full" />
                    : user.displayName?.charAt(0).toUpperCase() || 'U'}
                </div>
              </label>
              <ul
                tabIndex={0}
                className="menu dropdown-content mt-3 z-[1] p-4 shadow bg-base-100 rounded-box w-56"
              >
                <li className="mb-2">
                  <span className="font-semibold">{user.displayName || 'User'}</span>
                </li>
                <li>
                  <NavLink to="/profile" className="btn btn-accent w-full mb-4">
                    Profile
                  </NavLink>
                </li>
                <li>
                  <button onClick={handleLogout} className="btn btn-error w-full">
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-soft btn-primary mx-1">Login</Link>
              <Link to="/register" className="btn btn-accent">Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
