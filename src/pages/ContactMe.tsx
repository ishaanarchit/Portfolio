import "./PageStyles.css";

const ContactMe = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Contact Me</h1>
        <p className="page-subtitle">Get in Touch</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>📧 Let's Connect</h2>
          <p>
            Content for Contact Me section coming soon. Add your contact information,
            social media links, and contact form here.
          </p>
          <ul className="placeholder-list">
            <li>Email address</li>
            <li>Phone number (optional)</li>
            <li>LinkedIn profile</li>
            <li>GitHub profile</li>
            <li>Twitter/X handle</li>
            <li>Portfolio website</li>
            <li>Contact form (optional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContactMe;
