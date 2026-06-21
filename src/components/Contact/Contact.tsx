import "./Contact.css";
import { MdEmail } from "react-icons/md";
import { FaLinkedinIn, FaGithub, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">

        <div className="contact-left">
          <div className="contact-status-row">
            <span className="contact-available">
              <span className="contact-dot"></span>
              Available for Opportunities
            </span>
            <a href="mailto:sabahat.jahangir.tech@gmail.com" className="contact-connect-btn">
              CONNECT
            </a>
          </div>

          <h2 className="section-heading">Let's Work<br />Together</h2>
          <div className="contact-divider"></div>

          <p className="contact-desc">
            I'm open to internships, research collaborations, and entry-level
            roles in AI, Cloud Engineering, or Cybersecurity. If you're building
            something meaningful in these spaces, I'd genuinely love to
            contribute and grow with your team.
          </p>
        </div>

        <div className="contact-right">
          <a href="mailto:sabahat.jahangir.tech@gmail.com" className="contact-card" data-cursor="disable">
            <div className="contact-card-icon email-icon">
              <MdEmail size={20} />
            </div>
            <div className="contact-card-info">
              <span className="contact-card-label">DIRECT EMAIL</span>
              <span className="contact-card-value">sabahat.jahangir.tech@gmail.com</span>
            </div>
          </a>

          <a href="https://www.linkedin.com/in/sabahatjahangir" target="_blank" rel="noreferrer" className="contact-card" data-cursor="disable">
            <div className="contact-card-icon linkedin-icon">
              <FaLinkedinIn size={18} />
            </div>
            <div className="contact-card-info">
              <span className="contact-card-label">PROFESSIONAL NETWORK</span>
              <span className="contact-card-value">linkedin.com/in/sabahatjahangir</span>
            </div>
          </a>

          <a href="https://wa.me/923348133008" target="_blank" rel="noreferrer" className="contact-card" data-cursor="disable">
            <div className="contact-card-icon whatsapp-icon">
              <FaWhatsapp size={20} />
            </div>
            <div className="contact-card-info">
              <span className="contact-card-label">INSTANT MESSAGE</span>
              <span className="contact-card-value">+92-334-8133008</span>
            </div>
          </a>

          <a href="https://github.com/sabahat-jahangir" target="_blank" rel="noreferrer" className="contact-card" data-cursor="disable">
            <div className="contact-card-icon github-icon">
              <FaGithub size={20} />
            </div>
            <div className="contact-card-info">
              <span className="contact-card-label">CODEBASE</span>
              <span className="contact-card-value">github.com/sabahat-jahangir</span>
            </div>
          </a>
        </div>

      </div>
    </div>
  );
};

export default Contact;