import "./Footer.css";
import { FaGithub, FaLinkedinIn, FaWhatsapp, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
    return (
        <footer className="footer">
            {/* Left: Name + Roles */}
            <div className="footer-left">
                <span className="footer-name">Sabahat Jahangir</span>
                <span className="footer-roles">
                    Cybersecurity &amp; Cloud Enthusiast &middot; AI Security Researcher &middot; CS Student
                </span>
            </div>

            {/* Center: Icon buttons */}
            <div className="footer-icons">
                <a 
                    href="https://github.com/sabahat-jahangir" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="footer-icon-btn" 
                    aria-label="GitHub" 
                    data-cursor="disable"
                >
                    <FaGithub size={16} />
                </a>
                <a 
                    href="https://linkedin.com/in/sabahat-jahangir" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="footer-icon-btn" 
                    aria-label="LinkedIn" 
                    data-cursor="disable"
                >
                    <FaLinkedinIn size={16} />
                </a>
                <a 
                    href="https://wa.me/923348133008" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="footer-icon-btn" 
                    aria-label="WhatsApp" 
                    data-cursor="disable"
                >
                    <FaWhatsapp size={16} />
                </a>
                <a 
                    href="mailto:sabahat.jahangir.tech@gmail.com" 
                    className="footer-icon-btn" 
                    aria-label="Email" 
                    data-cursor="disable"
                >
                    <MdEmail size={17} />
                </a>
                <a 
                    href="tel:+923348133008" 
                    className="footer-icon-btn" 
                    aria-label="Phone" 
                    data-cursor="disable"
                >
                    <FaPhone size={14} />
                </a>
            </div>

            {/* Right: Copyright + Location */}
            <div className="footer-right">
                <span>© 2026 Sabahat Jahangir &middot; Pakistan</span>
            </div>
        </footer>
    );
};

export default Footer;