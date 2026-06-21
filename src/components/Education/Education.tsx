import "./Education.css";

const Education = () => {
    return (
        <div className="education-section section-container" id="education">
            <div className="education-container">
                <h2 className="section-heading">
                    Education <span>&</span> Certifications
                </h2>
                <div className="education-info">
                    <div className="education-timeline">
                        <div className="education-dot"></div>
                    </div>

                    <div className="education-info-box">
                        <div className="education-info-in">
                            <div className="education-role">
                                <h4>BS Computer Science</h4>
                                <h5>FAST NUCES, Pakistan</h5>
                            </div>
                            <h3>2022 – 2026</h3>
                        </div>
                        <p>
                            Specialization in Cybersecurity, Cloud Computing, Networks, and AI. Maintaining a CGPA of 3.1/4.0 while actively contributing to research and academic work.
                        </p>
                    </div>

                    <div className="education-info-box">
                        <div className="education-info-in">
                            <div className="education-role">
                                <h4>Google Cybersecurity Professional Certificate</h4>
                                <h5>Coursera — Google</h5>
                            </div>
                            <h3>2024</h3>
                        </div>
                        <p>
                            6-month specialization covering threat analysis, incident response, IAM, SIEM tools, and security operations fundamentals.
                        </p>
                    </div>

                    <div className="education-info-box">
                        <div className="education-info-in">
                            <div className="education-role">
                                <h4>Google AI Essentials</h4>
                                <h5>Coursera — Google</h5>
                            </div>
                            <h3>2024</h3>
                        </div>
                        <p>
                            Covered practical AI concepts, responsible AI use, and integrating AI tools into real-world workflows.
                        </p>
                    </div>

                    <div className="education-info-box">
                        <div className="education-info-in">
                            <div className="education-role">
                                <h4>Ubuntu Linux Certification</h4>
                                <h5>Coursera</h5>
                            </div>
                            <h3>2024</h3>
                        </div>
                        <p>
                            Hands-on Linux system administration, shell scripting, file permissions, and secure system operations on Ubuntu.
                        </p>
                    </div>

                    <div className="education-info-box">
                        <div className="education-info-in">
                            <div className="education-role">
                                <h4>Oracle SQL Certification</h4>
                                <h5>Coursera</h5>
                            </div>
                            <h3>2023</h3>
                        </div>
                        <p>
                            Database design, PL/SQL programming, query optimization, and relational data modeling using Oracle.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Education;