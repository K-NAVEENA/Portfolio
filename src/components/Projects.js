function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">

        <div className="project-card">
          <h3>AI-Based Skin Analysis & Healthcare Integration</h3>
          <p>
            Developed an AI-powered system that analyzes skin conditions
            using image processing and provides healthcare recommendations.
          </p>
          <p><strong>Tech Stack:</strong> React, AI/ML, Python</p>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>
            Designed and developed a responsive personal portfolio using React.
          </p>
          <p><strong>Tech Stack:</strong> React, CSS</p>
        </div>

        <div className="project-card">
          <h3>Login & Authentication System</h3>
          <p>
            Implemented secure user authentication using JWT.
          </p>
          <p><strong>Tech Stack:</strong> React, Node.js, JWT</p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
