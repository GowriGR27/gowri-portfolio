import {
  EducationItem,
  SkillCategory,
  ProjectItem,
  CertificateItem,
  InternshipItem,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'Gowri GR',
  // User requested primary professional title + accurate degree subtitle
  professionalTitle: 'Electronics and Computer Engineering Student',
  degreeSubtitle: 'B.Tech in Electronics & Communication Engineering | Minor in Unmanned Aerial Vehicles (UAV)',
  tagline:
    'Bridging VLSI, embedded hardware systems, optical wireless communication, and applied machine learning.',
  location: 'Trivandrum, Kerala, India',
  phone: '+91 8921277847',
  email: 'gowrigr343@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gowri-gr-110915308',
  // Placeholder for GitHub - replace with your actual GitHub profile URL
  github: 'https://github.com/your-github-username',
  resumeFileName: 'Gowri_GR_Resume.pdf',
  heroIntro:
    'Motivated B.Tech Electronics and Communication Engineering undergraduate (2023–2027) at Mar Baselios College of Engineering and Technology with a Minor in Unmanned Aerial Vehicles. Experienced in building autonomous embedded systems, optical LiFi transceivers, PCB designs, and explainable deep learning models.',
  aboutParagraphs: [
    'I am an Electronics and Communication Engineering undergraduate at Mar Baselios College of Engineering and Technology, Thiruvananthapuram, pursuing a specialized Minor in Unmanned Aerial Vehicles (UAV). My academic foundation combines core circuit theory, digital electronics, and VLSI design tools with hands-on microcontroller interfacing and computational problem-solving.',
    'Through laboratory coursework, technical internships, and team-based engineering projects, I have worked across the hardware–software spectrum—from schematic capture and KiCad PCB layout to ESP32 autonomous robotics, underwater laser-based LiFi communication, and hybrid Vision Transformer medical imaging architectures.',
    'As Unit Coordinator for Rudhirasena under the National Service Scheme (NSS), I actively lead campus blood donation drives and coordinate community initiatives. I am eager to contribute my technical rigor, collaborative mindset, and enthusiasm for continuous learning to an academic and research-oriented college environment.',
  ],
  careerObjective:
    'To contribute to a forward-thinking academic institution by applying strong fundamentals in Electronics, Embedded Systems, VLSI design tools, and Communication Engineering—supporting laboratory instruction, collaborative student research, and technical innovation while continuously advancing my engineering expertise.',
  areasOfInterest: [
    'VLSI & Digital Electronics Systems',
    'Embedded Systems & Hardware Interfacing',
    'Unmanned Aerial Vehicles (UAV) & Autonomous Robotics',
    'Optical & Wireless Communication Systems (LiFi / RF)',
    'PCB Design & Circuit Simulation',
    'Applied Machine Learning & Explainable AI',
  ],
  languages: [
    { name: 'English', level: 'Full Professional Proficiency' },
    { name: 'Malayalam', level: 'Native or Bilingual Proficiency' },
  ],
};

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Electronics and Communication Engineering — Minor in Unmanned Aerial Vehicles (UAV)',
    institution: 'Mar Baselios College of Engineering and Technology',
    location: 'Nalanchira, Thiruvananthapuram',
    period: '2023 – 2027',
    details:
      'Core coursework and laboratory focus in Digital Electronics, VLSI Design Tools, Communication Systems, Embedded Microcontrollers, and UAV Technologies.',
  },
  {
    id: 'class12',
    degree: 'Senior Secondary Education (Class 12 – CBSE)',
    institution: 'Alan Feldman Public School',
    location: 'Kazhakuttom, Thiruvananthapuram',
    period: '2022',
    score: '87.2%',
  },
  {
    id: 'class10',
    degree: 'Secondary Education (Class 10 – CBSE)',
    institution: 'Alan Feldman Public School',
    location: 'Kazhakuttom, Thiruvananthapuram',
    period: '2020',
    score: '92.6%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'prog',
    title: 'Programming Languages',
    iconName: 'Code2',
    accent: '#367BFF',
    skills: [
      { name: 'C Programming', context: 'Embedded firmware & algorithmic logic' },
    ],
  },
  {
    id: 'hw',
    title: 'Hardware and Electronics',
    iconName: 'Cpu',
    accent: '#22D3EE',
    skills: [
      { name: 'Arduino', context: 'Sensor & optical transceiver prototyping' },
      { name: 'ESP32', context: 'Wireless RSSI sensing & rover control' },
      { name: 'Vega Processors', context: 'Indigenous RISC-V processor architecture' },
      { name: 'Hardware Interfacing', context: 'Sensors, actuators & optical modules' },
      { name: 'PCB Design', context: 'Schematic to board layout' },
    ],
  },
  {
    id: 'vlsi',
    title: 'VLSI and Digital Design',
    iconName: 'CircuitBoard',
    accent: '#8B5CF6',
    skills: [
      { name: 'Cadence', context: 'IC & electronic design automation suite' },
      { name: 'LT Spice', context: 'Analog & mixed-signal circuit simulation' },
      { name: 'VLSI Systems', context: 'Core academic specialization' },
      { name: 'Digital Electronics', context: 'Combinational & sequential logic design' },
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems & Comms',
    iconName: 'Radio',
    accent: '#367BFF',
    skills: [
      { name: 'Internet of Things (IoT)', context: 'Connected telemetry & wireless nodes' },
      { name: 'UAV Technology', context: 'B.Tech Minor specialization' },
      { name: 'LiFi Optical Systems', context: 'Laser-to-solar audio/data links' },
    ],
  },
  {
    id: 'tools',
    title: 'Software and Development Tools',
    iconName: 'Wrench',
    accent: '#22D3EE',
    skills: [
      { name: 'KiCad', context: 'Open-source EDA & PCB routing' },
      { name: 'MATLAB & Simulink', context: 'System modeling & signal analysis' },
      { name: 'Tinkercad', context: 'Rapid circuit & microcontroller simulation' },
      { name: 'Autodesk', context: '3D CAD mechanical modeling' },
      { name: 'Figma', context: 'Interface wireframing & prototyping' },
    ],
  },
  {
    id: 'other',
    title: 'Other Technical & Core Skills',
    iconName: 'Layers',
    accent: '#8B5CF6',
    skills: [
      { name: 'Machine Learning', context: 'Hybrid CNN-ViT & Explainable AI' },
      { name: 'Circuit Simulation', context: 'Pre-fabrication validation' },
      { name: 'Technical Leadership', context: 'NSS Unit Coordinator & team leads' },
      { name: 'Communication & Time Management', context: 'Event & lab coordination' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'wifi-rover',
    title: 'Autonomous Wireless Site Survey & Intelligent Wi-Fi AP Placement Rover',
    category: 'Hardware & Wireless',
    period: 'July 2026 – November 2026',
    teamSize: '4 Members',
    guide: 'Mr. Vishnu Prasad K.R.',
    shortDescription:
      'Low-cost autonomous ground rover using ESP32 RSSI sensing, spatial heat mapping, and Particle Swarm Optimization (PSO) to optimize indoor Wi-Fi access point placement.',
    fullOverview:
      'Developed a low-cost autonomous ground rover designed to automate indoor wireless site surveying and recommend optimal Wi-Fi Access Point (AP) placement. The rover traverses indoor spaces while an onboard ESP32 captures Received Signal Strength Indicator (RSSI) measurements across spatial coordinates, transforming raw signal readings into actionable coverage heat maps.',
    contribution:
      'Collaborated within a 4-member engineering team under the guidance of Mr. Vishnu Prasad K.R. on ESP32 RSSI acquisition workflows, spatial coverage mapping, and integrating Particle Swarm Optimization (PSO) logic to identify dead zones and recommend AP relocation.',
    technologies: ['ESP32', 'Embedded C', 'Wi-Fi RSSI Telemetry', 'Particle Swarm Optimization (PSO)', 'Autonomous Robotics'],
    keyFeatures: [
      'Automated indoor spatial scanning using an ESP32-equipped ground rover',
      'Generation of real-time spatial Wi-Fi signal-strength (RSSI) heat maps',
      'Automated detection of weak-coverage and dead-signal indoor zones',
      'Particle Swarm Optimization (PSO) algorithm to compute optimal Access Point placement and relocation',
    ],
    githubUrl: '', // Leave empty or add your repository URL in portfolioData.ts
    visualTheme: 'rover',
  },
  {
    id: 'cervifusion',
    title: 'CERVIFUSION: A Hybrid Network for Cervical Cancer Detection',
    category: 'AI & Medical Imaging',
    period: 'July 2026 – November 2026',
    teamSize: '4 Members',
    guide: 'Dr. Aswathy Madhu',
    shortDescription:
      'Hybrid deep learning framework combining EfficientNet-B0 and Vision Transformer (ViT) with attention-based feature fusion and Grad-CAM interpretability for Pap smear classification.',
    fullOverview:
      'Designed and implemented a hybrid deep learning classification framework for automated cervical cell analysis from Pap smear microscopy images. By pairing convolutional local feature extraction with transformer-based global context modeling, the architecture addresses multi-scale cellular morphology while maintaining clinical transparency.',
    contribution:
      'Worked in a 4-member research team supervised by Dr. Aswathy Madhu to integrate EfficientNet-B0 and Vision Transformer (ViT) branches via attention-based feature fusion and incorporate Grad-CAM visual explanations.',
    technologies: ['EfficientNet-B0', 'Vision Transformer (ViT)', 'Attention Feature Fusion', 'Grad-CAM (XAI)', 'Deep Learning'],
    keyFeatures: [
      'Dual-branch feature extraction combining EfficientNet-B0 (local textures) and Vision Transformer (global spatial relationships)',
      'Attention-based feature fusion module to weight diagnostic representations',
      'Grad-CAM Explainable AI (XAI) heatmaps highlighting critical cellular regions for model interpretability',
    ],
    githubUrl: '',
    visualTheme: 'cervifusion',
  },
  {
    id: 'underwater-lifi',
    title: 'Underwater Communication Using LiFi Technology',
    category: 'Optical Communication',
    period: 'January 2026 – April 2026',
    teamSize: '4 Members',
    shortDescription:
      'Optical wireless transceiver prototype transmitting audio and digital data signals through salt water using an Arduino controller, laser diode emitter, and solar panel receiver.',
    fullOverview:
      'Implemented an underwater Light Fidelity (LiFi) communication prototype capable of transmitting both audio and data signals across a salt-water medium where conventional RF signals suffer severe attenuation. The hardware link demonstrates visible-light optical modulation and photovoltaic signal recovery.',
    contribution:
      'Co-developed the end-to-end optical transmitter and receiver hardware prototype in a 4-member team, interfacing the laser diode modulation stage and solar panel detector circuit with Arduino microcontrollers.',
    technologies: ['Arduino', 'Laser Diode Optical Transmitter', 'Solar Panel Photodetector', 'LiFi Modulation', 'Hardware Interfacing'],
    keyFeatures: [
      'Dual-mode transmission of both analog audio and digital data signals through salt water',
      'Arduino-controlled laser diode optical transmitter stage',
      'Solar panel receiver architecture engineered to detect and demodulate modulated light beams',
    ],
    githubUrl: '',
    visualTheme: 'lifi',
  },
];

export const INTERNSHIPS_DATA: InternshipItem[] = [
  {
    id: 'unibotix',
    role: 'Engineering Intern',
    organization: 'Unibotix Innovations',
    location: 'Thiruvananthapuram',
    period: 'May 2, 2025 – May 13, 2025',
    highlights: [
      'Performed electronic circuit simulation and validation using Tinkercad.',
      'Designed printed circuit boards (PCBs) using KiCad EDA tools.',
      'Gained practical exposure to 3D CAD modelling workflows.',
    ],
  },
  {
    id: 'assistive-tech',
    role: 'Assistive Technology Intern',
    organization: 'Assistive Technology Internship Program',
    location: 'Thiruvananthapuram',
    period: 'July 1, 2024 – July 12, 2024',
    highlights: [
      'Participated in clinical and technical field visits to NISH (National Institute of Speech & Hearing), Pallium India, and SCTIMST.',
      'Engaged in user-centered idea pitching and assistive technology awareness activities.',
    ],
  },
  {
    id: 'jayamatha',
    role: 'Industrial Trainee / Intern',
    organization: 'Jayamatha Industrial Training Institute',
    location: 'Thiruvananthapuram',
    period: 'June 26, 2024 – June 28, 2024',
    highlights: [
      'Completed foundational hands-on training in automotive, electrical, refrigeration, and air-conditioning systems.',
      'Gained exposure to industrial hardware systems, engineering applications, and operational safety.',
    ],
  },
];

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-nptel-soft-skills',
    title: 'Developing Soft Skills and Personality',
    issuer: 'NPTEL',
    date: 'August–October 2026',
    scoreOrBadge: 'Score: 88%',
    filePath: 'certificates/npteldevl of soft skills.png',
  },
  {
    id: 'cert-assistive-tech',
    title: 'Assistive Technology Internship 2024',
    issuer: 'MBCET & IEEE EMBS Kerala Chapter',
    date: 'July 2024',
    filePath: 'certificates/assistivetech.jpeg',
  },
  {
    id: 'cert-cisco-iot',
    title: 'Introduction to IoT and Digital Transformation',
    issuer: 'Cisco Networking Academy',
    date: 'June 2025',
    filePath: 'certificates/IOT CERT.png',
  },
  {
    id: 'cert-isro-gis',
    title: 'AI/ML for Geodata Analysis',
    issuer: 'Indian Institute of Remote Sensing, ISRO',
    date: 'October 2026',
    filePath: 'certificates/isro.jpeg',
  },
  {
    id: 'cert-jayamatha',
    title: 'Internship in Automotive, Electrical, Refrigeration and Air Conditioning',
    issuer: 'Jayamatha Industrial Training Institute',
    date: 'June 2024',
    filePath: 'certificates/jaymathainternship.jpeg',
  },
  {
    id: 'cert-drone-uas',
    title: 'Drone/UAS Technologies: Learning by Doing',
    issuer: 'National Institute of Technology Calicut',
    date: 'June 2025',
    scoreOrBadge: 'Assessment Score: 76%',
    filePath: 'certificates/nitc.jpeg',
  },
  {
    id: 'cert-simscape',
    title: 'Simscape Onramp',
    issuer: 'MathWorks Training Services',
    date: 'September 2025',
    scoreOrBadge: '100%',
    filePath: 'certificates/SIMSCAPE.png',
  },
  {
    id: 'cert-simulink',
    title: 'Simulink Onramp Course',
    issuer: 'MathWorks Training Services',
    date: 'July 2025',
    scoreOrBadge: '100%',
    filePath: 'certificates/simulink.png',
  },
  {
    id: 'cert-skybound',
    title: 'SKYBOUND Annual General Meet',
    issuer: 'IEEE Aerospace and Electronic Systems Society, Kerala Chapter',
    date: 'December 2025',
    filePath: 'certificates/skybound.jpeg',
  },
  {
    id: 'cert-space-lab',
    title: 'Remote Sensing and GIS for Disaster Management',
    issuer: 'India Space Lab',
    date: 'August 2026',
    filePath: 'certificates/spacelab.jpeg',
  },
];

export const LEADERSHIP_ACTIVITIES = [
  {
    role: 'Unit Coordinator — Rudhirasena',
    organization: 'National Service Scheme (NSS), MBCET',
    period: '2024 – Present',
    points: [
      'Coordinated campus-wide blood donation drives and donor mobilization under Rudhirasena.',
      'Volunteered in National Service Scheme (NSS) community outreach events and residential camps.',
    ],
  },
];
