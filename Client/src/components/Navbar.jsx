import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const token = localStorage.getItem('token'); //getting token from local storage
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/'; // Redirect to home page after logout
    // location.reload(); // Refresh the page to update the navbar
  };
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">MyApp</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {
              token && ( //no else part,thats why && if token is there then only do below operations
                <>
                  {
                    user && user.role === 'admin' && token && //if user is there and role is admin and token is there
                    <li className="nav-item">
                      <Link to="/admin" className="nav-link">Admin</Link>
                    </li>
                  }
                </>
              )

            }
            { // javascript expression
              token ? //if token is there
                <li className="nav-item">
                   <Link className="nav-link" to="/profile">profile</Link>

                  <Link className="nav-link" onClick={handleLogout}>Logout</Link>
                </li>
                : //else
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/Login">Login</Link>
                  </li>

                  <li className="nav-item">
                    <Link className="nav-link" to="/signup">Signup</Link>
                  </li>
                </> //because 2 elements are there so we use fragment
            }

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;