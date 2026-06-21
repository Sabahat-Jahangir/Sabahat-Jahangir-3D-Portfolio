import "./Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2 className="section-heading">
          My career <span>&</span> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Graphics Designer</h4>
                <h5>FAST NUCES | Part-time</h5>
              </div>
              <h3>Jun 2023 - Aug 2024</h3>
            </div>
            <p>
              Crafted 15+ academic and promotional materials that directly boosted
              departmental event participation by 30%. Maintained consistent
              branding across digital and print platforms using Canva and Adobe tools.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Teaching Assistant</h4>
                <h5>FAST NUCES | Part-time</h5>
              </div>
              <h3>Aug 2024 - Jan 2025</h3>
            </div>
            <p>
              Personally mentored 40+ junior students across programming and
              database labs, helping improve their coding efficiency by 25%.
              Supported faculty in lab delivery and troubleshot real SQL and
              Python problems in live sessions.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research Assistant</h4>
                <h5>FAST NUCES | Under Dr. Anwar Shah</h5>
              </div>
              <h3>Jan 2026 - Present</h3>
            </div>
            <p>
              Designing and evaluating Multi-Pipeline RAG architectures to push
              retrieval precision beyond standard flat RAG. Simultaneously
              researching adversarial backdoor threats in ML models — analyzing
              how adversarial triggers manipulate model behavior and building
              strategies to detect and reduce those risks.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;