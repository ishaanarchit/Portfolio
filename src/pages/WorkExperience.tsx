import "./PageStyles.css";

const WorkExperience = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Work Experience</h1>
        <p className="page-subtitle">Professional Journey and Roles</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>💼 Professional Experience</h2>
          <p>
            Content for Work Experience section coming soon. Add your employment history, roles,
            responsibilities, and achievements here.
          </p>
          <ul className="placeholder-list">
            <li>Company name and position</li>
            <li>Employment dates</li>
            <li>Key responsibilities</li>
            <li>Technologies used</li>
            <li>Achievements and impact</li>
          </ul>
          <p className="placeholder-note">
            💡 Tip: Use react-vertical-timeline-component for a visual timeline display
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkExperience;
