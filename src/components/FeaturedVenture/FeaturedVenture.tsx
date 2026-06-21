import "./FeaturedVenture.css";
import { MdLanguage } from "react-icons/md";

const FeaturedVenture = () => {
    return (
        <div className="venture-section section-container" id="venture">
            <div className="venture-container">

                {/* Section Label */}
                <p className="section-label">FEATURED PROJECT</p>

                {/* Main Heading */}
                <h2 className="section-heading">
                    RoadGuard<span> AI</span>
                </h2>

                {/* Split layout */}
                <div className="venture-body">
                    {/* Left: Info */}
                    <div className="venture-info">
                        <p className="venture-category">AI · Computer Vision · Deep Learning</p>
                        <p className="venture-status">🟢 ACTIVE &nbsp;·&nbsp; Final Year Project &nbsp;·&nbsp; Research-Driven</p>
                        <p className="venture-desc">
                            RoadGuard-AI is a real-time surveillance-based accident detection system that uses CNN and LSTM 
                            architectures to analyze CCTV and uploaded video streams, identifying traffic collisions within 3–5 seconds. 
                            The system generates multi-channel alerts via SMS, Email, and WhatsApp, and includes a comprehensive 
                            dashboard for monitoring, severity classification, and video snippet storage.
                        </p>
                        <div className="venture-tags">
                            <span>AI</span>
                            <span>Computer Vision</span>
                            <span>CNN + LSTM</span>
                            <span>Real-Time Detection</span>
                            <span>Smart Cities</span>
                        </div>
                        <a
                            href="https://github.com/Sabahat-Jahangir/RoadGuard-AI-Real-Time-AI-Based-Accident-Detection-and-Emergency-Alert-System"
                            target="_blank"
                            rel="noreferrer"
                            className="venture-link"
                        >
                            <MdLanguage size={18} />
                            github.com/sabahat-jahangir/roadguard-ai
                        </a>
                    </div>

                    {/* Right: 3D Character */}
                    <div className="venture-visual">
                        <div className="venture-character-container">
                            <video
                                src="/images/featured 1.mp4"
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="venture-video"
                            />
                        </div>
                    </div>
                </div>
                <div className="venture-divider"></div>
            </div>
        </div>
    );
};
export default FeaturedVenture;