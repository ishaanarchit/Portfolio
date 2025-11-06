import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./NetflixTitle.css";

const NetflixTitle = () => {
  const [isClicked, setIsClicked] = useState(false);
  const navigate = useNavigate();

  const handlePlaySound = () => {
    // Optional: Add sound effect
    // const audio = new Audio("/netflix-sound.mp3");
    // audio.play().catch(error => console.error("Audio play error:", error));
    setIsClicked(true);
  };

  useEffect(() => {
    if (isClicked) {
      const timer = setTimeout(() => {
        navigate("/browse");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isClicked, navigate]);

  return (
    <div className="netflix-container" onClick={handlePlaySound}>
      <h1 className={`netflix-title ${isClicked ? "animate" : ""}`}>
        ISHAAN ARCHIT
      </h1>
    </div>
  );
};

export default NetflixTitle;
