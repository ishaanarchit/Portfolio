import "./PageStyles.css";

const WorkPermit = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Work Permit</h1>
        <p className="page-subtitle">Immigration and Work Authorization Status</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🛂 Work Authorization</h2>
          <p>
            Content for Work Permit section coming soon. Add your work authorization details, visa status,
            and any relevant immigration information here.
          </p>
          <ul className="placeholder-list">
            <li>Current work authorization status</li>
            <li>Visa type and validity</li>
            <li>Sponsorship requirements</li>
            <li>Work location restrictions</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WorkPermit;
