const experiences = [
  {
    id: "ford-data-scientist",
    lead: true, // set larger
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
      "Automated how video, GPS and wearable sensor data are lined up for an NIH-funded study of driving behavior and early Alzheimer's detection. Each trip now takes 2 to 3 minutes instead of about 30, across 500+ trips.",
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
      "Trained and compared Random Forest and XGBoost models that spot cyberattacks on electric vehicle chargers, such as cryptojacking and denial of service, from simulated power use.",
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
    lead: true,
    title: "Machine Learning Engineer",
    company: "EN-TEL Network Systems Pvt. Ltd.",
    dates: "May 2023 – Jul 2024",
    location: "Mumbai, India",
    description: [
      "Deployed real-time video analytics for 5 enterprise deployments, running at 30 fps with latency under 100 ms, for intrusion, restricted zone and smoke or fire alerts.",
      "Owned model delivery in PyTorch from data preparation to evaluation, using error analysis to fix failures in low light, motion blur and occlusion.",
      "Reduced compute cost by about 35% through INT8 quantization on NVIDIA edge GPUs.",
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
    dates: "May 2021",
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
