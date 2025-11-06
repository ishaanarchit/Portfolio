import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import me from "../data/me.json";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const contactMethods = [
    {
      name: "Email",
      value: me.email,
      href: `mailto:${me.email}`,
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      color: "red",
    },
    {
      name: "GitHub",
      value: "GitHub Profile",
      href: me.social.github,
      icon: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
      color: "neutral",
    },
    {
      name: "LinkedIn",
      value: "LinkedIn Profile",
      href: me.social.linkedin,
      icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
      color: "blue",
    },
    {
      name: "Location",
      value: me.location,
      href: "#",
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
      color: "green",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-neutral-950 relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Let's connect! Feel free to reach out for collaborations, opportunities, or just to say hi
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {contactMethods.map((method) => (
            <motion.a
              key={method.name}
              href={method.href}
              target={method.href.startsWith("http") ? "_blank" : undefined}
              rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="group relative p-6 bg-neutral-900 border border-neutral-800 rounded-xl hover:border-red-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-red-600/10 focus:outline-none focus:ring-4 focus:ring-red-500/50"
              aria-label={`Contact via ${method.name}`}
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className={`mb-4 p-3 rounded-full ${
                  method.color === "red" ? "bg-red-600/20 group-hover:bg-red-600/30" :
                  method.color === "blue" ? "bg-blue-600/20 group-hover:bg-blue-600/30" :
                  method.color === "green" ? "bg-green-600/20 group-hover:bg-green-600/30" :
                  "bg-neutral-800 group-hover:bg-neutral-700"
                } transition-colors duration-300`}>
                  <svg
                    className={`w-6 h-6 ${
                      method.color === "red" ? "text-red-500" :
                      method.color === "blue" ? "text-blue-500" :
                      method.color === "green" ? "text-green-500" :
                      "text-neutral-400"
                    } group-hover:scale-110 transition-transform duration-300`}
                    fill={method.name === "Email" || method.name === "Location" ? "none" : "currentColor"}
                    stroke={method.name === "Email" || method.name === "Location" ? "currentColor" : "none"}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap={method.name === "Email" || method.name === "Location" ? "round" : undefined}
                      strokeLinejoin={method.name === "Email" || method.name === "Location" ? "round" : undefined}
                      strokeWidth={method.name === "Email" || method.name === "Location" ? 2 : undefined}
                      d={method.icon}
                    />
                  </svg>
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-500 transition-colors">
                  {method.name}
                </h3>

                {/* Value */}
                <p className="text-sm text-neutral-400 break-all">
                  {method.value}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-neutral-500 mb-8">
            Open to opportunities and collaborations
          </p>
          <a
            href={`mailto:${me.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-500/50 shadow-lg shadow-red-600/50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Me an Email
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 pt-8 border-t border-neutral-800 text-center"
        >
          <p className="text-neutral-500 text-sm mb-2">
            &copy; {new Date().getFullYear()} {me.name}. Built with React + TypeScript + Tailwind CSS.
          </p>
          <p className="text-neutral-600 text-xs">
            Design inspired by Netflix • MIT Licensed
          </p>
        </motion.div>
      </div>
    </section>
  );
}
