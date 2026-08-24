export interface DepartmentDetails {
  title: string;
  category: string;
  description: string;
  highlights: string[];
}

export const departmentInfo: Record<string, DepartmentDetails> = {
  'About - Our Mission & Values': {
    title: 'Our Mission & Values',
    category: 'About Birla Open Minds',
    description: 'Birla Open Minds International School K R Puram, Bengaluru exists to provide a world-class, rigorous, and inspiring education. We co-labor with parents to equip young minds with intellectual stamina, research-based critical thinking, and a compassionate global core.',
    highlights: [
      'Nurturing a global-readiness mindset for the 21st century',
      'Experienced educators leading research and hands-on modules',
      'Interactive STEM, leadership development, and emotional wellbeing'
    ]
  },
  'About - Statement of Faith': {
    title: 'Core Philosophy & Values',
    category: 'About Birla Open Minds',
    description: 'We believe in fostering an inquiry-based intellectual environment. Our faculty models integrity, empathy, and innovation daily, cultivating a community rooted in high standards and collaborative learning.',
    highlights: [
      'Deeply integrated 21st-century skill development across subjects',
      'Commitment to community service, environmental care, and global citizenship',
      'Creative coding, logical reasoning, and speech-decorum tracks'
    ]
  },
  'About - Faculty & Administration': {
    title: 'Faculty & Administration',
    category: 'About Birla Open Minds',
    description: 'Our educators hold exemplary credentials, specializing in advanced international standards, inquiry-led child pedagogy, and active student research mentorship.',
    highlights: [
      '85% of faculty possess advanced research or pedagogical degrees',
      'Continuous modern professional mentorship and pedagogical training',
      'Excellent educator-student classroom ratios of 1:12'
    ]
  },
  'About - Campus Location Map': {
    title: 'Campus Location Map',
    category: 'About Birla Open Minds',
    description: 'Located in K R Puram, Bengaluru, our state-of-the-art campus hosts modern laboratories, tech-connected smart rooms, sports arenas, and collaborative arts centers.',
    highlights: [
      'Premium K R Puram Campus - Spacious, secure, and green design',
      'Advanced digital security monitoring and student tracking systems',
      'Dynamic STEM Innovation Labs, visual art chambers, and playfields'
    ]
  },
  'About - General History': {
    title: 'General History',
    category: 'About Birla Open Minds',
    description: 'An initiative of Birla Edutech Limited, our network has been revolutionising education for students across India. Backed by over a decade of prestigious service, our community stands for global leadership.',
    highlights: [
      'Revolutionising national educational standards with modern approaches',
      'Highly distinguished network of modern academic institutions',
      'Over 5,000 active alumni leading innovative modern industries'
    ]
  },
  'Admissions - Inquire Online': {
    title: 'Admissions Inquiry',
    category: 'Admissions Office',
    description: 'We are eager to help you discover the benefits of a Birla Open Minds education for your children. Submit an inquiry online to take your first step toward joining our vibrant student community.',
    highlights: [
      'Direct personal contact from an experienced Admissions Counselor',
      'Scheduled walkthrough of our modern, tech-enabled school campus',
      'Get digital information brochures and parent-engagement handbooks'
    ]
  },
  'Admissions - Enrollment Timeline': {
    title: 'Enrollment Timelines',
    category: 'Admissions Office',
    description: 'Admissions are handled on an ongoing cycle. We recommend applying early to secure priority consideration for individual grade seats.',
    highlights: [
      'Priority registration starts annually in early September',
      'Parent and child interaction with progressive assessment profiles',
      'Rolling evaluations based on grade category seats available'
    ]
  },
  'Admissions - Tuition & Fees Guidelines': {
    title: 'Tuition & Fees',
    category: 'Admissions Office',
    description: 'Birla Open Minds is committed to providing premium quality education while ensuring fee schedules remain transparent, predictable, and fully inclusive of learning materials.',
    highlights: [
      'All-inclusive digital learning device and library resource fees',
      'Sibling concession: Sibling reductions on term admissions',
      'Structured term installment payment plans via safe payment gateways'
    ]
  },
  'Admissions - Scholarship Programs': {
    title: 'Scholarship Programs',
    category: 'Admissions Office',
    description: 'We offer merit-based scholarships and student excellence grants to honor outstanding academic prodigies, sports achievers, and artistic pioneers.',
    highlights: [
      'Academic Scholars: Sizable waivers for school board top scorers',
      'Sports Scholars: Reduction for regular state & national champions',
      'Simple online portfolio evaluation with scholarship boards'
    ]
  },
  'Admissions - Pre-K & Kindergarten': {
    title: 'Early Childhood Education',
    category: 'Admissions Office',
    description: 'Our early years curriculum focuses on experiential growth and happy play, utilizing child-safe interactive centers to stimulate early motor and cognitive pathways.',
    highlights: [
      'Montessori and Reggio-Emilia inspired hands-on development',
      'Early introduction to phonology, block coding, and sensory arts',
      'Safe, modern play equipment and high teacher-caretaker ratios'
    ]
  },
  'Academics - Early Learning': {
    title: 'Early Learning Curriculum',
    category: 'Academics Program',
    description: 'Providing children with a strong developmental foundation. Through structured exploration, we cultivate early literacy, numbers, and creative self-confidence.',
    highlights: [
      'Theme-based music, digital discovery, and sensory motor coordination',
      'Experiential language development and creative play sessions',
      'Highly interactive, secure learning play-spaces and helpers'
    ]
  },
  'Academics - Elementary School Education': {
    title: 'Elementary School (Grades 1-5)',
    category: 'Academics Program',
    description: 'Our elementary instruction establishes foundations in analytical skills, language, science, history, and civic awareness, encouraging lifelong curiosity.',
    highlights: [
      'Modern smart-board labs with specialist educators for STEM and music',
      'Special child-driven logic clubs, public speaking and mental maths',
      'Strong concept-led language tracking and physical physical wellness'
    ]
  },
  'Academics - Middle School Education': {
    title: 'Middle School (Grades 6-8)',
    category: 'Academics Program',
    description: 'Transitioning through critical years of growth. Our middle school challenges students to take ownership of their learning and build robust study habits.',
    highlights: [
      'Robotics, computer science, block coding, and AI research classes',
      'Middle school student councils and environmental and green campaigns',
      'Introductory foreign language classes, athletic leagues, and band'
    ]
  },
  'Academics - High School Preparatory': {
    title: 'High School (Grades 9-12)',
    category: 'Academics Program',
    description: 'Preparing the next generation of global leaders, innovators, and thinkers with comprehensive preparatory streams, university guidance, and profile-building programs.',
    highlights: [
      'Choice of comprehensive streams spanning science, commerce, and humanities',
      'Personalized university counselors and custom career advice tracks',
      '100% placement track with students entering premium institutes globally'
    ]
  },
  'Academics - Dual-Enrollment': {
    title: 'Advanced Placement & Internships',
    category: 'Academics Program',
    description: 'Through collaborations with renowned global platforms, senior school students engage in real research internships and academic challenges to secure early advantages.',
    highlights: [
      'Partnership with national and global colleges and universities',
      'Earning certificates, leadership honors, and advanced research credits',
      'Facilitated on campus by experienced academic experts'
    ]
  },
  'Athletics - Lions Football': {
    title: 'Football Academy & Sports Programs',
    category: 'BOMIS Sports',
    description: 'A stellar tradition of athletic excellence. Under expert sports coaches, our professional academy tracks emphasize technique, collaboration, and competitive excellence.',
    highlights: [
      'Modern synthetic turf football fields and high-performance equipment',
      'District and state inter-school tournament brackets',
      'Balancing rigorous sports drills with high GPA requirements'
    ]
  },
  'Athletics - Basketball Programs': {
    title: 'Elite Basketball Programs',
    category: 'BOMIS Sports',
    description: 'Developing elite physical performance. We host state-of-the-art basketball facilities catering to elementary, middle, and senior boys and girls teams.',
    highlights: [
      'Indoor tournament court with seating arenas and physical trainers',
      'Summer bootcamps, skill development courses, and tactical drills',
      'Exemplary inter-school tournament standings and athletic scouts'
    ]
  },
  'Athletics - Soccer & Athletic Teams': {
    title: 'Athletic Teams & Sports Clubs',
    category: 'BOMIS Sports',
    description: 'Offering multiple sports across all seasons, including Soccer, Cricket, Badminton, Track and Field, Swimming, Gymnastics, and Chess.',
    highlights: [
      'Over 30 distinct sub-junior, junior, and senior team formats',
      'State-of-the-art sports gear and physical wellness frameworks',
      'Elite professional coaches with specialized physical backgrounds'
    ]
  },
  'Athletics - Athletic Facilities': {
    title: 'Campus Sports Facilities',
    category: 'BOMIS Sports',
    description: 'Our campus boasts some of the finest school sports facilities in Bengaluru, providing youth with a premium, inspiring environment to excel.',
    highlights: [
      'Focal multi-play field, indoor badminton courts, and play gyms',
      'Health counseling, nutrition advice, and sports medicine coverage',
      'Digital scoreboards and professional tracks'
    ]
  },
  'Athletics - Championship History': {
    title: 'Championships & Awards',
    category: 'BOMIS Sports',
    description: 'Our sports performance is marked by constant triumphs. Our players have captured trophies, state honors, and medals, illustrating the power of hard work and teamwork.',
    highlights: [
      'Trophies across various inter-school and state-level sports fests',
      'Best Athlete awards to excellent outstanding boys and girls in sports',
      'Wide network of alumni in university sports teams'
    ]
  },
  'FAQs - Admissions FAQs': {
    title: 'Admissions Frequently Asked Questions',
    category: 'Information & FAQ',
    description: 'Find answers about campus visits, standard grade prerequisites, student documentation, scholarship options, and admission processes.',
    highlights: [
      'Shadow student: Prospective students can spend a day attending classes',
      'Online applications are fully processed through easy admissions boards',
      'Evaluations are open throughout spring based on class seat availabilities'
    ]
  },
  'FAQs - Academic Policy FAQs': {
    title: 'Academic Policies FAQ',
    category: 'Information & FAQ',
    description: 'Learn about our grading systems, CBSE/IGCSE curriculum pathways, homework guidelines, and academic-support programs.',
    highlights: [
      'Projects and continuous evaluations form core grading metrics',
      'Specialist counseling center to assist with student adjustment',
      'Meaningful preparation without overwhelming home routines'
    ]
  },
  'FAQs - Athletic Requirement FAQs': {
    title: 'Sports & PE Guidelines FAQ',
    category: 'Information & FAQ',
    description: 'To play in our competitive school teams, students must submit active fitness forms, maintain high grades, and adhere to our positive peer conduct rules.',
    highlights: [
      'Medical certification and physical wellness certificate required',
      'Core values include respect for officials, positive peer leadership, and growth',
      'Teams participate in national and CBSE sports boards tournaments'
    ]
  },
  'FAQs - Discipline Statements': {
    title: 'Student Discipline & Character Guidelines',
    category: 'Information & FAQ',
    description: 'We believe in positive behavior tracking. Our school fosters clean digital citizenship, creative collaboration, and mutual respect among students.',
    highlights: [
      'Focus on restorative character guidance and counseling methods',
      'Comprehensive cyber-safety, digital footprint, and playground rules',
      'Collaborative parent contracts reinforcing child safety and progress'
    ]
  },
  'FAQs - General Inquiries': {
    title: 'General Inquiries FAQ',
    category: 'Information & FAQ',
    description: 'Have general questions about uniform vendors, secure transport systems, cafeteria lunch nutrition, or after-school clubs?',
    highlights: [
      'School uniforms from official designated clothing suppliers',
      'Safe GPS-tracked school buses cover major arterial Bengaluru routes',
      'Innovative lunch plans providing balanced, nutritionists-approved meals'
    ]
  },
  'Lion Parents - Parent Portal login': {
    title: 'Parent Portal Support',
    category: 'BOMIS Parents Help',
    description: 'Access academic grades, digital assignments, report cards, fee receipts, and school notices on our unified dashboard.',
    highlights: [
      'Instant connection with teachers and coordinators via portal chats',
      'Track real-time grades, progress milestones, and daily attendance logs',
      'Integrated payment gateways and updates on important upcoming events'
    ]
  },
  'Lion Parents - Family Support Network': {
    title: 'Parent Teacher Association',
    category: 'BOMIS Parents Help',
    description: 'A vibrant community that grows together. The PTA and parent committees exist to coordinate family webinars, feedback forums, and school projects.',
    highlights: [
      'Frequent parent teacher committee meets and collaborative projects',
      'Coordinating parenting webinars, safe cyber wellness talks',
      'Developing supportive network parameters for new families'
    ]
  },
  'Lion Parents - Volunteer Registration': {
    title: 'Volunteer Initiatives',
    category: 'BOMIS Parents Help',
    description: 'We encourage parents to be actively involved! Sign up to contribute to science fairs, event coordination, and reading circles on campus.',
    highlights: [
      'Simple parent coordinate listings managed by our reception desk',
      'Chamber: Library guide, career guidance mentor, or event helper',
      'Parent helpers add incredible warmth and diversity to school fests'
    ]
  },
  'Lion Parents - Lunch Room Menus': {
    title: 'Nutrition & Hot Meal Menus',
    category: 'BOMIS Parents Help',
    description: 'Providing students with fresh, energy-boosting menus. View our nutritionist-certified monthly calendars of fresh morning snacks and lunch sets.',
    highlights: [
      'Fresh hot lunches prepared by checked catering standards in school pantry',
      'Prepaid tap-and-go digital payment badges for senior school students',
      'Alergy care, vegetarian, gluten-free, and balanced snack paths'
    ]
  },
  'Lion Parents - Student Parent Handbook': {
    title: 'Student Parent Handbook Document',
    category: 'BOMIS Parents Help',
    description: 'Download the comprehensive handbook governing Birla Open Minds International School guidelines, uniform norms, transport rules, and ethics framework.',
    highlights: [
      'Detailed digital PDF detailing school hours, calendars, and systems',
      'Rules regarding mobile electronics, attendance, and uniform dress sets',
      'Required agreement signed by parents at the start of enrollment'
    ]
  }
};
