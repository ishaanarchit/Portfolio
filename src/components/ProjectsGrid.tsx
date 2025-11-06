import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import projects from "../data/projects.json";

type LinkSet = { demo?: string; repo?: string };
type Project = {
  title: string;
  tagline: string;
  stack: string[];
  links: LinkSet;
  thumbnail: string;
  cover?: string;
};

export default function ProjectsGrid() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="py-20 bg-neutral-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            A selection of projects showcasing my development skills
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {(projects as Project[]).map((p) => (
            <motion.article
              key={p.title}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 hover:border-red-600/50 transition-all duration-300 hover:shadow-2xl hover:shadow-red-600/20"
            >
              {/* Image Container */}
              <div className="relative aspect-video overflow-hidden bg-neutral-800">
                <a
                  href={p.links.demo || p.links.repo || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus:outline-none focus:ring-4 focus:ring-red-500/50"
                  aria-label={`View ${p.title} project`}
                >
                  <motion.img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title and Links */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-white group-hover:text-red-500 transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex gap-2">
                    {p.links.demo && p.links.demo !== "#" && (
                      <a
                        href={p.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-neutral-800 hover:bg-red-600 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label={`View ${p.title} demo`}
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </a>
                    )}
                    {p.links.repo && p.links.repo !== "#" && (
                      <a
                        href={p.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-neutral-800 hover:bg-red-600 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label={`View ${p.title} code`}
                      >
                        <svg
                          className="w-4 h-4 text-white"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>

                {/* Tagline */}
                <p className="text-neutral-400 text-sm mb-4 line-clamp-2">
                  {p.tagline}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {p.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700 group-hover:border-red-600/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                  {p.stack.length > 4 && (
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                      +{p.stack.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
