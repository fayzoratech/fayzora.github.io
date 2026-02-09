import { useState } from "react";
import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaLinkedinIn,
    FaInstagram,
    FaGithub,
} from "react-icons/fa";

import "../styles/Contact.css";

const Contact = () => {

    /* ============ FORM STATE ============ */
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
            const response = await fetch("http://localhost:5000/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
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
            console.error(error);
            alert("Server error");
        }
    };

    return (
    <>
      {/* ================= CONTACT HEADER ================= */}
        <section className="contact-hero">
            <h1>Get in Touch</h1>
            <p>
                Have a question or a project in mind? We'd love to hear from you.
            </p>
        </section>

        {/* ================= CONTACT FORM SECTION ================= */}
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

export default Contact;
