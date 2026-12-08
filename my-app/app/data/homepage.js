import roadLensScreenshot from "../../assets/public/RoadLens_Demo_SS.png";
import sam2Comparison from "../../assets/public/dl_video_comparision.gif";
import sam2Pipeline from "../../assets/public/pipeline_DL_SAM2.png";
import linguistixScreenshot from "../../assets/public/Linguistix_SS.png";
import hostelAllocationScreenshot from "../../assets/public/IITJ_Hostel_Allocation_screenshot.jpeg";

export const profile = {
  name: "Shashank Parchure",
  degree: "B.Tech, Artificial Intelligence and Data Science",
  institution: "Indian Institute of Technology Jodhpur",
  period: "2023–present",
  cgpa: "8.69/10",
  introduction:
    "I’m an AI & Data Science undergraduate at IIT Jodhpur, interested in intelligent systems, machine learning, computer vision and software engineering. I like following a problem from the system behind it through to a useful implementation.",
  interests: [
    "Deep Learning",
    "Computer Vision",
    "Software Engineering",
    "NLP",
    "Intelligent Systems",
  ],
};

export const journey = [
  {
    period: "2023–present",
    category: "EDUCATION",
    title: "B.Tech, Artificial Intelligence and Data Science",
    organization: "Indian Institute of Technology Jodhpur",
    location: "India",
    detail: "CGPA: 8.87/10.",
  },
  {
    period: "May–July 2026",
    category: "EXPERIENCE",
    title: "AEH Intern, Cybersecurity / Identity & Access Management",
    organization: "Accenture",
    location: "Pune, India",
    details: [
      "Worked with SailPoint IdentityIQ on AI-assisted Identity Governance workflows, supporting access certification campaigns and grant/revoke recommendations for an enterprize workforce of 7,500+ identities.",
      "Worked on an LDAP-to-SailPoint IdentityIQ integration and reconciliation solution spanning five managed systems, using LDAP, LDIF, Java, BeanShell and XML.",
      "Partnered with technical leads and consultants to create solution proposals and client presentations, gaining experience in enterprise solution architecture, consulting, and stakeholder communication and helping define a 12-week phased IAM deployment aligned with enterprise security and compliance objectives.",
    ],
  },
];

export const skillGroups = [
  {
    title: "AI & Machine Learning",
    skills: ["Python", "NumPy", "Pandas", "scikit-learn", "PyTorch", "TensorFlow"],
  },
  {
    title: "Computer Vision & Deep Learning",
    skills: ["OpenCV", "YOLO", "Segmentation", "Depth estimation", "Natural Language Understanding"],
  },
  {
    title: "Software & Full-stack Engineering",
    skills: ["JavaScript", "React", "Next.js", "Node.js", "Express", "MongoDB", "HTML", "Tailwind CSS"],
  },
  {
    title: "Core Programming & Systems",
    skills: ["C", "C++", "Java", "SQL", "Verilog", "Git", "Linux", "Windows"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Jupyter", "Google Colab", "Google Cloud", "Google ADK", "SailPoint IdentityIQ", "Vivado"],
  },
];

export const skillLogoFiles = [
  "python",
  "c",
  "cplusplus",
  "openjdk",
  "javascript",
  "react",
  "nextdotjs",
  "nodedotjs",
  "express",
  "mongodb",
  "html5",
  "tailwindcss",
  "pytorch",
  "tensorflow",
  "pandas",
  "numpy",
  "scikitlearn",
  "opencv",
  "git",
  "linux",
  "jupyter",
  "googlecolab",
  "googlecloud",
];

export const projects = [
  {
    number: "01",
    slug: "roadlens",
    name: "RoadLens",
    subtitle: "Vision-Based Pothole Severity Detection",
    period: "FEB-NOV 2026",
    problem: "B.Tech thesis project: estimate pothole severity and metric depth from a single road image, including water-filled potholes.",
    approach:
      "Built YOLOv8 segmentation (95.8% mAP50; 7.3% false positives) and fine-tuned Depth Anything V2 for metric depth: 8.0 mm MAE on 208 RGB-D potholes versus 123.5 mm zero-shot error, and 6.6 mm error across 705 LiDAR frames. Added water-filled pothole detection (79.2% recall) and hidden-depth recovery beneath puddles with a RANSAC polynomial cascade (8.89 mm MAE), DINOv2 stain filtering, seven-vehicle wheel-drop physics, and ASTM D6433 severity grading in a deployed FastAPI + React dashboard.",
    stack: ["Python", "YOLOv8", "Depth Anything V2", "DINOv2", "OpenCV", "FastAPI", "React"],
    facts: ["780+ road images", "20 geometric/depth features", "3 severity classes", "9 classifiers"],
    result: {
      value: "99.67%",
      label: "validation accuracy with all 20 features",
      detail:
        "Measured on 913 validation instances. Geometric features alone yielded 65.83%. The project is ongoing; any further improvements will be updated once it is final.",
    },
    visual: {
      kind: "image",
      src: roadLensScreenshot,
      alt: "RoadLens inference dashboard with a road image, pothole severity estimate, and cross-section depth profile.",
      caption: "RoadLens inference dashboard",
    },
    visualNeed: "RoadLens inference dashboard",
    links: [
      {
        label: "Live demo",
        href: "https://web-ui-sage-five.vercel.app/",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/shashankparchure/Vision-Based-Pothole-Detection",
      },
    ],
  },
  {
    number: "02",
    slug: "motion-aware-sam2",
    name: "Motion-Aware SAM2",
    subtitle: "Quality-gated memory for video object segmentation",
    period: "FEB–MAR 2026",
    problem: "Use motion estimates to guide memory selection in video object segmentation.",
    approach:
      "A Kalman Filter-based, quality-gated memory module for motion-aware video object segmentation.",
    stack: ["PyTorch", "SAM2", "Kalman filtering", "Video object segmentation", "Motion modelling"],
    facts: ["GOT-10k", "LaSOT"],
    results: [
      { value: "+3.6%", context: "J&F · GOT-10k" },
      { value: "+4.0%", context: "AUC · GOT-10k" },
      { value: "+21%", context: "AUC · LaSOT" },
      { value: "11", context: "failed sequences recovered" },
    ],
    visual: {
      kind: "sam2-comparison",
      comparison: sam2Comparison,
      pipeline: sam2Pipeline,
      comparisonAlt: "Animated side-by-side video comparison showing the two object segmentation outputs.",
      pipelineAlt: "Motion-Aware SAM2 pipeline diagram showing its quality-filtered memory bank and Kalman filter gate.",
      caption: "Comparison GIF with the motion-aware memory pipeline",
    },
    visualNeed: "Comparison GIF with the motion-aware memory pipeline",
    links: [
      {
        label: "Live demo",
        href: "https://shashankparchure.github.io/DL-Project-SAM2/",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/shashankparchure/DL-Project-SAM2",
      },
    ],
  },
  {
    number: "03",
    slug: "linguistix",
    name: "Linguistix",
    subtitle: "Speaker Recognition System",
    period: "FEB-APR 2025",
    problem: "Recognize speakers from audio samples using engineered audio features and classifiers.",
    approach:
      "Evaluated machine-learning models on MFCC/audio features, including an ANN + LDA combination.",
    stack: ["Python", "MFCC/audio features", "scikit-learn", "PyTorch", "Streamlit"],
    facts: ["2,500+ audio samples", "30+ models evaluated"],
    result: {
      value: "100%",
      label: "reported validation and test accuracy on the experimental split",
      detail: "Reported on the experimental split; this is not a general real-world accuracy claim.",
    },
    visual: {
      kind: "image",
      src: linguistixScreenshot,
      alt: "Linguistix speaker recognition dashboard with audio analysis, speaker candidates, and measurements.",
      caption: "Linguistix speaker recognition interface",
    },
    visualNeed: "Linguistix speaker recognition interface",
    links: [
      {
        label: "Live demo",
        href: "https://atharvahonparkhe77-linguistix-speaker-inference.hf.space",
      },
      {
        label: "Project page",
        href: "https://vyankateshd206.github.io/Linguistix/",
      },
      {
        label: "Dataset",
        href: "https://www.kaggle.com/datasets/vjcalling/speaker-recognition-audio-dataset",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/shashankparchure/Linguistix",
      },
    ],
  },
  {
    number: "04",
    slug: "hostel-allocation",
    name: "IITJ Hostel Allocation",
    subtitle: "Full-stack hostel allocation portal",
    period: "AUG-NOV 2024",
    problem: "Support allocation workflows across IIT Jodhpur’s hostel system.",
    approach:
      "Implemented role-based student and admin dashboards, real-time hostel occupancy visualization, and an optimized student search module.",
    stack: ["Full-stack web application", "Role-based dashboards", "Search and occupancy workflows"],
    facts: ["17 hostels", "4,500+ students, interns and project staff"],
    resultNote: "Improving allocation efficiency and data accuracy by 70%.",
    visual: {
      kind: "image",
      src: hostelAllocationScreenshot,
      alt: "IITJ Hostels portal showing room occupancy status across the Ashok hostel.",
      caption: "IITJ Hostel Allocation portal",
    },
    visualNeed: "IITJ Hostel Allocation portal",
    links: [
      {
        label: "Live demo",
        href: "https://iitj-hostel-allocation-frontend.vercel.app/",
      },
      {
        label: "GitHub repository",
        href: "https://github.com/shashankparchure/IITJ_HOSTEL_ALLOCATION_Frontend",
      },
    ],
  },
];

export const achievementGroups = [
  {
    id: "academic",
    label: "ACADEMIC PERFORMANCE",
    metrics: [
      {
        index: "01",
        value: "8.69/10",
        label: "CGPA",
        context: "B.Tech, AI & Data Science · IIT Jodhpur",
        href: "#journey",
      },
    ],
  },
  {
    id: "experiments",
    label: "EXPERIMENTAL RESULT",
    metrics: [
      {
        index: "02",
        value: "99.67%",
        label: "RoadLens validation accuracy",
        context: "All 20 features · 913 validation instances",
        href: "#expeditions",
      },
    ],
  },
  {
    id: "scale",
    label: "SYSTEM SCALE",
    metrics: [
      {
        index: "03",
        value: "7,500+",
        label: "Identity population supported",
        context: "IAM workflows in Accenture Internship",
        href: "#journey",
      },
      {
        index: "04",
        value: "4,500+",
        label: "Hostel portal population",
        context: "Students, interns and project staff across 17 hostels",
        href: "#expeditions",
      },
    ],
  },
  {
    id: "leadership",
    label: "LEADERSHIP",
    metrics: [
      {
        index: "05",
        value: "8",
        label: "Quizzes organized",
        context: "Quiz Society Joint Secretary · 2024–25",
        href: "#dugout",
      },
      {
        index: "06",
        value: "200+",
        label: "Event participants",
        context: "Prometeo ’25 tech events · 50+ colleges",
        href: "#dugout",
      },
      {
        index: "07",
        value: "12",
        label: "First-year students mentored",
        context: "Student Guide · two semesters · 2024–25",
        href: "#dugout",
      },
    ],
  },
];

export const dugout = {
  personalInterest: "Cricket",
  cards: [
    {
      id: "quizzing",
      category: "QUIZZING",
      period: "2024–25",
      title: "Joint Secretary",
      organization: "Quiz Society, IIT Jodhpur",
      value: "8",
      metric: "quizzes organized",
      detail: "Also managed budget allocation as part of the role.",
    },
    {
      id: "technical-events",
      category: "TECHNICAL EVENTS",
      period: "PROMETEO ’25",
      title: "Assistant Head(Technical Events)",
      organization: "Prometeo ’25, IIT Jodhpur",
      value: "200+",
      metric: "event participants",
      detail: "Helped organize events involving participants from 50+ colleges.",
    },
    {
      id: "student-guide",
      category: "STUDENT GUIDE",
      period: "2024–25",
      title: "Student Guide",
      organization: "Student Wellbeing Committee, IIT Jodhpur",
      value: "12",
      metric: "UG first-year students",
      detail:
        "Mentored across two semesters, supporting students with academics and mental wellbeing during the transition from home to hostel life.",
    },
  ],
};

export const contact = {
  email: "parchure.shashank@gmail.com",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/shashankparchure/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/shashank-parchure-360bb6a7/" },
    { label: "Instagram", href: "https://www.instagram.com/snparchure/" },
  ],
  resumes: [
    {
      label: "MLE résumé",
      href: "/resumes/Shashank_Parchure_Resume_MLE_Dec26_NoLogo.pdf",
    },
    {
      label: "SWE résumé",
      href: "/resumes/Shashank_Parchure_Resume_SWE_Dec26_NoLogo.pdf",
    },
  ],
};
