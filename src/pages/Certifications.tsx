import "./PageStyles.css";

const Certifications = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Certifications</h1>
        <p className="page-subtitle">Professional Certifications and Courses</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🎓 Certifications</h2>
          <p>
            Content for Certifications section coming soon. Add your professional certifications,
            online courses, and learning achievements here.
          </p>
          <ul className="placeholder-list">
            <li>Certification name</li>
            <li>Issuing organization</li>
            <li>Date earned</li>
            <li>Credential ID and verification link</li>
            <li>Certificate image/badge</li>
            <li>Skills covered</li>
          </ul>
          <p className="placeholder-note">
            💡 Tip: You can read from src/data/certifications.json if you have it
          </p>
        </div>
      </div>
    </div>
  );
};

export default Certifications;
