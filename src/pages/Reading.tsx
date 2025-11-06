import "./PageStyles.css";

const Reading = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Reading</h1>
        <p className="page-subtitle">Books and Articles I Enjoy</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>📚 Reading List</h2>
          <p>
            Content for Reading section coming soon. Share your favorite books, articles,
            and reading recommendations here.
          </p>
          <ul className="placeholder-list">
            <li>Currently reading</li>
            <li>Favorite books of all time</li>
            <li>Book recommendations by category</li>
            <li>Interesting articles and papers</li>
            <li>Reading goals and challenges</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Reading;
