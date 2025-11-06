import "./PageStyles.css";

const Projects = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Projects</h1>
        <p className="page-subtitle">Portfolio of Work and Creations</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🚀 Project Portfolio</h2>
          <p>
            Content for Projects section coming soon. Add your projects, side projects,
            open source contributions, and personal work here.
          </p>
          <ul className="placeholder-list">
            <li>Project name and description</li>
            <li>Technologies used</li>
            <li>Thumbnail/screenshot</li>
            <li>Live demo link</li>
            <li>GitHub repository link</li>
            <li>Key features and achievements</li>
          </ul>
          <p className="placeholder-note">
            💡 Tip: You can read from src/data/projects.json if you have it
          </p>
        </div>
      </div>
    </div>
  );
};

export default Projects;
