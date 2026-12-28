// The featured projects come first and are shown in full, the rest as a short list
export const projectsData = [
  {
    id: 4,
    featured: true,
    title: "Autonomous Driving Vision",
    picture: "A street in which every vehicle has been picked out",
    description: "Vehicles are hard to detect at night, in rain and in fog. Fine-tuned Xception U-Net, DeepLabV3+ and MobileNetV2 segmentation models on BDD100K, with focal loss and class rebalancing for the classes that rarely appear.",
    result: "12% higher mIoU than the baseline",
    technologies: ["PyTorch", "Segmentation", "BDD100K"],
    githubUrl: "https://github.com/shubham7254/Weather-and-Night-Time-Image-Segmentation-for-Autonomous-Driving"
  },
  {
    id: 1,
    featured: true,
    title: "Legal Data Assistive Tool",
    picture: "A long document with its key lines highlighted, and a short summary in front",
    description: "Legal professionals need the gist of a case without reading every page. Summarizes long legal documents with DistilBART and Legal Pegasus, after chunking, keyword ranking and POS tagging. Published with IEEE.",
    result: "40% faster preprocessing",
    technologies: ["Transformers", "Hugging Face", "Flask"],
    githubUrl: "https://github.com/shubham7254/Legal-Data-Assistive-Tool-Using-Deep-Learning"
  },
  {
    id: 2,
    featured: true,
    title: "Speech to Image Generation",
    picture: "A sound wave next to the framed landscape it describes",
    description: "Describe a picture out loud and get it back with the same subject every time. Whisper turns speech into the prompt, and Stable Diffusion v2, personalized with DreamBooth, draws it.",
    result: "30% less GPU use with mixed precision training",
    technologies: ["PyTorch", "Whisper", "Stable Diffusion"],
    githubUrl: "https://github.com/shubham7254/Speech-to-Image-Generation-Using-Diffusion-Model"
  },
  {
    id: 6,
    featured: true,
    title: "Fake News Detection with SHAP",
    picture: "A chart of how strongly each word pushes the verdict one way or the other",
    description: "A verdict on a news story is only useful if you can see the reason. Fine-tuned DeBERTa-v3 to flag misinformation, with SHAP showing how much each word counted.",
    result: "0.92 AUC",
    technologies: ["DeBERTa-v3", "SHAP", "Hugging Face"],
    githubUrl: "https://github.com/shubham7254/Fake-News-Detection-with-DeBERTa"
  },
  {
    id: 5,
    title: "Chest X-ray Disease Classifier",
    picture: "A rib cage with one highlighted area in a lung",
    description: "ResNet-18 that checks NIH ChestX-ray14 images for 14 conditions.",
    githubUrl: "https://github.com/shubham7254/Chest-X-ray-Multi-label-Disease-Classifier-NIH-Dataset"
  },
  {
    id: 7,
    title: "Satellite Component Segmentation Game",
    picture: "A satellite with its solar panels picked out",
    description: "A Hugging Face app where you draw segmentation masks on satellite images, built with a U-Net.",
    githubUrl: "https://github.com/shubham7254/Satellite-Component-Segmentation-Game"
  },
  {
    id: 3,
    title: "AI News Highlights System",
    picture: "A news video with a play button and its narration track",
    description: "Agents that find AI news, summarize it and produce a narrated video.",
    githubUrl: "https://github.com/shubham7254/AI-News-Highlights-Multi-Agent-System"
  }
];
