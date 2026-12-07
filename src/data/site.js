
export const profile = {
  name: 'MANISH KUMAR',
  firstName: 'MANISH',
  lastName: 'KUMAR',
  role: 'Final Year CSE Student',
  tagline:
    'I build software for the street, the engine room and the DJ booth. My tools are Java, Spring Boot and React.',
  email: '', // add your email here to show the Email link in Contact
  location: 'Chennai, India',
  github: 'https://github.com/manishyadav73',
  linkedin: 'https://www.linkedin.com/in/manish-kumar-a47057354/',
  instagram: 'https://www.instagram.com/m1nish_yadav/',
}

export const navLinks = [
  { href: '#projects', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export const aboutFocus = [
  'Problem Solving',
  'Full-Stack Development',
  'AI / ML',
  'Continuous Learning',
]

export const education = [
  {
    id: 'btech',
    period: '2023 — 2027',
    status: 'Current',
    title: 'B.Tech Computer Science Engineering',
    place: 'Vel Tech Rangarajan Dr. Sagunthala R & D Institute of Science & Technology',
    location: 'Avadi, Chennai',
    metricLabel: 'CGPA',
    metric: '8.3',
    featured: true,
  },
  {
    id: 'xii',
    period: '2023',
    title: 'Class XII — PCM',
    place: 'Daudnagar College, Daudnagar, Bihar',
    metricLabel: 'Score',
    metric: '83%',
  },
  {
    id: 'x',
    period: '2021',
    title: 'Class X',
    place: 'Patel High School, Daudnagar, Bihar',
    metricLabel: 'Score',
    metric: '91%',
  },
]

export const skillGroups = [
  { title: 'Languages', skills: ['Java', 'Python', 'C', 'SQL'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
  { title: 'Backend', skills: ['Spring Boot', 'REST APIs'] },
  { title: 'Database', skills: ['MySQL'] },
  {
    title: 'Core CS',
    skills: ['DSA', 'OOPs', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  { title: 'AI / ML', skills: ['LSTM', 'GRU', 'Streamlit'] },
  { title: 'Tools', skills: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'] },
]

export const ferrywala = {
  index: '01',
  name: 'FerryWala',
  kind: 'Full-stack',
  summary: 'A hyperlocal marketplace connecting customers with nearby vendors.',
  description:
    'A vegetable seller can pass a street full of customers without either side knowing. FerryWala lets residents find nearby vendors and order from their carts.',
  detail:
    'Vendors manage stock and accept orders in their dashboard. Spring Boot sends order updates over WebSocket so customers can follow the order without refreshing.',
  features: [
    'JWT Authentication',
    'Role-Based Access',
    'RESTful APIs',
    'Real-Time Updates',
    'Product Management',
    'Order Tracking',
  ],
  tech: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'REST API', 'WebSocket'],
  github: 'https://github.com/manishyadav73/FerryWalaProduction',
  live: 'https://ferrywalla.vercel.app/',
  nodes: [
    { title: 'Vendor', note: 'Products & Orders' },
    { title: 'Spring Boot', note: 'REST APIs', accent: true },
    { title: 'Customer', note: 'Browse & Order' },
  ],
}

export const supportingProjects = [
  {
    index: '02',
    name: 'E-Waste / Plastic Management System',
    summary:
      'An application for recording and managing electronic and plastic waste handling — from intake and classification to tracking disposal records.',
    focus: ['Intake records', 'Classification', 'Admin tracking'],
  },
  {
    index: '03',
    name: 'Hotel Room Booking Management System',
    summary:
      'A room booking system covering availability, reservations, and guest records so the booking flow stays organized from enquiry to confirmation.',
    focus: ['Availability', 'Reservations', 'Guest records'],
  },
]

export const prognosai = {
  index: '04',
  name: 'PrognosAI',
  kind: 'AI / ML',
  summary:
    'Predictive maintenance system for estimating the Remaining Useful Life of equipment from sensor data.',
  description:
    'PrognosAI uses sequence-based deep learning models to analyze equipment sensor data and estimate Remaining Useful Life.',
  detail:
    'The project combines time-series feature engineering with LSTM and GRU models and presents predictive maintenance insights through a Streamlit dashboard.',
  tech: ['Python', 'LSTM', 'GRU', 'Time-Series', 'Feature Engineering', 'Streamlit'],
  models: [
    ['LSTM', 'Sequence model', 'Long short-term memory'],
    ['GRU', 'Sequence model', 'Gated recurrent unit'],
  ],
}

export const experience = {
  org: 'Infosys Springboard',
  role: 'Software Development Intern',
  kind: 'Internship',
  summary:
    'Working on PrognosAI, an AI/ML-based predictive maintenance system that analyzes equipment sensor data to estimate Remaining Useful Life (RUL).',
  points: [
    'Applied programming concepts to practical development tasks.',
    'Strengthened problem-solving and software development fundamentals.',
    'Worked with technologies and workflows relevant to modern software development.',
  ],
  focus: [
    'LSTM & GRU-based time-series modeling',
    'Sensor data processing and feature engineering',
    'Remaining Useful Life (RUL) prediction',
    'Streamlit-based predictive maintenance dashboard',
  ],
}

export const heroStack = ['React', 'Java', 'Spring Boot', 'MySQL', 'JavaScript', 'Git']

export const aboutStats = [
  { value: '5', label: 'Selected projects', note: 'Marketplace, music software, operations tools and machine learning' },
  { value: '8.3', label: 'B.Tech CGPA', note: 'Computer Science Engineering, Vel Tech' },
  { value: '5606', label: 'TCS CodeVita rank', note: 'Season XIII, global ranking' },
  { value: '2027', label: 'Graduating', note: 'Open to software engineering roles' },
]

export const aboutBlocks = [
  {
    title: 'What I build',
    text: 'A hyperlocal marketplace, booking and waste-management systems, and a predictive maintenance model. I work across the React frontend, the Spring Boot APIs behind it, and the SQL underneath.',
  },
  {
    title: 'How I work',
    text: 'I care about flow: who the user is, what the record looks like, and what happens when something fails. I would rather ship a complete, understandable product than a pile of disconnected features.',
  },
]
