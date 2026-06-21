import { useEffect, useRef } from "react";
import "./WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          
          {/* CARD 1: CLOUD & DEVOPS (Top) */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>CLOUD &amp; DEVOPS</h3>
              <h4>AWS Infrastructure &amp; Automation</h4>
              <p>
                Designing scalable AWS infrastructure with EC2, S3, VPC, and IAM. 
                Implementing Infrastructure as Code with CloudFormation and Terraform, 
                with a focus on cost optimization, monitoring, and security best practices.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">AWS (EC2, S3, RDS, Lambda)</div>
                <div className="what-tags">CloudFormation</div>
                <div className="what-tags">Terraform</div>
                <div className="what-tags">CloudWatch</div>
                <div className="what-tags">IAM</div>
                <div className="what-tags">VPC</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">CI/CD Pipelines</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* CARD 2: CYBERSECURITY */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>CYBERSECURITY &amp; FORENSICS</h3>
              <h4>Vulnerability Assessment &amp; Digital Investigation</h4>
              <p>
                Conducting vulnerability assessments, web security testing, and digital forensics 
                investigations. Skilled in log analysis, OSINT research, and implementing secure 
                coding practices to protect systems against threats.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Vulnerability Assessment</div>
                <div className="what-tags">Web Security Testing</div>
                <div className="what-tags">Digital Forensics</div>
                <div className="what-tags">Wireshark</div>
                <div className="what-tags">Nmap</div>
                <div className="what-tags">OSINT Research</div>
                <div className="what-tags">Cryptography</div>
                <div className="what-tags">Steganography</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>

          {/* CARD 3: AI & MACHINE LEARNING */}
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI &amp; MACHINE LEARNING</h3>
              <h4>Computer Vision &amp; Generative AI Systems</h4>
              <p>
                Building AI-powered solutions including real-time accident detection systems 
                using CNN and LSTM. Researching Retrieval-Augmented Generation (RAG) systems 
                and investigating backdoor threats and adversarial vulnerabilities in AI models.
              </p>
              <h5>Skillset &amp; tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Deep Learning</div>
                <div className="what-tags">CNN</div>
                <div className="what-tags">LSTM</div>
                <div className="what-tags">Computer Vision</div>
                <div className="what-tags">RAG Systems</div>
                <div className="what-tags">LLM Security</div>
                <div className="what-tags">Python</div>
                <div className="what-tags">AI Security</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}