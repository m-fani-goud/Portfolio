import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="about-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="about-container">
        <h2>About Me</h2>

        <p>
          My name is Fani, and I have completed my graduation in Computer Science
          and Engineering with a specialization in Data Science.
        </p>

        <p>
          I am passionate about data-driven technologies, backend systems, and
          continuous learning to solve real-world problems.
        </p>

        <p>
          I am currently seeking opportunities where I can apply my knowledge,
          expand my skill set, and contribute to impactful projects.
        </p>
      </div>
    </motion.section>
  );
}
