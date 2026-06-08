export interface Project {
  id: string;
  title: string;
  teamSize: string;
  description: string;
  tools: string[];
  results: string[];
  githubUrl: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  responsibilities: string[];
  achievements?: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  proficiency: number;
}

export interface EducationEntry {
  school: string;
  period: string;
  detail: string;
}

export interface SimpleEntry {
  title: string;
  provider?: string;
  period?: string;
  detail?: string;
}

export const profile = {
  name: 'Skanda Kumar PV',
  title: 'B.Sc. Hons. - Computer Science',
  summary:
    'Passionate about automation, robotics, and building technology-driven solutions to solve real-world problems. Hands-on experience across AI, robotics, full-stack development, and real-time applications, with a strong interest in ROS2, SLAM, motion planning, autonomous systems, and practical AI-powered products.',
  location: 'Bengaluru, Karnataka, India - 560061',
  currentAddress: '#08 12th cross 22nd Main, Hanumagiri Nagar, Chikkalsandra, Bengaluru, Karnataka, India - 560061',
  phone: '+91-8217482861',
  phoneNumbers: ['+91-8217482861', '+91-9380914211'],
  email: 'kumarskanda3@gmail.com',
  emails: ['kumarskanda3@gmail.com'],
  linkedin: 'https://www.linkedin.com/in/skanda-kumar-pv',
  github: 'https://github.com/SkandaKumarPV',
  languages: ['English', 'Kannada', 'Hindi'],
  interests: ['Exploring New Techs', 'Automation', 'Robotics', 'Full Stack Development', 'Software Development'],
  status: 'Open to Work' as const,
  expertise: [
    {
      title: 'Automation',
      description: 'ROS2 workflows, tool-driven automation, and systems that reduce manual work.'
    },
    {
      title: 'Robotics',
      description: 'Mobile manipulation, navigation stacks, SLAM, TF trees, and motion planning.'
    },
    {
      title: 'Full Stack Development',
      description: 'React, Node.js, TypeScript, and end-to-end product delivery with clean UX.'
    },
    {
      title: 'Software Development',
      description: 'Python, TypeScript, CI/CD, DevSecOps, and practical problem solving.'
    }
  ],
  stats: [
    { label: 'Projects', value: '10+' },
    { label: 'Domains', value: '4' },
    { label: 'CGPA', value: '8.56/10' },
    { label: 'Languages', value: '3' }
  ],
  education: [
    {
      school: 'RV University',
      period: '2023 - 2027',
      detail: 'B.Sc. Hons. - Computer Science | CGPA: 8.56 / 10'
    },
    {
      school: 'The National PU College, Bengaluru',
      period: '2023',
      detail: '12th | PUE Karnataka | Percentage: 78 / 100'
    },
    {
      school: "St Ann's Indian High School, Bengaluru",
      period: '2021',
      detail: '10th | KSEEB | Percentage: 74.88 / 100'
    }
  ] satisfies EducationEntry[],
  experiences: [
    {
      id: 'machine-learning-intern',
      role: 'Machine Learning Intern',
      company: 'RV University | Dhee Center for AI and Data Science',
      period: '08 Jun, 2024 - 25 Jun, 2024',
      location: 'Bengaluru, Karnataka, India',
      responsibilities: [
        'Explored machine learning applications in agriculture using real-world datasets and applied data preprocessing, feature extraction, and model training techniques.',
        'Built hands-on experience in Python-based data analysis and model evaluation for agricultural problem solving.',
        'Completed the internship with satisfactory performance and strengthened practical AI methodology skills.'
      ],
      achievements: ['Focused on agricultural AI applications with strong emphasis on applied model building.']
    }
  ] satisfies Experience[],
  projects: [
    {
      id: 'robotics-mobile-manipulator-arm',
      title: 'ROBOTICS-Mobile-Manipulator-Arm',
      teamSize: '3',
      description:
        'Simulation-based mobile manipulator robot using ROS 2 and Gazebo with a differential-drive base, a multi-joint arm, LiDAR and camera sensors, and autonomous obstacle avoidance without relying on SLAM.',
      tools: ['ROS 2', 'Gazebo', 'Python'],
      results: [
        'Designed a URDF robot model with coordinated navigation and manipulation components.',
        'Configured the TF tree (map, odom, base_link) for consistent coordinate transforms.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/ROBOTICS-Mobile-Manipulator-Arm'
    },
    {
      id: 'repoguardian-x',
      title: 'RepoGuardian X – Static Code Security Analyzer',
      teamSize: '1',
      description:
        'DevSecOps tool to detect hardcoded credentials and sensitive data in source code, with Git hooks and CI/CD checks that improve secure coding workflows.',
      tools: ['TypeScript', 'Git', 'CI/CD', 'VS Code API', 'GitLab'],
      results: [
        'Implemented pre-commit validation to prevent accidental secret leaks.',
        'Integrated automated security checks into the delivery pipeline.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/Repoguardian-x'
    },
    {
      id: '5g-fronthaul-analytics-platform',
      title: 'Intelligent Network Optimization System',
      teamSize: '3',
      description:
        'Machine learning solution for a Nokia hackathon use case that analyzes 5G traffic to infer fronthaul topology, detect congestion, and optimize bandwidth utilization.',
      tools: ['Python', 'Machine Learning', 'Networking', '5G Systems'],
      results: [
        'Built predictive models for congestion detection and capacity estimation.',
        'Proposed an optimization strategy to reduce packet loss and improve network efficiency.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/5G-Fronthaul-Analytics-Platform'
    },
    {
      id: 'exambridge',
      title: 'ExamBridge',
      teamSize: '3',
      description:
        'Accessible online examination platform with role-based dashboards, exam lockdown mechanisms, and a React/TypeScript frontend with Node.js backend services.',
      tools: ['React', 'Node.js', 'Full Stack Development', 'Role-Based Access Control'],
      results: [
        'Bridged accessibility gaps so evaluation focuses on knowledge rather than UI limitations.',
        'Built role-specific dashboards for students, teachers, and administrators.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/EXAMBRIDGE'
    },
    {
      id: 'journeybot',
      title: 'JourneyBot',
      teamSize: '1',
      description:
        'AI-powered travel companion built with React and TypeScript that generates personalized itineraries using Groq AI, discovers places via Foursquare API, and supports interactive maps with route optimization.',
      tools: ['React.js', 'Node.js', 'API'],
      results: [
        'Added free API fallbacks for improved availability.',
        'Combined itinerary generation, place discovery, and routing in one workflow.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/JourneyBot'
    },
    {
      id: 'ai-career-assist-platform',
      title: 'AI Career Assist Platform',
      teamSize: '2',
      description:
        'End-to-end AI recruitment platform that parses resumes, matches candidates to jobs, and conducts AI-driven mock interviews using NLP, scraping, and generative AI.',
      tools: ['Python', 'Flask', 'NLP', 'Selenium', 'Groq API'],
      results: [
        'Implemented resume parsing and job recommendation workflows.',
        'Added speech-to-text evaluation and performance reporting for interviews.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/AI-CarrerAssist-platform'
    },
    {
      id: 'stock-prediction-ds-project',
      title: 'Real-Time Stock Prediction System',
      teamSize: '2',
      description:
        'Machine learning-based stock prediction system using live market data, technical indicators, and prediction models with a real-time Streamlit dashboard.',
      tools: ['Python', 'Machine Learning', 'Streamlit'],
      results: [
        'Built visualization and confidence-based prediction tracking dashboards.',
        'Supported both US and Indian stock market analysis.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/Stock_prediction_DS-PROJECT'
    },
    {
      id: 'safechat',
      title: 'SafeChat – Multilingual Toxicity Detection System',
      teamSize: '1',
      description:
        'Multilingual toxicity detection platform using NLP and transformer models to identify harmful content with language detection, translation, and severity scoring.',
      tools: ['Python', 'FastAPI', 'NLP'],
      results: [
        'Supported moderation across multiple languages.',
        'Implemented severity scoring to route harmful content appropriately.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/SAFECHAT'
    },
    {
      id: 'leave-management-system',
      title: 'Leave Management System',
      teamSize: '1',
      description:
        'Django-based leave management portal with student and mentor workflows, authentication, dashboards, and leave status tracking.',
      tools: ['Django', 'Python', 'SQLite'],
      results: [
        'Implemented application, approval, and tracking workflows.',
        'Built authentication and role-aware dashboards.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/Leave-Management-System-Django'
    },
    {
      id: 'mobile-manipulator-open-mnaipulator-x',
      title: 'Autonomous Mobile Manipulator – Pick & Place',
      teamSize: '3',
      description:
        'Autonomous mobile manipulation system integrating TurtleBot3 and xArm for end-to-end pick-and-place operations with Nav2 navigation and MoveIt2 motion planning.',
      tools: ['ROS2', 'Nav2', 'MoveIt2', 'Gazebo', 'Python', 'SLAM'],
      results: [
        'Implemented coordinated navigation, grasp execution, and object transport in simulation.',
        'Combined localization, path planning, and manipulation pipelines.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/MOBILE_MANIPULATOR_Open-Mnaipulator-X'
    },
    {
      id: 'alzheimers-detection',
      title: 'Multimodal Alzheimer’s Disease Prediction System',
      teamSize: '1',
      description:
        'Diagnostic system combining clinical data and MRI scans for Alzheimer’s disease prediction using feature selection, 3D CNNs, weighted fusion, SHAP, and Grad-CAM.',
      tools: ['Python', 'TensorFlow', '3D CNN', 'SHAP', 'Grad-CAM'],
      results: [
        'Achieved 96.1% classification accuracy through clinical-MRI fusion.',
        'Used explainable AI methods to interpret predictions.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/Alzheimer-s-Detection'
    },
    {
      id: 'ekf-slam-simulation',
      title: 'EKF-SLAM Simulation',
      teamSize: '1',
      description:
        'Extended Kalman Filter based SLAM simulation for robot localization and landmark mapping in a noisy 2D environment.',
      tools: ['Python', 'Pygame', 'NumPy', 'SLAM', 'Kalman Filter'],
      results: [
        'Implemented motion and observation models with sensor fusion.',
        'Visualized real-time trajectories to study localization accuracy.'
      ],
      githubUrl: 'https://github.com/SkandaKumarPV/EKF-SLAM.git'
    }
  ] satisfies Project[],
  achievements: [
    '1st Place – System Design Competition, Kalpavikas 1.0, RV University (2025)',
    'Pitched ExamBridge during the “Let’s Validate – From Vision to Verification” startup validation event in Bengaluru.'
  ],
  certifications: [
    { title: 'Natural Language Processing Fundamentals', provider: 'Infosys Springboard' },
    { title: 'Natural Language Processing', provider: 'Google Cloud' },
    { title: 'Testing Basics and Test Management', provider: 'Infosys Springboard' },
    { title: 'Data Science Methdologies', provider: 'IBM' }
  ] satisfies SimpleEntry[],
  workshops: [
    {
      title: 'SAP Inside Track',
      provider: 'SAP Labs India',
      period: '28 Feb, 2026 - 28 Feb, 2026',
      detail:
        'Explored agentic AI concepts, enterprise integration, sustainability, UX for accessibility, and problem-first thinking through technical challenge participation.'
    }
  ] satisfies SimpleEntry[],
  activities: [
    'RISE AGAINST HUNGER INDIA - Assisted in meal packaging activity',
    'Rishika Charitable Trust - Participated in plant maintenance across some areas in Bengaluru'
  ],
  extracurricular: [
    'Winner, Story Symphony Competition – Demonstrated creativity, storytelling, and presentation skills through competitive participation.'
  ]
};
