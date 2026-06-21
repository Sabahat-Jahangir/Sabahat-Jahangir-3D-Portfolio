import "./About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am a Graduate <b>Computer Science student from FAST NUCES</b> passionate about <b>AI, Cloud Computing, and Cybersecurity</b>. I build at the intersection of intelligent systems and secure infrastructure.
        </p>

        <p className="para">
          My experience spans <b>AWS cloud architecture</b>, <b>LLM security research</b> (RAG systems & backdoor detection), and hands-on cybersecurity work including vulnerability assessment, digital forensics, and ethical hacking practices.
        </p>

        <p className="para">
          Currently working as a <b>Research Assistant</b> under Dr. Anwar Shah, exploring adversarial threats in AI models and building secure, topic-aware RAG pipelines.
        </p>
      </div>
    </div>
  );
};

export default About;