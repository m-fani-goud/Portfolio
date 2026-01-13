import { motion } from "framer-motion";

export default function Certificates() {
  return (
    <motion.section
      id="certificates"
      className="certificates-section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="certificates-title">Certificates</h2>

      <div className="certificates-container">
        <div className="certificate-card">Be10x – AI Tools Workshop (2025)</div>
        <div className="certificate-card">HP LIFE – Data Science & Analytics (2025)</div>
        <div className="certificate-card">Udemy – HTML for Beginners (2024)</div>
        <div className="certificate-card">Simplilearn – Introduction to AI (2023)</div>
        <div className="certificate-card">HP LIFE – AI for Beginners (2025)</div>
      </div>
    </motion.section>
  );
}
