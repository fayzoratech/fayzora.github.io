import { motion } from "framer-motion";
import "../styles/About.css";

const About = () => {
    return (
        <section className="about-page">

            {/* Header Section */}
            <div className="about-hero">
                <motion.h1
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    About Fayzora Technology
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                >
                    Innovation, Excellence, and Digital Transformation
                </motion.p>
            </div>

            {/* Mission & Vision */}
            <div className="about-cards">
                <motion.div className="about-card" whileHover={{ y: -8 }}>
                    <div className="icon-circle">🎯</div>
                    <h3>Our Mission</h3>
                    <p>
                        To empower businesses with cutting-edge digital solutions
                        that drive growth and efficiency.
                    </p>
                </motion.div>

                <motion.div className="about-card" whileHover={{ y: -8 }}>
                    <div className="icon-circle">🚀</div>
                    <h3>Our Vision</h3>
                    <p>
                        To become a globally recognized technology partner
                        known for innovation and reliability.
                    </p>
                </motion.div>
            </div>

            {/* Why Choose Us */}
            <section className="why-us">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Why Choose Us?
                </motion.h2>

                <p className="why-subtitle">
                    We bring unique advantages that set us apart in the digital solutions space
                </p>

                <div className="why-grid">
                    <div className="why-card">
                        <span className="why-icon">🚀</span>
                        <h4>Rapid Development</h4>
                        <p>Faster time-to-market with high quality results.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">🛡️</span>
                        <h4>Security First</h4>
                        <p>Industry-leading practices ensure top-notch security.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">🎧</span>
                        <h4>24/7 Support</h4>
                        <p>Round-the-clock assistance to keep your business running.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">📈</span>
                        <h4>Scalable Solutions</h4>
                        <p>Our systems grow seamlessly with your business.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">👥</span>
                        <h4>Expert Team</h4>
                        <p>Skilled professionals with latest tech expertise.</p>
                    </div>

                    <div className="why-card">
                        <span className="why-icon">💰</span>
                        <h4>Cost Effective</h4>
                        <p>Transparent pricing with high ROI delivery.</p>
                    </div>
                </div>
            </section>

            {/* Meet Our Team */}
<section className="team-section">
    <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
    >
        Meet Our Team
    </motion.h2>

    <p className="team-subtitle">
        The talented individuals behind our success
    </p>

    <div className="team-grid">
        {/* Team Card 1 */}
        <motion.div className="team-card" whileHover={{ y: -10 }}>
            <div className="team-avatar">R</div>

            <h3>Rehan Sayyad</h3>
            <span className="team-role">
                Founder & CEO - Technologies And Production
            </span>

            <p className="team-desc">
                An expert in transforming technical strategy into high-quality products.
                BTech in Computer Science with 1+ years of experience in full-stack development,
                A passion for steering the production pipeline, from initial code to final
                deployment, guarantees precision and excellence.
            </p>

            <ul className="team-info">
                <li><strong>Education:</strong> BTech in Computer Science and Engineering</li>
                <li><strong>Experience:</strong> 1+ years in Technology and Business Strategy</li>
                <li><strong>Expertise:</strong> Full-Stack Development, Product Strategy,
                    Technology Innovation, Business Growth</li>
            </ul>

            <div className="team-social">
                <i className="fab fa-linkedin"></i>
                <i className="fab fa-github"></i>
            </div>
        </motion.div>

        {/* Team Card 2 */}
        <motion.div className="team-card" whileHover={{ y: -10 }}>
            <div className="team-avatar">S</div>

            <h3>Saqib Momin</h3>
            <span className="team-role">
                Co-Founder & CEO - Technologies And Business Strategy
            </span>

            <p className="team-desc">
                Dynamic leader with a strong foundation in technology and business strategy.
                BTech in Mechanical Engineering with 1+ years of experience in full-stack development,
                product innovation, and business growth initiatives.
            </p>

            <ul className="team-info">
                <li><strong>Education:</strong> BTech in Mechanical Engineering</li>
                <li><strong>Experience:</strong> 1+ years in Technology and Business Strategy</li>
                <li><strong>Expertise:</strong>
                    Technology Innovation, Business Growth</li>
            </ul>

            <div className="team-social">
                <i className="fab fa-linkedin"></i>
                <i className="fab fa-github"></i>
            </div>
        </motion.div>
    </div>
</section>

{/* Call To Action */}
<section className="about-cta">
    <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
    >
        Ready to Work With Us?
    </motion.h2>

    <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
    >
        Let's discuss your project and see how we can help you achieve your goals.
    </motion.p>

    <div className="cta-buttons">
        <motion.a
            href="/contact"
            className="cta-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            Get Started
        </motion.a>

        <motion.a
            href="/portfolio"
            className="cta-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            Our Work
        </motion.a>
    </div>
</section>
        </section>
    );
};

export default About;
