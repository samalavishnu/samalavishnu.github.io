export const profile = {
  name: 'Samala Vishnu Teja',
  email: '018vishnuteja@gmail.com',
  phone: '+91 9030131979',
  phoneHref: 'tel:+919030131979',
  location: 'Warangal, Telangana, India',
  github: 'https://github.com/samalavishnu',
  linkedin: 'https://www.linkedin.com/in/vishnu-teja-6756b52b',
}

export const projects = [
  {
    title: 'Privacy-preserving federated learning for medical imaging',
    status: 'In progress',
    summary: 'Classifying tuberculosis chest X-rays across clients that never share their raw images.',
    points: [
      'Collaborative TB classification with GoogLeNet, MobileNetV4 and TinyViT.',
      'Compares centralized training against FedAvg, FedSGD, Adaptive, FedAdam and FedProx.',
      'Evaluates IID and non-IID data splits, with and without differential privacy.',
    ],
    tags: ['Python', 'Deep learning', 'Federated learning', 'Differential privacy'],
  },
  {
    title: 'Worker Connect',
    status: 'Full-stack',
    summary: 'A service marketplace that connects customers with local workers.',
    points: [
      'Separate Admin, Worker and User roles across about 15 relational tables.',
      'Spring Boot backend with JWT security and JPA/Hibernate on Supabase PostgreSQL.',
      'React 18 and Vite frontend with Razorpay payments and real-time WebSocket/STOMP notifications.',
      'Documented with requirements, a 26-endpoint REST API reference and a Postman testing guide.',
    ],
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'JWT', 'Razorpay', 'WebSocket'],
  },
  {
    title: 'Mentor-Mentee Matching Platform',
    status: 'Live',
    summary: 'Matches mentors and mentees by skills, interests and career goals.',
    points: [
      'JWT authentication, role-based access control and REST APIs for users and mentorship requests.',
      'Responsive screens for profiles, mentor discovery and session scheduling, backed by MongoDB.',
      'Delivered as the main project of a full-stack development internship.',
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    link: { href: 'https://mentor-mentee-frontend.vercel.app', label: 'Open the live demo' },
  },
]

export const skills = [
  ['Languages', ['Python', 'Java', 'C/C++', 'JavaScript']],
  ['AI and ML', ['Machine learning', 'Deep learning', 'Federated learning']],
  ['Web and backend', ['React', 'Vite', 'Node.js', 'Express.js', 'Spring Boot', 'REST APIs', 'JWT', 'Role-based access']],
  ['Data', ['MongoDB', 'PostgreSQL', 'Supabase', 'JPA/Hibernate']],
  ['Tools', ['Git', 'GitHub', 'Vercel', 'Postman', 'API documentation']],
  ['Computer science', ['Data structures and algorithms', 'OOP', 'DBMS', 'Computer networks']],
  ['How I work', ['Debugging', 'Rapid prototyping', 'Technical writing', 'Teamwork', 'Time management']],
]

export const education = [
  { school: 'Kakatiya Institute of Technology and Science', place: 'Hanamkonda, Telangana', what: 'B.Tech, Computer Science Engineering (AI & ML)', when: '2023 to 2027', score: 'CGPA 7.33' },
  { school: 'Sri Chaitanya Junior College', place: 'Hyderabad, Telangana', what: 'Senior Secondary (XII), MPC', when: '2021 to 2023', score: '78.5%' },
  { school: 'Aryabhatta Concept School', place: 'Hanamkonda, Telangana', what: 'Secondary School Certificate (SSC)', when: '2020 to 2021', score: 'GPA 10.0' },
]
