import "../styles/Portfolio.css";

const projects = [
  {
    id: 1,
    title: "Company Website",
    description: "A responsive website built for an IT company showcasing services and portfolio.",
    image: "/project_dashboard_1.png", // Company Website
    link: "#"
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with secure payment integration.",
    image: "/project_dashboard_2.png", // E-Commerce Platform
    link: "#"
  },
  {
    id: 3,
    title: "Mobile App UI",
    description: "A sleek mobile app interface design with interactive prototypes.",
    image: "/project_dashboard_3.png", // Mobile App UI
    link: "#"
  },
  {
    id: 4,
    title: "Cloud Services Dashboard",
    description: "Dashboard for managing cloud infrastructure and monitoring usage.",
    image: "/project_dashboard_4.png", // Cloud Services Dashboard
    link: "#"
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio-page">
      <h2>Our Projects</h2>
      <p>Check out some of the IT dashboards and projects we have developed.</p>

      <div className="portfolio-list">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} className="btn">Our Work</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
