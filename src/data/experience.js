const experiences = [
  {
    id: "ford-data-scientist",
    title: "Data Scientist",
    company: "Ford Motor Company",
    dates: "Sep 2026 – Present",
    location: "Dearborn, MI · On-site",
    description: [
      "Member of the Prognostics team, developing data-driven solutions to improve vehicle health and reliability.",
      "Building machine learning models on large-scale connected-vehicle and CAN bus data using GCP and BigQuery.",
      "Designing metrics to evaluate model performance and building data-gathering pipelines for vehicle data.",
    ],
    tags: ["Data Science", "Machine Learning", "GCP", "BigQuery", "CAN Bus", "Prognostics", "Python"],
  },
  {
    id: "gra-alzheimers",
    title: "Graduate Research Assistant",
    company: "University of Michigan-Dearborn College of Engineering and Computer Science",
    dates: "Sep 2025 – Sep 2026",
    location: "Dearborn, MI · Hybrid",
    description: [
      "Contributed to an NIH-funded research project focused on AI-driven disease prognosis and driving-behavior analysis for early Alzheimer's detection.",
      "Developed and managed end-to-end data pipelines for multimodal sensor and wearable data in machine-learning research.",
      "Oversaw device installation, calibration, and data acquisition, ensuring accurate data recording for research integrity.",
    ],
    tags: ["AI", "Machine Learning", "Data Pipelines", "Sensor Data", "Healthcare", "NIH Research"],
  },
  {
    id: "gra-cybersecurity-ev",
    title: "Graduate Research Assistant",
    company: "University of Michigan-Dearborn",
    dates: "Jul 2025 – Sep 2025",
    location: "Dearborn, MI · On-site",
    description: [
      "Researched cybersecurity of electric vehicle charging stations, analyzing power-consumption datasets to understand cyberattack manifestations in load patterns.",
      "Investigated anomalies linked to threats such as cryptojacking, backdoors, and denial-of-service attacks.",
      "Developed baseline machine learning models to detect malicious behaviors in EV charging infrastructure.",
    ],
    tags: ["Cybersecurity", "Machine Learning", "EV Infrastructure", "Anomaly Detection", "Data Analysis"],
  },
  {
    id: "campus-store-bn",
    secondary: true, // listed under "Other roles"
    title: "Campus Store Team Member (Part-Time)",
    company: "Barnes & Noble Education, Inc.",
    dates: "Oct 2024 – Jul 2025",
    location: "Dearborn, MI",
    description: [
      "Managed 100+ weekly transactions and assisted students with academic and tech needs.",
      "Improved inventory system, reducing return handling time by 30%.",
    ],
    tags: ["Problem Solving", "Retail Systems", "Customer Engagement", "Inventory Control"],
  },
  {
    id: "ml-engineer-entel",
    title: "Machine Learning Engineer",
    company: "EN-TEL Network Systems Pvt. Ltd.",
    dates: "May 2023 – Jul 2024",
    location: "India",
    description: [
      "Shipped customer-facing video analytics for data center surveillance in production deployments, supporting intrusion detection, restricted zone entry, and smoke/fire alerts.",
      "Owned feature-level model delivery in Python and PyTorch, including data preparation, training runs, evaluation reports, and fixes driven by error analysis for low light, motion blur, and occlusions.",
      "Met production constraints by optimizing inference with FP16 mixed precision, INT8 quantization, and profiling to hit latency, throughput, and memory targets on edge/on-prem GPU systems.",
    ],
    tags: [
      "Computer Vision", "PyTorch", "Video Analytics", "Model Optimization", "Edge Deployment", "Python", "Quantization"
    ],
  },
  {
    id: "android-developer-exposys",
    secondary: true, // listed under "Other roles"
    title: "Android Developer Intern",
    company: "Exposys Data Labs",
    dates: "May 2021 – May 2021",
    location: "Bengaluru, India · Remote",
    description: [
      "Built Android apps using Java, XML, and integrated Google Maps & Firebase APIs.",
      "Enhanced real-time features, increasing user engagement by 30%.",
    ],
    tags: [
      "Android","API", "Java", "UI/UX", "Firebase", "Agile", "Git", "JSON", "XML", "Android SDK"
    ],
  },
];

export default experiences;
