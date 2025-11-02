import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { apiUrl } from '../api';



const Signup = () => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [image, setImage] = useState(null);
  const [images, setImages] = useState([]);

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };
  for (const img of images) {
    console.log(img); // Log each selected image file
  }
  // console.log({ name, email, password,role });   
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({ name, email, password, role });

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    formData.append('role', role);

    // if (image) {
    //   formData.append('image', image); // Append the image file if it exists
    // }
    for (const img of images) {
      formData.append('images', img); // Append each image file // the name in single quats is given to backend in upload.array("images")
    }
    axios.post(apiUrl + '/auth/signup', formData, {
      headers: { "Content-Type": "multipart/form-data" }, // changed to headers   ,passing data to backend

    }) //going to backend and coming back here
      .then(response => { //resopone contain many data,inside that data there is data
        console.log('Signup successful:', response.data);
        // Handle successful signup (e.g., redirect to login page or show a success message)
        alert("Signup successful", response.data);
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
        <div>
          <input
            type="file"
            className="form-control mb-3"
            name="image"
            accept="image/*"
            multiple //for multiple image upload
            // onChange={(e) => setImage(e.target.files[0])}
            onChange={handleImageChange}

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
            <option value="supplier">supplier</option>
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