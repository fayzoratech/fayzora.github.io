import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "../styles/Navbar.css";

const Navbar = () => {

  const navVariants = {
    hidden: { y: -80, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.nav
      className="navbar"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      {/* PILL CONTAINER */}
      <div className="nav-inner">

        {/* LOGO */}
        <div className="logo"><img src="/logo.png" alt="Fayzora Technologies Logo" /></div>

        {/* LINKS */}
        <ul className="nav-links">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>
              Services
            </NavLink>
          </li>

          <li>
            <NavLink to="/portfolio" className={({ isActive }) => isActive ? "active" : ""}>
              Portfolio
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
              Contact
            </NavLink>
          </li>
        </ul>

      </div>
    </motion.nav>
  );
};

export default Navbar;
