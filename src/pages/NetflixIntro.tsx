import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function NetflixIntro() {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-navigate to profiles after animation completes
    const timer = setTimeout(() => {
      navigate("/profiles");
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center overflow-hidden z-50">
      {/* Netflix-style intro animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        {/* Red glow effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.8, 1] }}
          transition={{ duration: 2, times: [0, 0.3, 0.6, 1] }}
          className="absolute inset-0 blur-3xl bg-red-600 opacity-50"
        />

        {/* Main text */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative text-7xl md:text-9xl font-black text-red-600 tracking-tight"
          style={{
            fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
            textShadow: "0 0 80px rgba(220, 38, 38, 0.8), 0 0 40px rgba(220, 38, 38, 0.6)",
          }}
        >
          ISHAAN ARCHIT
        </motion.h1>

        {/* Sound wave effect */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 1.2, 1] }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="absolute -bottom-4 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"
        />
      </motion.div>

      {/* Fade out animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ delay: 3, duration: 0.5 }}
        className="absolute inset-0 bg-black"
      />
    </div>
  );
}
