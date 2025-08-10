import React from 'react';


function Skill() {
  return (
    <div className="skill-section container py-5">
      <h2 className="text-center text-white mb-5">My Skills</h2>

      <div className="row g-4">
        
        {/* MERN Stack */}
        <div className="col-md-4">
          <div className="card skill-card text-center p-4 h-100">
            <div className="skill-icon mb-3">
              <i className="fab fa-react fa-3x"></i>
            </div>
            <h4 className="text-white">MERN Stack</h4>
            <p>
              Proficient in MongoDB, Express.js, React.js, and Node.js for building full-stack web applications.
            </p>
          </div>
        </div>

        {/* UI/UX */}
        <div className="col-md-4">
          <div className="card skill-card text-center p-4 h-100">
            <div className="skill-icon mb-3">
              <i className="fas fa-pencil-ruler fa-3x"></i>
            </div>
            <h4 className="text-white">UI / UX Design</h4>
            <p>
              Skilled in designing intuitive and user-friendly interfaces using Figma and modern design principles.
            </p>
          </div>
        </div>

        {/* Python */}
        <div className="col-md-4">
          <div className="card skill-card text-center p-4 h-100">
            <div className="skill-icon mb-3">
              <i className="fab fa-python fa-3x"></i>
            </div>
            <h4 className="text-white">Python</h4>
            <p>
              Experienced in Python for automation, data analysis, and backend development.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Skill;
