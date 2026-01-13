import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <motion.div
        className="hero-box"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img src="/profile.jpeg" alt="Fani" className="profile-img" />

        <h1>
          Hi, I’m <span>Mandala Fani</span>
        </h1>

        <h2>
          Computer Science Engineer <br />
          <span>(Data Science)</span>
        </h2>

        <p>
          I build data-driven applications, backend systems, and intelligent
          solutions using modern technologies.
        </p>

        <div className="hero-skills">
          <span>Python</span>
          <span>Machine Learning</span>
          <span>React</span>
          <span>Node.js</span>
          <span>REST APIs</span>
        </div>

        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#contact" className="btn btn-outline">Contact Me</a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/m-fani-goud" target="_blank">
            GitHub
          </a>
          <a href="https://linkedin.com/in/fani-goud" target="_blank">
            LinkedIn
          </a>
          <a href="/resume.pdf" download>
            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
