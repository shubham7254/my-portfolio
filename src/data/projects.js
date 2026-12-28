export const projectsData = [
  {
    id: 1,
    title: "Legal Data Assistive Tool",
    description: "Transformer-based NLP system that summarizes lengthy legal documents using abstractive techniques like DistilBART and Legal Pegasus. Designed to help legal professionals grasp case details quickly.",
    picture: "A long document with its key lines highlighted, and a short summary in front",
    result: "Preprocessing made 40% faster with chunking, keyword ranking and POS tagging",
    technologies: ["Transformers", "HuggingFace", "NLP", "Python"],
    githubUrl: "https://github.com/shubham7254/Legal-Data-Assistive-Tool-Using-Deep-Learning",
    liveUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Speech to Image Generation",
    description: "Built a personalized speech-to-image pipeline using OpenAI Whisper for prompt generation and DreamBooth on Stable Diffusion v2 to generate consistent subject-specific visuals.",
    picture: "A sound wave next to the framed landscape it describes",
    result: "GPU usage cut by 30% with mixed precision training",
    technologies: ["PyTorch", "Stable Diffusion", "DreamBooth", "ASR"],
    githubUrl: "https://github.com/shubham7254/Speech-to-Image-Generation-Using-Diffusion-Model",
    liveUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "AI News Highlights System",
    description: "End-to-end multi-agent system that scrapes trending AI news, summarizes content, generates voiceovers, and composes narrated videos — with optional YouTube upload automation.",
    picture: "A news video with a play button and its narration track",
    technologies: ["Multi-Agent Systems", "NLP", "Python", "Web Scraping", "TTS"],
    githubUrl: "https://github.com/shubham7254/AI-News-Highlights-Multi-Agent-System",
    liveUrl: "#",
    featured: false
  },
  {
    id: 4,
    title: "Autonomous Driving Vision",
    description: "Developed semantic segmentation models (Xception U-Net, DeepLabV3+, MobileNetV2) for robust vehicle detection under night, rain, and fog using BDD100K. Achieved 99.5% accuracy on Xception.",
    picture: "A street in which every car has been picked out",
    result: "mIoU up 12% over the baseline",
    technologies: ["Computer Vision", "PyTorch", "Segmentation", "Autonomous Systems"],
    githubUrl: "https://github.com/shubham7254/Weather-and-Night-Time-Image-Segmentation-for-Autonomous-Driving",
    liveUrl: "#",
    featured: true
  },
  {
    id: 5,
    title: "Chest X-ray Disease Classifier",
    description: "Multi-label classifier for 14 thoracic diseases using NIH ChestX-ray14 dataset. Implemented ResNet-18 with class-weighted BCE loss, stratified splits, and medical metrics like sensitivity/specificity.",
    picture: "A rib cage with one highlighted area in a lung",
    technologies: ["PyTorch", "CNN", "Medical Imaging", "CheXpert"],
    githubUrl: "https://github.com/shubham7254/Chest-X-ray-Multi-label-Disease-Classifier-NIH-Dataset",
    liveUrl: "#",
    featured: true
  },
  {
    id: 6,
    title: "Fake News Detection with SHAP",
    description: "High-accuracy binary classifier using DeBERTa-v3 and HuggingFace Transformers to detect misinformation. SHAP explanations integrated for transparent, interpretable predictions.",
    picture: "A chart of how strongly each word pushes the verdict one way or the other",
    result: "0.92 AUC",
    technologies: ["NLP", "Transformers", "Explainable AI", "HuggingFace"],
    githubUrl: "https://github.com/shubham7254/Fake-News-Detection-with-DeBERTa",
    liveUrl: "#",
    featured: false
  },
  {
    id: 7,
    title: "Satellite Component Segmentation Game",
    description: "Interactive Hugging Face app that lets users draw segmentation masks on satellite images. Built with U-Net (ResNet-34), trained on 4 spacecraft components using PyTorch Lightning and Albumentations.",
    picture: "A satellite with its solar panels picked out",
    technologies: ["Computer Vision", "U-Net", "PyTorch Lightning", "Hugging Face"],
    githubUrl: "https://github.com/shubham7254/Satellite-Component-Segmentation-Game",
    liveUrl: "#",
    featured: false
  }
];
