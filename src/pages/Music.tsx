import "./PageStyles.css";

const Music = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Music</h1>
        <p className="page-subtitle">My Musical Interests and Playlists</p>
      </div>
      <div className="page-content">
        <div className="placeholder-box">
          <h2>🎵 Music I Love</h2>
          <p>
            Content for Music section coming soon. Share your favorite artists, genres,
            playlists, and music recommendations here.
          </p>
          <ul className="placeholder-list">
            <li>Favorite artists and bands</li>
            <li>Genres you enjoy</li>
            <li>Spotify/Apple Music playlists</li>
            <li>Concert experiences</li>
            <li>Music you're currently listening to</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Music;
