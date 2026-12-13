const helmetRepo = 'https://github.com/KingChocoLate/Helmet_Motorcycle_Detection'
const helmetImages = 'https://raw.githubusercontent.com/KingChocoLate/Helmet_Motorcycle_Detection/main/docs/helmet-study'

export const profile = {
  name: 'Sophat Odom',
  role: 'Final-year Computer Science Student',
  headline: 'Computer Vision & Visual Computing',
  location: 'Phnom Penh, Cambodia',
  email: 'sophatodom.88@gmail.com',
  github: 'https://github.com/KingChocoLate',
  linkedin: 'https://www.linkedin.com/in/sophat-odom-64853b3b3/',
  summary:
    'I am a fifth-year student at the Institute of Technology of Cambodia. I started learning deep learning on my own and built two image classification projects to put what I learned into practice. I later worked on motorcycle helmet detection during my internship. I am now working on pedestrian-path segmentation and exploring 3D computer vision.'
}

export const research = {
  helmet: {
    title: 'Motorcycle helmet detection in Cambodian traffic',
    subtitle: 'Research internship · Institute of Technology of Cambodia',
    period: 'Jul – Sep 2026',
    supervisor: 'NOU Sotheany',
    question: 'Can a helmet detector trained in India work in Cambodian traffic?',
    description:
      'The model performed well on its original dataset, but struggled with local traffic images. I wanted to find out whether a small amount of Cambodian training data could help. I fine-tuned the model on 160 local images and compared the results on the same 600 evaluation images.',
    scores: [
      { label: 'Indian test set', value: '92.08%' },
      { label: 'Cambodian test set', value: '41.13%' },
      { label: 'After fine-tuning (Cambodia)', value: '58.69%' }
    ],
    images: [
      { title: 'Before fine-tuning', src: `${helmetImages}/baseline.png`, alt: 'Baseline helmet and motorcycle detections at a Cambodian intersection', caption: '5 of 41 motorcycles matched · 0 of 40 helmets matched' },
      { title: 'After fine-tuning', src: `${helmetImages}/tuned.png`, alt: 'Fine-tuned model predictions on the same Cambodian intersection', caption: '16 of 41 motorcycles matched · 6 of 40 helmets matched' }
    ],
    observation:
      'The fine-tuned model found more motorcycles and helmets, but still missed most of the helmets in this scene. Across the evaluation set, it also missed roughly two-thirds of the uncovered heads.',
    next:
      'I would like to test smaller image crops to see whether they help with distant riders. Some camera locations appeared in more than one dataset split, so I would also test at new intersections.',
    link: helmetRepo
  },
  segmentation: {
    title: 'Pedestrian-path segmentation',
    subtitle: 'LBE/JICA research project · Institute of Technology of Cambodia',
    period: 'Oct 2026 – Present',
    description:
      'I am testing segmentation models and comparing their predictions with the existing model in our project. The goal is to distinguish areas that pedestrians can walk on from areas that may be risky or inaccessible.',
    classes: [
      { name: 'Walkable', examples: 'Sidewalks, pedestrian crossings' },
      { name: 'Risky', examples: 'Roads, bike paths, ground' },
      { name: 'Non-walkable', examples: 'Other areas' }
    ],
    note: 'The class grouping and model evaluation are still in progress.'
  }
}

export const focusAreas = [
  {
    title: 'Learning from limited data',
    text: 'My helmet detection internship made me interested in how models behave when the training and target environments are different.'
  },
  {
    title: 'Understanding scenes',
    text: 'I am interested in how segmentation can help a system understand its surroundings, especially from a pedestrian’s point of view.'
  },
  {
    title: '3D computer vision',
    text: 'I am currently learning about camera geometry, object pose estimation and 3D reconstruction. I want to understand how 2D images can be used to recover 3D structure.'
  }
]

export const experiments = [
  {
    title: 'Tomato leaf disease classification',
    subtitle: 'Single-label image classification',
    description:
      'After following a 25-hour deep learning bootcamp, I wanted to see whether I could build a complete training pipeline myself. I used 10 classes from PlantVillage, prepared the dataset, trained a classifier with a pretrained ResNet18 and evaluated it on a separate test set.',
    learning:
      'This was my first step toward understanding how data preparation, training, validation and prediction fit together. I also built a small Streamlit demo to try the model on uploaded images.',
    stack: ['PyTorch', 'ResNet18', 'Streamlit'],
    images: [
      { src: '/experiments/accuracy_curve.png', alt: 'Training and validation accuracy over five epochs', caption: 'Training and validation accuracy' },
      { src: '/experiments/confusion_matrix.png', alt: 'Confusion matrix for the ten tomato leaf classes', caption: 'Test-set confusion matrix' }
    ]
  },
  {
    title: 'Apple leaf disease classification',
    subtitle: 'Multi-label image classification',
    description:
      'I wanted to go beyond predicting a single class per image. Using the Plant Pathology 2021 dataset, I built a multi-label classification pipeline with a pretrained EfficientNet-B4 to predict six possible labels.',
    learning:
      'I worked with multi-hot targets, sigmoid outputs, weighted binary cross-entropy and prediction thresholds. I used micro and macro F1 scores to evaluate the model and built another Streamlit demo.',
    stack: ['PyTorch', 'EfficientNet-B4', 'Streamlit']
  }
]

export const projects = [
  {
    title: 'NearMe Social',
    subtitle: 'Team lead · Full-stack academic project',
    period: 'Mar – Jun 2026',
    link: 'https://nmsfrontend.vercel.app/',
    description:
      'A location-based social web application built by our team of seven students. I worked on the backend and database, and coordinated tasks between team members.',
    stack: ['Vue 3', 'NestJS', 'PostgreSQL', 'Docker']
  }
]

export const education = {
  degree: 'Engineering Degree in Information and Communication',
  school: 'Institute of Technology of Cambodia',
  status: 'Computer Science · Year 5',
  expectedGraduation: 'July 2027',
  gpa: '4.0/4.0',
  courses: ['Artificial Intelligence', 'Image Processing', 'Data Mining', 'Natural Language Processing']
}
