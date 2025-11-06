import "./PageStyles.css";

const Skills = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Skills</h1>
        <p className="page-subtitle">Technical and Professional Skills</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🛠️ Technical Skills</h2>
          <p>
            Content for Skills section coming soon. Add your technical skills, programming languages,
            frameworks, tools, and proficiency levels here.
          </p>
          <ul className="placeholder-list">
            <li>Programming languages (JavaScript, Python, etc.)</li>
            <li>Frameworks and libraries (React, Node.js, etc.)</li>
            <li>Tools and platforms (Git, Docker, AWS, etc.)</li>
            <li>Databases (PostgreSQL, MongoDB, etc.)</li>
            <li>Soft skills (Communication, Leadership, etc.)</li>
          </ul>
          <p className="placeholder-note">
            💡 Tip: You can read from src/data/skills.json if you have it
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
