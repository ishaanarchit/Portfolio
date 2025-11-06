import { useParams, Link } from "react-router-dom";
import "./ProfilePage.css";

const profileData: Record<
  string,
  {
    displayName: string;
    description: string;
    avatar: string;
    color: string;
  }
> = {
  recruiter: {
    displayName: "Recruiter",
    description:
      "Welcome! This portfolio is tailored for hiring managers and recruiters. Explore my work experience, skills, and certifications.",
    avatar: "/avatars/recruiter.svg",
    color: "#0071eb",
  },
  developer: {
    displayName: "Developer",
    description:
      "Hey fellow developer! Check out my technical projects, skills, and the technologies I work with.",
    avatar: "/avatars/developer.svg",
    color: "#E50914",
  },
  stalker: {
    displayName: "Stalker",
    description:
      "Curious visitor? Feel free to explore everything - my projects, certifications, music taste, and places I've visited.",
    avatar: "/avatars/stalker.svg",
    color: "#5500d9",
  },
  adventurer: {
    displayName: "Adventurer",
    description:
      "Welcome, friend! Discover my adventures, the places I've been, books I've read, and music I love.",
    avatar: "/avatars/adventurer.svg",
    color: "#00c9a7",
  },
};

const ProfilePage = () => {
  const { profileName } = useParams<{ profileName: string }>();
  const profile = profileName ? profileData[profileName] : null;

  if (!profile) {
    return (
      <div className="profile-page">
        <div className="profile-error">
          <h1>Profile not found</h1>
          <Link to="/browse" className="back-link">
            Back to Profile Selection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-hero" style={{ borderColor: profile.color }}>
        <div className="profile-avatar-large">
          <img src={profile.avatar} alt={profile.displayName} />
        </div>
        <div className="profile-info">
          <h1 className="profile-title" style={{ color: profile.color }}>
            {profile.displayName}
          </h1>
          <p className="profile-description">{profile.description}</p>
        </div>
      </div>

      <div className="profile-sections">
        <h2>Explore Sections</h2>
        <div className="sections-grid">
          <Link to="/work-permit" className="section-card">
            <h3>Work Permit</h3>
            <p>Immigration and work authorization status</p>
          </Link>
          <Link to="/work-experience" className="section-card">
            <h3>Work Experience</h3>
            <p>Professional journey and roles</p>
          </Link>
          <Link to="/recommendations" className="section-card">
            <h3>Recommendations</h3>
            <p>Testimonials and endorsements</p>
          </Link>
          <Link to="/skills" className="section-card">
            <h3>Skills</h3>
            <p>Technical and professional skills</p>
          </Link>
          <Link to="/projects" className="section-card">
            <h3>Projects</h3>
            <p>Portfolio of work and creations</p>
          </Link>
          <Link to="/contact-me" className="section-card">
            <h3>Contact Me</h3>
            <p>Get in touch</p>
          </Link>
          <Link to="/music" className="section-card">
            <h3>Music</h3>
            <p>My musical interests and playlists</p>
          </Link>
          <Link to="/reading" className="section-card">
            <h3>Reading</h3>
            <p>Books and articles I enjoy</p>
          </Link>
          <Link to="/blogs" className="section-card">
            <h3>Blogs</h3>
            <p>Thoughts and writings</p>
          </Link>
          <Link to="/certifications" className="section-card">
            <h3>Certifications</h3>
            <p>Professional certifications and courses</p>
          </Link>
          <Link to="/places-visited" className="section-card">
            <h3>Places Visited</h3>
            <p>Travel experiences and adventures</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
