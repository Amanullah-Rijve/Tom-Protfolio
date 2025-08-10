import React from 'react'

function About() {
  return (
    <div className="about-section container py-5">
      <div className="row align-items-center">
    
        <div className="col-lg-5 text-center mb-4 mb-lg-0">
          <img
            id="about-img"
            className="rounded-circle img-fluid shadow"
            src="/images/tom.png"
            alt="Tom"
          />
        </div>

        <div className="col-lg-7">
          <h2 className="mb-3 text-light">About Me</h2>
          <p className="lead text-muted">
            Hi, I’m Tom! I’m a passionate developer who loves creating clean, modern web applications
            and solving challenging problems with code. My journey started with curiosity and has 
            grown into a mission to build impactful software that makes people’s lives easier.
          </p>
          <p className="text-muted">
            Outside of coding, I enjoy learning new technologies, collaborating with other developers, 
            and constantly improving my skills. My goal is to keep building, keep learning, and make 
            the web a more beautiful and functional place.
          </p>
          <button id="about-btn" className="btn btn-custom mt-3">
            Download Resume
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;
