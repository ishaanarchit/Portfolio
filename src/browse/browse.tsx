import { useNavigate } from "react-router-dom";
import "./browse.css";

interface Profile {
  name: string;
  displayName: string;
  avatar: string;
  backgroundGif: string;
}

const profiles: Profile[] = [
  {
    name: "recruiter",
    displayName: "Recruiter",
    avatar: "/avatars/recruiter.svg",
    backgroundGif: "/backgrounds/recruiter-bg.gif",
  },
  {
    name: "developer",
    displayName: "Developer",
    avatar: "/avatars/developer.svg",
    backgroundGif: "/backgrounds/developer-bg.gif",
  },
  {
    name: "stalker",
    displayName: "Stalker",
    avatar: "/avatars/stalker.svg",
    backgroundGif: "/backgrounds/stalker-bg.gif",
  },
  {
    name: "adventurer",
    displayName: "Adventurer",
    avatar: "/avatars/adventurer.svg",
    backgroundGif: "/backgrounds/adventurer-bg.gif",
  },
];

const Browse = () => {
  const navigate = useNavigate();

  const handleProfileClick = (profileName: string) => {
    navigate(`/profile/${profileName}`);
  };

  return (
    <div className="browse-container">
      <h1 className="browse-title">Who's Watching?</h1>
      <div className="profiles-grid">
        {profiles.map((profile) => (
          <div
            key={profile.name}
            className="profile-card"
            onClick={() => handleProfileClick(profile.name)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                handleProfileClick(profile.name);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Select ${profile.displayName} profile`}
          >
            <div className="profile-avatar">
              <img src={profile.avatar} alt={profile.displayName} />
            </div>
            <p className="profile-name">{profile.displayName}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Browse;
