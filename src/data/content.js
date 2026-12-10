// All site copy lives here. Sources: Shahajadi Akter's Creative Resume (2026)
// and the original site at github.com/shahu1234/portfolio.

export const profile = {
  firstName: 'Shahajadi',
  lastName: 'Akter',
  greeting: 'Assalamualaikum, I’m',
  roles: ['Graphic Designer', 'CSE Undergraduate', 'Robotics & IoT Enthusiast'],
  intro:
    'I design brand identities, posters and visual systems — and I study Computer Science & Engineering, so every layout gets an engineer’s precision.',
  email: 'shahajadiakter890@gmail.com',
  phone: '+880 1516-596168',
  phoneHref: 'tel:+8801516596168',
  location: 'Uttara, Diabari, Dhaka, Bangladesh',
  cv: 'Shahajadi-Akter-CV.pdf',
}

export const disciplines = [
  'Brand Identity',
  'Logo Design',
  'Posters',
  'Social Media Graphics',
  'Digital Illustration',
  'Calendars & Print',
  'T-shirt Design',
  'Event Banners',
]

export const works = [
  {
    id: 'malta-hills',
    title: 'Malta Hills Group',
    discipline: 'Logo & Brand Identity',
    image: 'malta-hills.webp',
    width: 1600,
    height: 1066,
    alt: 'Malta Hills Group business card with a teal mountain-peak logo, styled on a wooden tray beside dried lavender.',
    summary:
      'A mountain mark for Malta Hills Group. The rising peaks stand for ambition, challenge and reaching new heights — the company’s drive to achieve excellence.',
    tags: ['Logo', 'Business card', 'Illustrator'],
  },
  {
    id: 'calendar-2025',
    title: 'Calendar 2025',
    discipline: 'Print Design',
    image: 'calendar-2025.webp',
    width: 1400,
    height: 1050,
    alt: 'Pink desk calendar for 2025 with peony photography on the cover and a clean monthly grid.',
    summary:
      'A desk calendar that is as useful as it is beautiful: floral photography, a clear monthly grid, and a palette that follows the brand it was made for.',
    tags: ['Print', 'Layout', 'Photoshop'],
  },
  {
    id: 'no-risk-no-story',
    title: 'No Risk, No Story',
    discipline: 'Apparel Graphic',
    image: 'no-risk-no-story.webp',
    width: 1600,
    height: 1066,
    alt: 'Man in a white T-shirt printed with “No Risk, No Story” and a hiker silhouette, standing against a graffiti wall.',
    summary:
      'Typography-led T-shirt graphic. Part of a body of apparel work spanning type-based designs, illustrated graphics and brand-focused merchandise.',
    tags: ['Apparel', 'Typography', 'Mockup'],
  },
  {
    id: 'illustrated-portrait',
    title: 'Illustrated Portrait',
    discipline: 'Digital Illustration',
    image: 'illustrated-portrait.webp',
    width: 1000,
    height: 1000,
    alt: 'Digital illustration of a woman in a teal hijab and green embroidered dress, framed by thin gold geometric lines.',
    summary:
      'Digital character portrait with hand-rendered textile detail and a fine gold geometric frame.',
    tags: ['Illustration', 'Character', 'Digital paint'],
    contain: true,
  },
]

export const services = [
  {
    title: 'Brand Identity & Logo',
    text: 'Distinctive logos and complete identity packages — marks, colour, type and business cards — that leave a lasting impression.',
  },
  {
    title: 'Posters & Social Media',
    text: 'Scroll-stopping social graphics, posters and event banners, built to read at a glance and stay on-brand.',
  },
  {
    title: 'Digital Illustration',
    text: 'Character portraits and custom illustration for brands, profiles and campaigns.',
  },
  {
    title: 'Print & Apparel',
    text: 'Calendars, certificates, T-shirts and merchandise, prepared properly for print.',
  },
]

export const tools = ['Adobe Illustrator', 'Adobe Photoshop', 'Figma']

export const experience = [
  {
    role: 'Freelance Graphic Designer',
    org: 'Independent',
    period: 'Ongoing',
    text: 'Custom logos, brand identity packages, social media graphics and event banners in Illustrator and Photoshop.',
  },
  {
    role: 'Club & Volunteer Contributor',
    org: 'Robotics & IoT Community, CSE & CSIT, SMUCT',
    period: 'Ongoing',
    text: 'Posters, banners and visual assets for technical events, seminars and robotics competitions; participant coordination and logistics.',
  },
  {
    role: 'Packaging & Operations Assistant',
    org: 'Tanzu’s Creation · Online business · Part-time',
    period: '2026 – Now',
    text: 'Product packaging, quality checks and order preparation for safe, visually appealing and timely delivery.',
  },
  {
    role: 'Private Tutor',
    org: 'School students · One-on-one',
    period: 'Part-time',
    text: 'Simplified complex subjects, structured study plans, better exam results.',
  },
]

export const education = [
  {
    title: 'B.Sc. in Computer Science & Engineering',
    place: 'Shanto-Mariam University of Creative Technology (SMUCT), Dhaka',
    meta: '7th semester · CGPA 3.30',
  },
  {
    title: 'Professional Graphic Design & Branding',
    place: 'Creative IT Institute',
    meta: 'Training · 2025',
  },
  {
    title: 'HSC — Science',
    place: 'Dhaka Milestone School and College',
    meta: '2022 · GPA 5.00',
  },
]

export const languages = [
  { name: 'Bangla', level: 'Native' },
  { name: 'English', level: 'Professional' },
]

export const projects = [
  {
    title: 'Autonomous Agricultural Robot',
    text: 'Multi-purpose robotic platform that automates soil monitoring, seed sowing and targeted irrigation, with environmental sensors and autonomous navigation.',
    stack: ['Environmental sensors', 'Autonomous navigation'],
  },
  {
    title: 'Maze Solver & Fire/Gas Detection Robot',
    text: 'Solves complex mazes with distance sensors, and uses flame and MQ-series gas sensors to detect hazards and trigger safety alerts.',
    stack: ['Distance sensors', 'MQ gas', 'Flame sensor'],
  },
  {
    title: 'Line Following Robot',
    text: 'High-speed autonomous line follower built on an IR sensor array and PID control for accurate path tracking.',
    stack: ['IR array', 'PID control'],
  },
  {
    title: 'Smart Plant Monitoring System',
    text: 'IoT plant-health monitor on ESP32/Arduino with soil-moisture and temperature/humidity sensors that automates watering alerts.',
    stack: ['ESP32', 'Arduino', 'IoT'],
  },
]

export const awards = [
  {
    year: '2026',
    title: '1st Runner-Up',
    event: 'Line Follower Robot Competition',
    note: 'High-speed path tracking and precision control.',
  },
  {
    year: '2026',
    title: 'Finalist',
    event: 'LFR, BUBT FastRobox 1.0',
    note: 'Inter-university autonomous robotics segment.',
  },
  {
    year: '2025',
    title: '2nd Runner-Up',
    event: 'University Project Showcase',
    note: 'Hardware–software innovation at the university exhibition.',
  },
]

export const competitionVenues = ['NSU', 'SEU', 'BUBT', 'SMUCT']

export const techSkills = [
  'Embedded & IoT',
  'C / C++',
  'Python',
  'Computer Vision',
  'TensorFlow',
  'Full-Stack Web',
]

export const leadership = [
  {
    title: 'SMUCT Robotics & IoT Community',
    text: 'Active member — hardware prototyping, IoT workshops and project showcases.',
  },
  {
    title: 'Event Organisation & Team Management',
    text: 'Logistics, technical track setup and volunteer teams for university robotics and tech events.',
  },
  {
    title: 'Inter-University Robotics',
    text: 'Represented university teams in LFR and robotics segments; hardware calibration and team strategy.',
  },
]
