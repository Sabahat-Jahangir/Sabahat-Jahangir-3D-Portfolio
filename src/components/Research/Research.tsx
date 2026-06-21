import "./Research.css";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Research = () => {
    const cardRef = useRef<HTMLDivElement>(null);
    const headingRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Card reveals
        if (cardRef.current) {
            gsap.fromTo(cardRef.current,
                { opacity: 0, y: 40, scale: 0.98 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: cardRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }

        // Heading reveals
        if (headingRef.current) {
            gsap.fromTo(headingRef.current,
                { opacity: 0, x: -20 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }
    }, []);

    return (
        <div className="research-section section-container" id="research">
            <div className="research-container">

                <p className="research-label">RESEARCH WORK</p>

                <h2 className="research-heading" ref={headingRef}>
                    AI Security<span> &amp; RAG</span> Research
                </h2>

                <div className="research-card" ref={cardRef}>
                    {/* Top bar glow */}
                    <div className="research-glow"></div>

                    {/* Badges */}
                    <div className="research-badges">
                        <span className="badge badge-ieee">AI Security</span>
                        <span className="badge badge-conf">RAG Systems</span>
                        <span className="badge badge-open">In Progress</span>
                    </div>

                    {/* Research Title */}
                    <h3 className="research-title">
                        Topic-Aware Retrieval-Augmented Generation (RAG) Framework &amp; Backdoor Threat Analysis in AI Models
                    </h3>

                    <p className="research-author">Sabahat Jahangir · Research Assistant, FAST NUCES (under Dr. Anwar Shah)</p>

                    {/* Divider */}
                    <div className="research-divider"></div>

                    {/* Meta Grid */}
                    <div className="research-meta">
                        <div className="meta-item">
                            <span className="meta-label">RESEARCH AREA</span>
                            <span className="meta-value">Generative AI · Information Retrieval · AI Security</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">STATUS</span>
                            <span className="meta-value">Active Research · Jan 2026 – Present</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">INSTITUTION</span>
                            <span className="meta-value">FAST National University of Computer &amp; Emerging Sciences</span>
                        </div>
                        <div className="meta-item">
                            <span className="meta-label">SUPERVISOR</span>
                            <span className="meta-value">Dr. Anwar Shah</span>
                        </div>
                    </div>

                    {/* Research Description */}
                    <p className="research-abstract">
                        Designing and evaluating a Topic-Aware Retrieval-Augmented Generation (RAG) system that leverages clustering techniques — PCA, UMAP, and KMeans to intelligently route queries into relevant topic domains, significantly improving retrieval precision over standard flat RAG architectures. The system implements a multi-stage retrieval pipeline combining KD-tree routing, HNSW search, and paragraph-level re-ranking with structured prompt generation to enhance context relevance and LLM answer accuracy.
                    </p>

                    <p className="research-abstract" style={{ marginTop: "12px" }}>
                        Concurrently investigating backdoor threats and adversarial vulnerabilities in machine learning models. The research focuses on how adversarial triggers can alter model behavior, with an emphasis on detection strategies and mitigation techniques to strengthen the security and robustness of AI systems against hidden threats.
                    </p>

                    {/* Tags */}
                    <div className="research-tags">
                        <span>Retrieval-Augmented Generation</span>
                        <span>AI Security</span>
                        <span>Backdoor Threats</span>
                        <span>Multi-Pipeline RAG</span>
                        <span>Clustering (PCA · UMAP · KMeans)</span>
                        <span>LLM Security</span>
                        <span>Adversarial Triggers</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Research;