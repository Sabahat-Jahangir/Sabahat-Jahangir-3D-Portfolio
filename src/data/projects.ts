export const projects = [
  // ⭐ FEATURED PROJECTS
  {
    title: "AWS Two-Tier Architecture Deployment",
    category: "Cloud Infrastructure · Hands-On Implementation",
    description:
      "A hands-on AWS Two-Tier Architecture deployment project demonstrating real-world cloud infrastructure design with VPC, EC2, RDS, and secure networking. Includes fully documented step-by-step implementation.",
    tools: "AWS, VPC, EC2, RDS, Cloud Computing, Networking",
    image: "/images/aws-infrastructure.png",
    github: "https://github.com/sabahat-jahangir/AWS-Two-Tier-Architecture-Deployment-Hands-On-Implementation-",
    featured: true,
  },
  {
    title: "Topic-Aware RAG Framework",
    category: "AI Research · Retrieval-Augmented Generation",
    description:
      "Designed a topic-aware RAG system using clustering techniques (PCA, UMAP, KMeans) to route queries into relevant topic domains. Implements multi-stage retrieval pipeline with KD-tree routing, HNSW search, and paragraph-level re-ranking.",
    tools: "Python, PCA, UMAP, KMeans, KD-Tree, HNSW, AI Research",
    image: "/images/rag-framework.png",
    github: "https://github.com/sabahat-jahangir",
    featured: true,
  },

  // 🧠 AI & DEEP LEARNING
  {
    title: "CycleGAN for Sketch-to-Photo Translation",
    category: "Generative AI · Image Translation",
    description:
      "Custom CycleGAN implementation in PyTorch for unpaired image-to-image translation between sketches and real photographs. Learns bidirectional domain mapping while preserving structural consistency.",
    tools: "PyTorch, CycleGAN, Generative AI, Computer Vision, Jupyter Notebook",
    image: "/images/cyclegan.png",
    github: "https://github.com/sabahat-jahangir/CycleGAN-for-Unpaired-Sketch-To-Photo-Translation-And-Photo-Translation-To-Unpaired-Sketch",
  },
  {
    title: "Diffusion Models for High-Resolution Image Synthesis",
    category: "Generative AI · DDPM Implementation",
    description:
      "Implemented DDPM (Denoising Diffusion Probabilistic Models) from scratch using PyTorch for high-resolution image synthesis and reconstruction. Part of a Generative AI assignment focused on diffusion-based image generation.",
    tools: "PyTorch, DDPM, Diffusion Models, Generative AI, Jupyter Notebook",
    image: "/images/diffusion-models.png",
    github: "https://github.com/sabahat-jahangir/Diffusion-Models-for-High-Resolution-Image-Synthesis-and-Reconstruction",
  },
  {
    title: "GAN Insight: DCGAN vs WGAN-GP",
    category: "Generative AI · Model Comparison",
    description:
      "Interactive deep learning application comparing DCGAN and WGAN-GP for image generation, highlighting differences in training stability and output quality. Allows users to generate images and compare results.",
    tools: "PyTorch, DCGAN, WGAN-GP, Generative AI, Deep Learning",
    image: "/images/gan-insight.png",
    github: "https://github.com/sabahat-jahangir/GAN-Insight-Understanding-Generative-Models-in-Practice-DCGAN-vs-WGAN-GP-",
  },
  {
    title: "Image Caption Generator",
    category: "Computer Vision · NLP",
    description:
      "Deep learning system that analyzes an image and generates a natural language caption using a CNN + Seq2Seq model. Extracts visual features and 'explains' the image word by word using PyTorch.",
    tools: "PyTorch, CNN, Seq2Seq, Computer Vision, NLP, Jupyter Notebook",
    image: "/images/image-caption.png",
    github: "https://github.com/sabahat-jahangir/Image-Caption-Generator",
  },
  {
    title: "Masked Autoencoder (MAE) Image Reconstruction",
    category: "Self-Supervised Learning · Computer Vision",
    description:
      "Self-supervised image reconstruction using Masked Autoencoders (MAE) that hides 75% of an image and learns to fill it back in using pure PyTorch.",
    tools: "PyTorch, MAE, Self-Supervised Learning, Computer Vision, Jupyter Notebook",
    image: "/images/mae.png",
    github: "https://github.com/sabahat-jahangir/Masked-Autoencoder-MAE-Image-Reconstruction",
  },
  {
    title: "VisionShield: AI-Powered Threat Detection",
    category: "Computer Vision · Surveillance",
    description:
      "Real-time gun detection system using YOLOv10 with custom training for surveillance and threat detection applications.",
    tools: "YOLOv10, Computer Vision, Deep Learning, Surveillance, Jupyter Notebook",
    image: "/images/visionshield.png",
    github: "https://github.com/sabahat-jahangir/VisionShield-GunDetect--AI-Powered-Threat-Detection-for-Surveillance",
  },

  // ☁️ CLOUD & DEVOPS
  {
    title: "AWS Scalable Infrastructure Deployment",
    category: "Cloud Infrastructure · IaC",
    description:
      "Designed and implemented scalable, fault-tolerant AWS infrastructure using EC2, S3, and VPC. Applied Infrastructure as Code (CloudFormation) to automate resource deployment with IAM roles, security groups, CloudWatch monitoring, and cost optimization.",
    tools: "AWS EC2, S3, VPC, CloudFormation, IAM, CloudWatch, CloudTrail",
    image: "/images/aws-scalable.png",
    github: "https://github.com/sabahat-jahangir",
  },

  // 🔒 CYBERSECURITY & FORENSICS
  {
    title: "Web Security Vulnerability Lab",
    category: "Cybersecurity · Penetration Testing",
    description:
      "Simulated attack scenarios (CSRF, XSS, SQL Injection) and implemented secure coding practices in Python and PHP environments, reducing exploitable vulnerabilities by 40% in simulated environments.",
    tools: "Python, PHP, Security Testing, Vulnerability Assessment",
    image: "/images/web-security-lab.png",
    github: "https://github.com/sabahat-jahangir",
  },
  {
    title: "Steganography System",
    category: "Digital Forensics · Information Hiding",
    description:
      "Python-based LSB steganography tool for covert data embedding and detection in images. Analyzed security, detectability, and data integrity implications with applications in digital forensics and cybercrime analysis.",
    tools: "Python, Pillow, NumPy, LSB Steganography",
    image: "/images/steganography.png",
    github: "https://github.com/sabahat-jahangir",
  },

  // 🤖 AI ASSISTANTS & BOTS
  {
    title: "Sabgeer AI Assistant",
    category: "AI-Powered Virtual Assistant",
    description:
      "Developed an AI-powered virtual assistant capable of answering student queries with ~85% accuracy using NLP libraries and AI APIs in Python.",
    tools: "Python, NLP, AI APIs, Virtual Assistant",
    image: "/images/sabgeer-ai.png",
    github: "https://github.com/sabahat-jahangir/Sen-Virtual-Assistant-1",
  },

  // 📊 ALGORITHMS & OPTIMIZATION
  {
    title: "Smart Trash Truck Routing System",
    category: "Algorithm Optimization · Smart Cities",
    description:
      "Intelligent waste collection optimization system generating efficient routes based on bin fill levels and road conditions using Minimum Spanning Tree, Dynamic Programming, and B+ Trees for data management.",
    tools: "Python, Algorithms, Data Structures, MST, DP",
    image: "/images/smart-routing.png",
    github: "https://github.com/sabahat-jahangir/Smart-Trash-Truck-Routing-System",
  },
  {
    title: "OptiSolve OR Suite",
    category: "Operations Research · Optimization",
    description:
      "Unified Operations Research solver integrating multiple optimization algorithms including Transportation, Simplex, and Branch and Bound into a single web-based and Python-driven system.",
    tools: "Python, Operations Research, Optimization, Simplex, Branch and Bound",
    image: "/images/optisolve.png",
    github: "https://github.com/sabahat-jahangir/OptiSolve-OR-Suite-Operations-Research-Problem-Solver-",
  },
  {
    title: "Graph Theory Logic Analysis Suite",
    category: "Graph Algorithms · C++",
    description:
      "C++ modular system solving core graph theory and logic problems using BFS, DFS, matrices, and stack-based evaluation across four independent modules. Analyzes relations, graph properties, and logical expressions.",
    tools: "C++, Graph Algorithms, BFS, DFS, Data Structures",
    image: "/images/graph-theory.png",
    github: "https://github.com/sabahat-jahangir/Graph-Theory-Logic-Analysis-Suite-C-Project-",
  },

  // 🗄️ DATABASE SYSTEMS
  {
    title: "E-Commerce Store Database System",
    category: "Database Design · Oracle SQL",
    description:
      "Designed and implemented a complete database solution for an e-commerce platform, including inventory management, customer relationship management, and order processing workflows.",
    tools: "Oracle SQL, PL/SQL, Database Design",
    image: "/images/ecommerce-db.png",
    github: "https://github.com/sabahat-jahangir/E-commerce-Store-Database-Project",
  },

  // 🎮 GAMES & APPLICATIONS
  {
    title: "Multiplayer Chess Game",
    category: "Socket Programming · Real-Time Gaming",
    description:
      "Real-time multiplayer chess game built using socket programming with a client-server architecture for synchronized gameplay. Supports matchmaking, move validation, spectator mode, and game state management.",
    tools: "Python, Socket Programming, Networking, Chess Logic",
    image: "/images/chess-game.png",
    github: "https://github.com/sabahat-jahangir/Multiplayer-Chess-Game-using-Socket-Programming",
  },
  {
    title: "Aurora Compiler Suite",
    category: "Compiler Design · Language Engineering",
    description:
      "Full compiler pipeline for a custom programming language, implementing frontend (lexical, syntax, semantic analysis), middle-end optimization, and backend code generation. Transforms source code into executable output.",
    tools: "C, Lexical Analysis, Syntax Analysis, Semantic Analysis, Code Generation",
    image: "/images/aurora-compiler.png",
    github: "https://github.com/sabahat-jahangir/Aurora-Compiler-Suite-Custom-Language-Compilation-System-",
  },
  {
    title: "Cricinfo Management System",
    category: "OOP-Based Application",
    description:
      "Cricinfo Management System using Object-Oriented Programming concepts to manage players, teams, and cricket matches with full scheduling and ranking functionality.",
    tools: "C++, OOP, Data Structures",
    image: "/images/cricinfo.png",
    github: "https://github.com/sabahat-jahangir/Cricinfo-Management-System-OOP-Based-Application-",
  },
  {
    title: "Banking System Simulation",
    category: "Operating Systems · System Programming",
    description:
      "Simple Banking System Simulation demonstrating Operating System functionalities including process creation, memory management, multithreading, synchronization, and file system operations.",
    tools: "C, Operating Systems, Multithreading, Process Management",
    image: "/images/banking-system.png",
    github: "https://github.com/sabahat-jahangir/Banking-System-Simulation-Operating-System-",
  },

  // 🧪 PRACTICE & LEARNING
  {
    title: "Python Practice Problems",
    category: "Programming Practice · Problem Solving",
    description:
      "Collection of Python practice problems from beginner to advanced levels with solutions and explanations. Covers fundamental to advanced programming concepts.",
    tools: "Python, Problem Solving, Algorithms",
    image: "/images/python-practice.png",
    github: "https://github.com/sabahat-jahangir/Python-Practice-Problems",
  },
  {
    title: "Python Projects Collection",
    category: "Python · Project-Based Learning",
    description:
      "Collection of Python projects including problem-solving tasks, automation scripts, and mini-applications with well-documented code and explanations.",
    tools: "Python, Automation, Scripting",
    image: "/images/python-projects.png",
    github: "https://github.com/sabahat-jahangir/Python_Projects",
  },
  {
    title: "Web Development Journey",
    category: "Frontend Development · Learning",
    description:
      "Structured and practical documentation of Web Development journey, focused on building strong frontend foundations through HTML, CSS, and JavaScript, with projects and real-world practice implementations.",
    tools: "HTML, CSS, JavaScript, Frontend Development",
    image: "/images/web-dev.png",
    github: "https://github.com/sabahat-jahangir/Web-Dev-Journey",
  },

  // 🧩 OTHER PROJECTS
  {
    title: "EduCore E-Learning Platform SRS",
    category: "Software Engineering · System Design",
    description:
      "Complete software requirements and system design document for an e-learning platform covering user roles, course management, assessments, and communication workflows. Includes UML diagrams, sequence diagrams, and architectural design.",
    tools: "Software Engineering, UML, System Design, SRS",
    image: "/images/educore.png",
    github: "https://github.com/sabahat-jahangir/EduCore-E-Learning-Platform-SRS-System-Design-",
  },

];