import "../styles/Services.css";
import {
  FaCode,
  FaMobileAlt,
  FaShoppingCart,
  FaCloud,
  FaMicrochip,
  FaChartLine,
  FaLightbulb,
  FaClipboardList,
  FaBug,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

const technologies = [
  { name: "Python", img: "/techlogos/python.png" },
  { name: "Flutter", img: "/techlogos/flutter.png" },
  { name: "AWS", img: "/techlogos/aws.png" },
  { name: "Docker", img: "/techlogos/docker.png" },
  { name: "PHP", img: "/techlogos/php.png" },
  { name: "React", img: "/techlogos/react.png" },
  { name: "Node.js", img: "/techlogos/node.js.png" },
  { name: "Angular", img: "/techlogos/angular.png" },
  { name: "Laravel", img: "/techlogos/laravel.png" },
];

const Services = () => {
  return (
    <>
    <section className="services-hero">
  <div className="services-hero-content">
    <h1>Our Services</h1>
    <p>
      We build scalable, secure, and high-performance digital solutions
      designed to grow your business faster.
    </p>
  </div>
</section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="services-section">

        <div className="services-grid">
          <div className="service-card">
            <div className="icon"><FaCode /></div>
            <h3>Web Development</h3>
            <p>Custom web applications with modern tech stack.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>Responsive Design</li>
              <li>Cross-browser Compatibility</li>
              <li>SEO Optimization</li>
              <li>Performance Optimization</li>
              <li>Secure Coding</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="icon"><FaMobileAlt /></div>
            <h3>Mobile App Development</h3>
            <p>Native and cross-platform mobile apps.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>iOS Development</li>
              <li>Android Development</li>
              <li>UI/UX Design</li>
              <li>App Store Optimization</li>
              <li>React Native</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="icon"><FaShoppingCart /></div>
            <h3>E-commerce Solutions</h3>
            <p>Complete online store solutions.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>Payment Gateway Integration</li>
              <li>Inventory Management</li>
              <li>Order Processing</li>
              <li>Customer Management</li>
              <li>Analytics & Reporting</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="icon"><FaCloud /></div>
            <h3>Cloud Solutions</h3>
            <p>Scalable cloud infrastructure solutions.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>AWS Services</li>
              <li>Azure Solutions</li>
              <li>Google Cloud Platform</li>
              <li>DevOps Implementation</li>
              <li>Infrastructure as Code</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="icon"><FaMicrochip /></div>
            <h3>IoT Development</h3>
            <p>Smart automation and device connectivity.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>Sensor Integration</li>
              <li>Data Analytics</li>
              <li>Real-time Monitoring</li>
              <li>Device Management</li>
              <li>API Development</li>
            </ul>
          </div>

          <div className="service-card">
            <div className="icon"><FaChartLine /></div>
            <h3>Digital Marketing</h3>
            <p>Boost your online presence.</p>
            <h4>What We Offer:</h4>
            <ul className="service-list">
              <li>SEO Services</li>
              <li>Social Media Marketing</li>
              <li>Content Marketing</li>
              <li>PPC Advertising</li>
              <li>Analytics & Reporting</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= DEVELOPMENT PROCESS SECTION ================= */}
      <section className="process-section">
        <div className="process-header">
          <h2>Our Development Process</h2>
          <p>A proven methodology that ensures successful project delivery</p>
        </div>

        <div className="process-grid">
          <div className="process-card">
            <div className="process-icon"><FaLightbulb /></div>
            <h3>Discovery</h3>
            <p>We analyze requirements and define project scope.</p>
            <span className="process-step">Step 1</span>
          </div>

          <div className="process-card">
            <div className="process-icon"><FaClipboardList /></div>
            <h3>Planning</h3>
            <p>We craft timelines and allocate resources efficiently.</p>
            <span className="process-step">Step 2</span>
          </div>

          <div className="process-card">
            <div className="process-icon"><FaCode /></div>
            <h3>Development</h3>
            <p>Clean, scalable code using modern technologies.</p>
            <span className="process-step">Step 3</span>
          </div>

          <div className="process-card">
            <div className="process-icon"><FaBug /></div>
            <h3>Testing</h3>
            <p>QA testing to ensure reliability across devices.</p>
            <span className="process-step">Step 4</span>
          </div>

          <div className="process-card">
            <div className="process-icon"><FaRocket /></div>
            <h3>Deployment</h3>
            <p>CI/CD setup and smooth production launch.</p>
            <span className="process-step">Step 5</span>
          </div>

          <div className="process-card">
            <div className="process-icon"><FaHeadset /></div>
            <h3>Support</h3>
            <p>Ongoing monitoring and long-term support.</p>
            <span className="process-step">Step 6</span>
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES WE USE ================= */}
      <section className="services-tech">
        <div className="services-tech-header">
          <h2>Technologies We Use</h2>
          <p>Cutting-edge technologies and frameworks for modern solutions</p>
        </div>

        <div className="services-tech-slider">
          <div className="services-tech-track">
            {[...technologies, ...technologies].map((tech, index) => (
              <div className="services-tech-card" key={index}>
                <img src={tech.img} alt={tech.name} />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
