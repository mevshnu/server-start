import React from 'react';

const Home = () => {
  return (
    <div className="container mt-5">
      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Welcome to MyApp</h1>
          <p className="col-md-8 fs-4">
            This is the home page of your application. Use the navigation bar above to sign in or sign up.
          </p>
          <button className="btn btn-primary btn-lg">
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;