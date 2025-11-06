import "./PageStyles.css";

const PlacesVisited = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Places Visited</h1>
        <p className="page-subtitle">Travel Experiences and Adventures</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🌍 Travel Map</h2>
          <p>
            Content for Places Visited section coming soon. Share your travel experiences,
            favorite destinations, and adventure stories here.
          </p>
          <ul className="placeholder-list">
            <li>Countries and cities visited</li>
            <li>Travel dates and duration</li>
            <li>Photos and memories</li>
            <li>Favorite experiences</li>
            <li>Travel recommendations</li>
            <li>Interactive map (optional)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PlacesVisited;
