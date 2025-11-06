import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import profiles from "../data/profiles.json";

type Profile = {
  id: string;
  name: string;
  avatar: string;
  color: string;
  description: string;
};

export default function ProfileSelection() {
  const navigate = useNavigate();

  const handleProfileClick = (profileId: string) => {
    navigate(`/portfolio?profile=${profileId}`);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const profileVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center px-4 py-24">
      {/* Main content */}
      <div className="max-w-6xl w-full">
        {/* Title - Netflix style */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl md:text-5xl font-bold text-white text-center mb-12 md:mb-16"
          style={{
            fontFamily: "'Netflix Sans', 'Arial Black', sans-serif",
            letterSpacing: "0.02em",
          }}
        >
          Who's Watching?
        </motion.h2>

        {/* Profile Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-4xl mx-auto"
        >
          {(profiles as Profile[]).map((profile) => (
            <motion.button
              key={profile.id}
              variants={profileVariants}
              whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleProfileClick(profile.id)}
              className="group flex flex-col items-center cursor-pointer focus:outline-none"
              aria-label={`Select ${profile.name} profile`}
            >
              {/* Avatar */}
              <motion.div
                className="relative w-40 h-40 md:w-48 md:h-48 rounded-lg overflow-hidden"
                whileHover={{ boxShadow: "0 10px 40px rgba(255,255,255,0.3)" }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="w-full h-full flex items-center justify-center text-6xl md:text-7xl"
                  style={{ backgroundColor: profile.color }}
                >
                  {profile.avatar}
                </div>
              </motion.div>

              {/* Profile Name */}
              <motion.span
                className="text-sm md:text-base text-white font-medium text-center mt-4"
                initial={{ opacity: 0.7 }}
                whileHover={{ opacity: 1 }}
              >
                {profile.name}
              </motion.span>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
