import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { apiUrl } from '../api';

const Login = () => {
  const [email, setEmail] = useState(''); // store value to email when user types in the input field
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission
    console.log({ email, password });
    axios.post(apiUrl +'/auth/login', {// pass date to backend
      email,
      password
    }) //going to backend and coming back here
      .then(response => { //resopone contain many data,inside that data there is data
        console.log('Login successful:', response.data); // Log the response from the server
        // Handle successful login (e.g., redirect to home page or show a success message)
        const token = response.data.token; //data from backend
        const msg = response.data.msg; //data from backend
        const user = response.data.user; //data from backend
        if (user) {
          console.log("User:", user); // Log user data if available
        }
        alert(msg); //showing message from backend
        if(token) //if token is there then only do below operations
        {
          console.log("Token:",token);
          localStorage.setItem('token', token); //storing token in local storage as string
          if(user) //checking if user is there, do it because it is good practice
          {localStorage.setItem('user', JSON.stringify(user));} //storing user in local storage as object

          if(user.role === 'admin') //checking role of user
          {
            window.location.href = '/admin'; //redirect to admin page
          }
          else if(user.role === 'supplier')
          {
            window.location.href = '/supplier'; //redirect to supplier page
          }
          else
          {
            window.location.href = '/'; //redirect to home page
          }          
        }
      }) 
      .catch(error => {
        console.error('There was an error during login:', error);
        // Handle error (e.g., show an error message)
      });
  };


  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4 text-center">Login</h2>
      <form onSubmit={handleSubmit}>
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
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;