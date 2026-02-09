import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";

import {
  FaSmile,
  FaHeadset,
  FaCalendarAlt,
  FaBriefcase,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
  FaCode,
  FaMobileAlt,
  FaShoppingCart,
  FaCloud,
  FaMicrochip,
  FaChartLine,
} from "react-icons/fa";

import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  /* ================= STATS DATA ================= */
  const statsData = [
    { icon: <FaSmile />, value: "100%", label: "Client Satisfaction" },
    { icon: <FaHeadset />, value: "24/7", label: "Support Available" },
    { icon: <FaCalendarAlt />, value: "6+", label: "Months Experience" },
    { icon: <FaBriefcase />, value: "10+", label: "Projects Completed" },
  ];

  /* ================= FORM STATE ================= */
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Message sent successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          service: "",
          message: "",
        });
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      alert("Server error");
      console.error(error);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1>Building Digital Solutions</h1>
          <p>Innovative Software • Scalable Systems • Modern Design</p>

          <div className="hero-buttons">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/contact")}
              className="hero-btn"
            >
              Get Started
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/portfolio")}
              className="hero-btn"
            >
              Our Work
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* ================= STATS SECTION (FIXED) ================= */}
      <section className="stats-section">
        <div className="stats-marquee">
          <div className="stats-track">
            
            {/* FIRST ROW */}
            <div className="stats-row">
              {statsData.map((item, index) => (
                <div className="stat-card" key={index}>
                  <span className="stat-icon">{item.icon}</span>
                  <div>
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* DUPLICATE ROW (REQUIRED FOR SMOOTH LOOP) */}
            <div className="stats-row">
              {statsData.map((item, index) => (
                <div className="stat-card" key={`dup-${index}`}>
                  <span className="stat-icon">{item.icon}</span>
                  <div>
                    <h3>{item.value}</h3>
                    <p>{item.label}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <div className="services-header">
          <h2>Our Services</h2>
          <p>What we offer to help your business grow</p>
        </div>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon"><FaCode /></div>
            <h3>Web Development</h3>
            <p>Custom web apps with modern frontend & backend.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaMobileAlt /></div>
            <h3>Mobile App Development</h3>
            <p>Android & iOS cross-platform solutions.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaShoppingCart /></div>
            <h3>E-commerce Solutions</h3>
            <p>Secure and scalable online stores.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaCloud /></div>
            <h3>Cloud Solutions</h3>
            <p>DevOps and cloud infrastructure setup.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaMicrochip /></div>
            <h3>IoT Development</h3>
            <p>Smart automation and integrations.</p>
          </div>

          <div className="service-card">
            <div className="service-icon"><FaChartLine /></div>
            <h3>Digital Marketing</h3>
            <p>SEO, ads & content marketing.</p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (UNCHANGED) */}
      <section className="contact-main">
            <div className="contact-wrapper">

                {/* LEFT FORM */}
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Harry Potter"
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="harrypoter@email.com"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 21346 50987"
                            />
                        </div>

                        <div className="form-group">
                            <label>Company</label>
                            <input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Your Company Inc."
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Service</label>
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                        >
                            <option value="">Select a service you're interested in</option>
                            <option>Web Development</option>
                            <option>Mobile App Development</option>
                            <option>UI/UX Design</option>
                            <option>Cloud Solutions</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Message</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project..."
                        />
                    </div>

                    <button type="submit" className="send-btn">
                        Send Message
                    </button>
                </form>

                {/* RIGHT INFO (UNCHANGED) */}
                <div className="contact-right">
                    <div className="info-card">
                        <span className="info-icon"><FaMapMarkerAlt /></span>
                        <div>
                            <h4>Our Location</h4>
                            <p>Osmanabad, 413501, Maharashtra<br />Pune, 411048, Maharashtra</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <span className="info-icon"><FaPhoneAlt /></span>
                        <div>
                            <h4>Phone Number</h4>
                            <p>7756842026 | 7414987486</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <span className="info-icon"><FaEnvelope /></span>
                        <div>
                            <h4>Email Address</h4>
                            <p>fayzoratechnologies@gmail.com</p>
                        </div>
                    </div>

                    <div className="info-card">
                        <span className="info-icon"><FaClock /></span>
                        <div>
                            <h4>Business Hours</h4>
                            <p>Mon–Fri: 9AM–6PM<br />Sat: 10AM–4PM</p>
                        </div>
                    </div>

                    <div className="social-card">
                        <h4>Follow Us</h4>
                        <div className="social-icons">
                            <a href="https://www.linkedin.com/company/fayzora-technologies"><FaLinkedinIn /></a>
                            <a href="https://www.instagram.com/fayzora_official?utm_source=qr&igsh=eHZnanF6eWtkY3Ft"><FaInstagram /></a>
                            <a href="#"><FaGithub /></a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    </>
  );
};

export default Home;
