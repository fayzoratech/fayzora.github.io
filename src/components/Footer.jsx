import "../styles/Footer.css";
import { FaLinkedinIn, FaInstagram, FaGithub, } from "react-icons/fa6";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";

const Footer = () => {
    return (
        <footer className="footer">
        <div className="footer-container">

           {/* Company Info */}
            <div className="footer-box">
            <h2 className="footer-logo">Fayzora Technology </h2>
            <p>
                Innovative digital solutions provider specializing in web
                development, mobile apps, and digital transformation services.
            </p>

            <div className="social-icons">
                <a href="https://www.linkedin.com/company/fayzora-technologies"><FaLinkedinIn /></a>
                <a href="https://www.instagram.com/fayzora_official?utm_source=qr&igsh=eHZnanF6eWtkY3Ft"><FaInstagram /></a>
                <a href="#"><FaGithub /></a>
            </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
            <h3>Quick Links</h3>
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="/services">Services</a></li>
                <li><a href="/portfolio">Portfolio</a></li>
                <li><a href="/contact">Contact</a></li>
            </ul>
        </div>


        {/* Services */}
        <div className="footer-box">
            <h3>Services</h3>
            <ul>
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>E-commerce Solutions</li>
            <li>Cloud Solutions</li>
            <li>IoT Development</li>
            </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-box">
            <h3>Contact Info</h3>
            <p><MdLocationOn /> pune, Maharashtra, India</p>
            <p><MdPhone /> +91 7414987486</p>
            <p><MdEmail /> fayzoratechnologies@gmail.com</p>
        </div>

        </div>

      {/* Bottom Bar */}
        <div className="footer-bottom">
        © 2026 Fayzora Technologies. All rights reserved.
        </div>
    </footer>
    );
};

export default Footer; 