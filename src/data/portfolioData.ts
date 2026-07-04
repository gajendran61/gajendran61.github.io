export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'ml' | 'genai' | 'strategy';
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  details: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  bullets: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export const portfolioData = {
  name: "GAJENDRAN K",
  role: "AI & Machine Learning Engineer",
  rolesList: [
    "Machine Learning Engineer",
    "Generative AI Developer",
    "Prompt Engineer",
    "LLM Developer",
    "Computer Vision Enthusiast",
    "AI Researcher"
  ],
  bio: {
    hero: "I design and build intelligent AI-powered systems that solve real-world problems using Machine Learning, Deep Learning, Computer Vision, Large Language Models, Prompt Engineering, and Agentic AI.",
    about: "I am an aspiring AI & Machine Learning Engineer passionate about building intelligent software using Artificial Intelligence, Deep Learning, Large Language Models, Computer Vision, NLP, Prompt Engineering, and AI Automation.\n\nI enjoy solving complex problems with innovative AI solutions and continuously explore emerging technologies such as Agentic AI, RAG systems, multimodal AI, and autonomous AI agents.\n\nMy goal is to develop impactful AI products that improve education, healthcare, business automation, and intelligent decision-making."
  },
  stats: [
    { label: "AI Projects", value: 12, suffix: "+" },
    { label: "Certifications", value: 9, suffix: "" },
    { label: "Technologies", value: 25, suffix: "+" },
    { label: "Hackathons", value: 4, suffix: "" },
    { label: "Coding Hours", value: 800, suffix: "+" }
  ],
  skills: {
    programming: ["Python", "Java", "SQL", "JavaScript"],
    aiml: ["Machine Learning", "Deep Learning", "Computer Vision", "Natural Language Processing", "Generative AI", "Prompt Engineering", "LLMs", "Agentic AI", "Neural Networks", "RAG"],
    frameworks: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "Pandas", "NumPy", "Matplotlib", "LangChain", "LangGraph", "HuggingFace", "React", "TailwindCSS"],
    tools: ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab", "Docker", "AWS Basics"]
  },
  experiences: [
    {
      role: "AI Intern",
      company: "AI Tech Labs",
      duration: "June 2025 - August 2025",
      bullets: [
        "Worked on AI-powered applications, expanding functional prototypes into usable tools.",
        "Designed intelligent agentic workflows and automated repetitive data integration pipelines.",
        "Implemented Machine Learning models including supervised regression and classifier pipelines.",
        "Performed Prompt Engineering to optimize system instructions for OpenAI and Anthropic API agents.",
        "Created Generative AI solutions for parsing large enterprise documents utilizing RAG frameworks.",
        "Conducted AI research on cutting-edge neural models and comparative performance benchmarks.",
        "Built automation workflows that reduced project scaffolding times by over 20%.",
        "Collaborated with cross-functional development teams in Scrum sprints to deploy features."
      ]
    }
  ] as Experience[],
  projects: [
    {
      id: "ai-teaching-assistant",
      title: "AI Teaching Assistant",
      description: "An AI-powered education platform capable of teaching students directly from uploaded PowerPoint presentations using voice explanation, intelligent slide understanding, and question answering.",
      category: "genai",
      tech: ["Python", "LLM", "Speech AI", "OpenAI", "React", "FastAPI", "Vector Database"],
      githubUrl: "https://github.com/GajendranK/ai-teaching-assistant",
      liveUrl: "https://ai-teaching-assistant-demo.gajendrank.dev",
      details: "This premium platform integrates Multimodal OpenAI models (GPT-4o) with speech generation APIs. Users drag-and-drop PowerPoint files. The backend extracts slides, creates vectors, stores them in chroma, and generates a structured voice-guided lecture. Students can interrupt the lecture at any point to ask custom questions, creating an interactive virtual classroom experience.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "placement-eligibility",
      title: "Placement Eligibility Assistant",
      description: "AI system that analyzes student academic records and company recruitment criteria to instantly determine placement eligibility and provide recommendations.",
      category: "ml",
      tech: ["Python", "Machine Learning", "Flask", "SQL", "React"],
      githubUrl: "https://github.com/GajendranK/placement-eligibility-assistant",
      liveUrl: "https://placement-eligibility.gajendrank.dev",
      details: "By preprocessing student academic logs (GPA, history of backlogs, coding platform scores, mock tests), this model builds a classification boundary using Random Forest and XGBoost. It maps the results against direct company requirements and outputs eligibility percentages, weakness maps, and personalized tips (e.g., 'Practice more SQL questions to meet Stripe criteria').",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "ai-strategy",
      title: "AI Transformation Strategy",
      description: "Designed a transformation strategy for organizations to identify automation opportunities, AI integration pathways, and responsible AI implementations.",
      category: "strategy",
      tech: ["AI Automation", "Prompt Engineering", "Workflow Optimization", "Responsible AI"],
      githubUrl: "https://github.com/GajendranK/ai-transformation-strategy",
      details: "A comprehensive operational framework detailing how legacy departments can integrate AI. Focuses on identifying high-ROI cognitive automation tasks, drafting security guards for data compliance (PII protection), deploying local open-source LLMs, and calculating expected reductions in manual overhead. Includes sample LangGraph workflow templates.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "car-sales",
      title: "Car Sales Prediction",
      description: "Machine Learning regression model predicting future vehicle sales through pre-processing, feature engineering, and predictive analytics.",
      category: "ml",
      tech: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "Matplotlib"],
      githubUrl: "https://github.com/GajendranK/car-sales-prediction",
      details: "Analyzes automotive datasets to forecast dealership sales volumes. Applies robust feature engineering (handling seasonality, economic indicators, marketing spend) and compares performance across Ridge, Lasso, and Gradient Boosting Regressors to minimize Root Mean Squared Error (RMSE).",
      image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: "stock-price",
      title: "Stock Price Prediction",
      description: "Machine Learning-based stock market forecasting system utilizing historical market data, feature extraction, and trend analysis.",
      category: "ml",
      tech: ["Python", "LSTMs", "TensorFlow", "Pandas", "Yahoo Finance API"],
      githubUrl: "https://github.com/GajendranK/stock-price-prediction",
      details: "Implements Long Short-Term Memory (LSTM) recurrent neural networks to capture time-series sequences. Preprocesses historical stock indexes (adjusted close, trading volume, moving averages) to model short-term trend behaviors, complete with interactive charting and buy/sell risk parameters.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=600&auto=format&fit=crop"
    }
  ] as Project[],
  education: {
    degree: "Bachelor of Engineering",
    major: "Artificial Intelligence and Machine Learning",
    institution: "CSI College of Engineering",
    duration: "2023 - 2027",
    graduation: "Expected Graduation: 2027"
  },
  certificates: [
    { title: "IBM Prompt Engineering", issuer: "IBM", date: "2025" },
    { title: "IBM Machine Learning", issuer: "IBM", date: "2024" },
    { title: "Python for Data Science", issuer: "IBM / Coursera", date: "2024" },
    { title: "AWS Machine Learning", issuer: "Amazon Web Services", date: "2025" },
    { title: "DeepLearning.AI Generative AI", issuer: "DeepLearning.AI", date: "2025" },
    { title: "Infosys AI Cert", issuer: "Infosys Springboard", date: "2024" },
    { title: "Prompt Engineering", issuer: "Vanderbilt University", date: "2024" },
    { title: "Machine Learning Foundations", issuer: "Stanford Online", date: "2023" }
  ] as Certificate[],
  testimonials: [
    {
      name: "Sarah Jenkins",
      role: "Lead Data Scientist, AI Tech Labs",
      text: "Gajendran joined us as an AI Intern and showed exceptional capability in constructing prompt architectures and working with RAG databases. His grasp of agentic workflows is ahead of his academic age.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Dr. R. Anand",
      role: "Head of AI Department, CSI College of Engineering",
      text: "An enthusiastic student who consistently pushes the envelope in coursework and independent projects. Gajendran's AI Teaching Assistant project is a prime example of his engineering creativity.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
    }
  ]
};
