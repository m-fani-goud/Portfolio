import { motion } from "framer-motion";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      style={{ backgroundColor: "#111" }}
    >
      <h2 className="skills-title">Projects</h2>

      <div className="education-container">
        <div className="education-card">
          <h3>Used Car Price Prediction</h3>
          <h4>Machine Learning | Python | Flask</h4>
          <p>
            Predicts used car prices based on brand, model, year, mileage,
            fuel type, transmission, and ownership details.
          </p>
        </div>

        <div className="education-card">
          <h3>Online Employee Leave Management System</h3>
          <h4>Web Application</h4>
          <p>
            Automates employee leave requests, approvals, tracking, and
            management within an organization.
          </p>
        </div>

        <div className="education-card">
          <h3>Email Spam Detection</h3>
          <h4>Machine Learning | Naive Bayes</h4>
          <p>
            Classifies emails as spam or ham based on content analysis
            using machine learning techniques.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
