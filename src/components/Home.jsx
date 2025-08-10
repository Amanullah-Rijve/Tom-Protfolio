import React from 'react';


function Home() {
  return (
    <div className="home-section container-fluid">
      <div className="row d-flex align-items-center min-vh-100">
        
        {/* Left Content */}
        <div className="col-md-6 text-md-start text-center p-5">
          <p className="tagline">REACT DEV LEARN</p>
          <h2 className="text-light fw-bold mb-3">
            Hello, I'm <span className="highlight">Tom</span> <br />
            A React Learner
          </h2>
          <p className="mb-4">Do Hard Work</p>
          <button type="button" id="btn" className="btn btn-lg">
            Let's Go
          </button>
        </div>

        {/* Right Image */}
        <div className="col-md-6 text-center p-4">
          <img
            id="img"
            className="rounded-circle img-fluid shadow"
            src="/images/tom.png"
            alt="Tom"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
