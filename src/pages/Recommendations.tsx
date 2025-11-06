import "./PageStyles.css";

const Recommendations = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Recommendations</h1>
        <p className="page-subtitle">Testimonials and Endorsements</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>⭐ Testimonials</h2>
          <p>
            Content for Recommendations section coming soon. Add testimonials from colleagues,
            managers, clients, and collaborators here.
          </p>
          <ul className="placeholder-list">
            <li>Recommender name and title</li>
            <li>Company and relationship</li>
            <li>Testimonial text</li>
            <li>Date of recommendation</li>
            <li>LinkedIn recommendation link (optional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
