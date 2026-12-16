const github = 'https://github.com/KingChocoLate'
const repo = github + '/Helmet_Motorcycle_Detection'
const learning = github + '/Deep_Learning/tree/'

export const profile = {
  name: 'Sophat Odom',
  location: 'Phnom Penh, Cambodia',
  email: 'sophatodom.88@gmail.com',
  github,
  linkedin: 'https://www.linkedin.com/in/sophat-odom-64853b3b3/',
  cv: '/Sophat_Odom_Research_CV.pdf'
}

export const research = {
  repo,
  results: repo + '/blob/main/docs/helmet-study/detection.csv',
  method: repo + '/blob/main/docs/helmet-study/experiments.md',
  paths: github + '/KingChocoLate/blob/main/work/paths/README.md',
  frames: [
    {
      title: 'Before',
      src: '/baseline.png',
      alt: 'YOLO11s predictions before fine-tuning at a crowded intersection in Cambodia',
      caption: 'In this image, the model detected 5 of 41 motorcycles and 0 of 40 helmets.'
    },
    {
      title: 'After',
      src: '/tuned.png',
      alt: 'Predictions at the same intersection after fine-tuning on Cambodian images',
      caption: 'In this image, the model detected 16 of 41 motorcycles and 6 of 40 helmets.'
    },
    {
      title: 'Ground truth',
      src: '/labelled.png',
      alt: 'Manually labeled motorcycles, helmets and uncovered heads at the intersection',
      caption: 'This image contains 41 labeled motorcycles and 40 labeled helmets.'
    }
  ],
  metrics: [
    ['mAP50, all three classes', '41.13%', '58.69%'],
    ['Uncovered-head precision', '34.76%', '49.65%'],
    ['Uncovered-head recall', '35.10%', '34.34%']
  ]
}

export const projects = [
  {
    title: 'Tomato leaf classification',
    meta: 'ResNet18, PyTorch',
    detail: 'I trained a ResNet18 classifier on 10 tomato leaf categories from PlantVillage. On the test set, the model misclassified 15 late blight images as early blight.',
    link: learning + 'Image_Classification',
    plots: [
      { src: '/experiments/accuracy_curve.png', alt: 'Training and validation accuracy over five epochs' },
      { src: '/experiments/confusion_matrix.png', alt: 'Test-set confusion matrix for ten tomato leaf classes' }
    ]
  },
  {
    title: 'Apple leaf classification',
    meta: 'EfficientNet-B4, PyTorch',
    detail: 'An apple leaf can show several diseases at once. I trained a multi-label classifier with six outputs and experimented with prediction thresholds to examine their effect on precision and recall.',
    link: learning + 'Multilabel_Classification'
  },
  {
    title: 'NearMe Social',
    meta: 'NestJS, PostgreSQL, Vue',
    detail: 'I led a seven-member team developing a location-based social application. I contributed to the backend and database design and coordinated the team’s work.',
    link: 'https://github.com/NearMe-Social/nms_backend'
  }
]
