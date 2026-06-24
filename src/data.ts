import { Skill, Project, ExperienceItem, Coursework, Certification } from './types';

export const PERSONAL_INFO = {
  fullName: "Roland Takudzwa Chitagu",
  firstName: "Roland",
  title: "Cloud Computing Student & AI Developer",
  subtitle: "University of Zimbabwe | Cloud Solutions & Python AI Enthusiast",
  tagline: "Passionate about cloud architectures, artificial intelligence, scalable systems, and building innovative software solutions.",
  phone: "+263 777 723 537",
  email: "chitagurolandtakudzwa@gmail.com",
  location: "Harare, Zimbabwe",
  github: "https://github.com/rolandchitagu",
  linkedin: "https://www.linkedin.com/in/roland-chitagu-b0b3012a9",
  tiktok: "https://www.tiktok.com/@rolly_it",
  about: [
    "I am a Cloud Computing student at the University of Zimbabwe with a strong focus on cloud architectures, virtualized systems, and intelligent modern applications. I enjoy exploring how machine learning algorithms and cloud automation can solve real-world problems.",
    "Driven by continuous discovery, my primary passion lies in building functional AI-driven projects, writing clean Python systems, and designing lightweight, responsive frontend platforms. I am eager to contribute to cloud-native developments and intelligent systems."
  ],
  stats: [
    { label: "Technical Skills", value: "10+" },
    { label: "Projects Completed", value: "5+" },
    { label: "Hours Coding", value: "300+" },
    { label: "Cloud Services", value: "AWS & Linux" }
  ]
};

export const SKILLS: Skill[] = [
  {
    name: "Cloud Computing & AWS",
    category: "cloud",
    proficiency: 85,
    iconName: "Cloud",
    details: "Understanding of virtualization, containerized deployments, serverless functions, cloud storage systems, and AWS core resources."
  },
  {
    name: "Python & Machine Learning",
    category: "ai",
    proficiency: 88,
    iconName: "BrainCircuit",
    details: "Building artificial intelligence pipelines, neural networks, natural language processing models, and custom data classifiers using Python."
  },
  {
    name: "Linux & System Administration",
    category: "systems",
    proficiency: 82,
    iconName: "Cpu",
    details: "Managing Unix/Linux system environments, virtualization setups (VirtualBox), bash scripting, system service daemons, and basic containerization."
  },
  {
    name: "HTML, CSS & JavaScript",
    category: "development",
    proficiency: 85,
    iconName: "FileCode",
    details: "Semantic web layouts, clean responsive user interfaces with modern CSS engines, and interactive client-side scripting."
  },
  {
    name: "Website Development",
    category: "development",
    proficiency: 86,
    iconName: "LayoutTemplate",
    details: "Developing lightning-fast applications using modern web development practices, React components, and clean modular structures."
  },
  {
    name: "Problem Solving",
    category: "core",
    proficiency: 92,
    iconName: "BrainCircuit",
    details: "Deconstructing complex code errors, planning software architectures, logical system isolation, and analyzing technical documentation."
  },
  {
    name: "Technical Documentation",
    category: "core",
    proficiency: 88,
    iconName: "FileText",
    details: "Writing clear technical spec documents, system configuration logs, algorithmic logic diagrams, and collaborative project readmes."
  }
];

export const COURSEWORK: Coursework[] = [
  {
    name: "Cloud Computing",
    description: "In-depth study of server virtualization, cloud deployment models (public, private, hybrid), software-defined storage, and scalable container orchestration.",
    skillsGained: ["AWS Services", "Virtualization Nodes", "Cloud Automation", "Resource Provisioning"]
  },
  {
    name: "Artificial Intelligence",
    description: "Focus on machine learning concepts, neural network design, natural language classification algorithms, and heuristics-driven search paths.",
    skillsGained: ["NLP Models", "Python Classifiers", "Neural Networks", "Optimization Algorithms"]
  },
  {
    name: "System Administration",
    description: "Managing multi-user Unix/Linux and Windows system servers, shell configuration, process monitoring, system scheduling, and secure user permissions.",
    skillsGained: ["Linux CLI & Bash", "VM Administration", "User Access Control", "Service Monitoring"]
  },
  {
    name: "Database Management",
    description: "Database normalization, Structured Query Language (SQL) schemas, query execution plans, indexes, relational entity diagrams, and transactional integrity.",
    skillsGained: ["SQL Programming", "Relational Database Design", "Database Querying", "Data Integrity Guardrails"]
  },
  {
    name: "Web Technologies",
    description: "Asynchronous client-server communication loops, RESTful endpoint consumption, standard browser rendering cycles, DOM manipulation, and responsive React layout engineering.",
    skillsGained: ["Asynchronous JS", "CSS Flexbox & Grid layouts", "API Integrations", "Single Page App Mechanics"]
  }
];

export const EDUCATION = {
  institution: "University of Zimbabwe",
  degree: "BSc Honours in Cloud Computing",
  period: "2024 - Present",
  description: "Acquiring a strong academic foundation in cloud architectures, systems virtualization, software development workflows, intelligent systems, and database engineering at the premier university of Zimbabwe.",
  coursework: COURSEWORK
};

export const PROJECTS: Project[] = [
  {
    id: "fake-news-detector",
    title: "Fake News Detector",
    description: "A machine learning and natural language processing application designed to detect and classify fake news articles.",
    category: "ai",
    image: "fake_news_project",
    tags: ["Python", "Machine Learning", "NLP", "Flask", "Text Classification"],
    githubUrl: "https://github.com/Uncle-Roland/Fake_news_Detector",
    liveUrl: "#",
    detailedDescription: "Designed and implemented an artificial intelligence-driven system that processes text headlines and articles to analyze their authenticity. By implementing robust natural language processing pipelines and a machine learning classifier, the platform deconstructs language markers and assigns probability weights to identify fraudulent journalism and digital misinformation.",
    keyFeatures: [
      "Built semantic NLP pipelines handling text preprocessing, tokenization, stop-word removal, and TF-IDF vectors",
      "Trained high-precision supervised machine learning algorithms to achieve robust article classification",
      "Developed an interactive web-based interface for dynamic, real-time news prediction from direct user input",
      "Generated detailed model evaluation reports measuring precision, recall scores, and system confidence weights"
    ]
  },
  {
    id: "todolist-app",
    title: "To-Do List App",
    description: "A sleek, lightweight productivity web application designed to help users organize and manage daily tasks efficiently.",
    category: "web",
    image: "todolist_project",
    tags: ["HTML5", "CSS3", "JavaScript ES6", "Local Storage", "Responsive UI"],
    githubUrl: "https://github.com/Uncle-Roland/todolistapp",
    liveUrl: "https://uncle-roland.github.io/todolistapp/",
    detailedDescription: "Engineered a responsive, lightweight single-page productivity tool. Built with modern semantic HTML, tailored styling, and modular JavaScript, it integrates client-side data persistence with the browser's Local Storage API, allowing users to safely log, sort, track, and complete daily workloads offline without requiring a database backend.",
    keyFeatures: [
      "Developed fully dynamic task CRUD mechanisms to add, toggle completion status, and clear task objects",
      "Integrated browser-native Local Storage API for automated client-side state synchronization across sessions",
      "Programmed a completely responsive user interface adjusting fluidly to fit mobile and desktop viewports",
      "Configured visual transition effects and micro-interactions for task completion checkmarks and deletions"
    ]
  },
  {
    id: "shopping-predictor",
    title: "CS50 AI: Shopping Predictor",
    description: "An AI system using Nearest-Neighbor Classification to predict online customer purchasing behavior.",
    category: "ai",
    image: "shopping_project",
    tags: ["Python", "scikit-learn", "Supervised Learning", "KNN", "Data Preprocessing"],
    githubUrl: "https://github.com/me50/Uncle-Roland/tree/ai50/projects/2024/x/shopping",
    liveUrl: "#",
    detailedDescription: "Developed a machine learning classifier to predict whether online shopping users will complete a transaction. Utilizing a dataset of over 10,000 user sessions, the program parses complex feature sets (such as administrative duration, bounce rates, page values, and visitor types) and feeds them into a k-nearest neighbor (k-NN) classification model. Special emphasis was placed on computing sensitivity (true positive rate) and specificity (true negative rate) to handle class-imbalanced transaction datasets.",
    keyFeatures: [
      "Processed raw CSV transactional datasets into structured multi-dimensional numerical matrices and boolean status labels",
      "Engineered customized data normalization and type conversions for administrative page visits, bounce metrics, and seasonal calendar markers",
      "Implemented and trained k-nearest neighbor models using scikit-learn's supervised learning framework",
      "Evaluated model performance using rigorous confusion matrices to analyze classification sensitivity and specificity metrics under imbalanced distribution constraints"
    ]
  },
  {
    id: "traffic-classifier",
    title: "CS50 AI: Traffic Sign Classifier",
    description: "A Deep Convolutional Neural Network built with TensorFlow/Keras to classify road sign images with high precision.",
    category: "ai",
    image: "traffic_project",
    tags: ["Python", "TensorFlow", "Keras", "OpenCV", "Computer Vision", "CNN"],
    githubUrl: "https://github.com/me50/Uncle-Roland/tree/ai50/projects/2024/x/traffic",
    liveUrl: "#",
    detailedDescription: "Constructed an advanced computer vision system capable of identifying and classifying 43 distinct categories of road traffic signs. Leveraging TensorFlow and Keras, I designed, trained, and fine-tuned a Deep Convolutional Neural Network (CNN). The project involved intensive hyperparameter optimization, analyzing the performance impacts of varying convolutional layer depths, max-pooling sizes, dropout probabilities, and dense layer units to maximize categorization accuracy while preventing overfitting.",
    keyFeatures: [
      "Utilized OpenCV to load, scale, normalize, and pre-process thousands of physical road sign images across varying lighting and angles",
      "Architected a Deep CNN structure containing multiple convolution-pooling stages, flattening operations, and dense layers with softmax activation",
      "Integrated Dropout regularization layers to prevent co-adaptation of neural weights and mitigate overfitting on training distributions",
      "Achieved high classification accuracy on the German Traffic Sign Recognition Benchmark (GTSRB) dataset through rigorous hyperparameter tuning"
    ]
  },
  {
    id: "intelligent-maze-solver",
    title: "AI Intelligent Maze Solver",
    description: "An interactive Python application demonstrating advanced adversarial search, heuristics, and neural agents solving complex mazes.",
    category: "ai",
    image: "ai_project",
    tags: ["Python", "Search Heuristics", "BFS & DFS", "A* Pathfinding", "Adversarial Minimax"],
    githubUrl: "https://github.com/rolandchitagu/cs50-ai-maze-agent",
    liveUrl: "#",
    detailedDescription: "Implemented a fully interactive agent simulation based on Harvard's CS50 Introduction to Artificial Intelligence. The intelligent python agent can parse plain text or graphic mazes, construct multi-dimensional search state spaces, and execute Depth-First Search (DFS), Breadth-First Search (BFS), and heuristic-driven A* Search. Additionally, integrates adversarial Minimax search with alpha-beta pruning to allow competitive pathfinding.",
    keyFeatures: [
      "Programmed classical search algorithms including BFS, DFS, and optimal A* heuristics based on Manhattan distance",
      "Engineered dynamic console-based and Pygame-based graphic visualizers representing the agent's expanded search frontier",
      "Developed robust path-planning modules demonstrating algorithmic efficiency improvements over recursive back-trackers",
      "Evaluated and benchmarked computational complexity, counting search states explored before finding target goals"
    ]
  }
];

export const EXPERIENCE = [
  {
    title: "CS50's Introduction to Artificial Intelligence with Python",
    company: "Harvard University (Self-Guided / Academic Project Portfolio)",
    period: "2024 - Present",
    description: [
      "Developed a series of robust, production-grade artificial intelligence and machine learning models using Python as part of Harvard's rigorous CS50 AI curriculum.",
      "Programmed pathfinding search algorithms, game-playing adversarial search models (Minimax/Alpha-Beta), logical inference engines, and probabilistic models.",
      "Engineered machine learning systems including Neural Networks, custom Support Vector Machines, and Natural Language Processing (NLP) text processing pipelines.",
      "Built the 'Fake News Detector' leveraging supervised classification techniques, TF-IDF feature mapping, and scikit-learn models to identify misinformation.",
      "Designed and trained custom Deep Neural Networks using TensorFlow to handle visual recognition and text classification tasks.",
      "Formulated constraint satisfaction models, Markov decision processes, and reinforcement learning schedules to solve abstract decision-making environments."
    ],
    iconName: "BrainCircuit",
    badge: "Principal Experience"
  }
];

export const CERTIFICATIONS: Certification[] = [];
