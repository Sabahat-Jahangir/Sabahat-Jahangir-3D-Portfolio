import { PropsWithChildren } from "react";
import "./Landing.css";

const Landing = ({ children }: PropsWithChildren) => {

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-content">
            <h2 className="landing-hello">Assalamo Alaikum, Hi, I am</h2>
            <h1 className="landing-name">SABAHAT JAHANGIR</h1>
            <h3 className="landing-title">AI, Cloud &amp; Cybersecurity</h3>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
