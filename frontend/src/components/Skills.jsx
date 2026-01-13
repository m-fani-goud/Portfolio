export default function Skills() {
  const skills = [
    "HTML", "CSS", "JavaScript", "React JS", "Node JS",
    "REST API", "Python", "Java",
    "Machine Learning", "MongoDB", "MySQL", "Excel"
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
