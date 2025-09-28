import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { apiUrl } from '../api';



const Signup = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  // console.log({ name, email, password,role });   
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({ name, email, password, role });

    axios.post(apiUrl +'/auth/signup', {
      name,
      email,
      password,
      role
    })
      .then(response => {
        console.log('Signup successful:', response.data);
        // Handle successful signup (e.g., redirect to login page or show a success message)
        alert("Signup successful");
        window.location.href = '/login'; // Redirect to login page after successful signup
      })
      .catch(error => {
        console.error('There was an error during signup:', error);
        // Handle error (e.g., show an error message)
      });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4 text-center">Signup</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter your full name"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            placeholder="Create a password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Role</label>
          <select className="form-select" aria-label="Default select example"
            onChange={(e) => setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;