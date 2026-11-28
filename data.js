/* =========================================================
   All site content lives here. Edit this file to update the
   portfolio — no build step needed.
   ========================================================= */
window.SITE = {
  name: 'Rojin Prajapati',
  roles: [
    'Full Stack Software Engineer',
    'iOS Developer',
    'AI-Driven Builder',
    'Professional Soccer Athlete',
  ],
  tagline:
    'I build full-stack features for a live 911/EMS dispatch and billing platform — and I love crafting mobile apps that feel great to use.',
  resume: 'assets/Rojin_Prajapati_Resume.pdf',
  location: 'Kalamazoo, MI',
  mapsUrl: 'https://goo.gl/maps/xESCQ4pfQ1qQKegf7',
  email: 'rojin.prajapati7@gmail.com',

  socials: [
    { label: 'GitHub', handle: 'rojinpra7', href: 'https://github.com/rojinpra7', icon: 'github' },
    { label: 'LinkedIn', handle: 'in/rojinprajapati', href: 'https://www.linkedin.com/in/rojinprajapati/', icon: 'linkedin' },
    { label: 'Instagram', handle: '@rojinprazapati', href: 'https://www.instagram.com/rojinprazapati/', icon: 'instagram' },
  ],

  about: [
    'I’m a <strong>Full Stack Software Engineer at Traumasoft</strong>, where I help transform EMS (Emergency Medical Services) operations through an all-in-one platform that manages dispatch, billing, assets, and personnel. I’m our sprint team’s <strong>sole billing lead</strong> — the team relies on me for billing features, billing questions, and critical billing bug fixes. Day to day I move between PHP/MySQL business logic, REST APIs, and Vue 3 interfaces — and I ship through an <strong>AI-driven development lifecycle</strong>, writing PRDs precise enough for AI agents to execute and orchestrating them through build and review.',
    'Before that I contributed to the open-source <strong>Mozilla Firefox iOS</strong> app and built React Native features at the startup <strong>Pranos</strong>. I graduated in Computer Science from <strong>Western Michigan University</strong> and I’m now pursuing an <strong>M.S. in Information Studies at Trine University</strong>.',
    'Beyond tech, I’m a <strong>professional soccer athlete</strong>. Sport taught me discipline, teamwork, leadership, and resilience — values I bring into every collaborative engineering team. I also love videography and filmmaking, and in my free time I explore how blockchain can drive transparency across industries.',
  ],
  facts: [
    { label: 'Location', value: 'Kalamazoo, MI · open to relocate', icon: 'pin' },
    { label: 'Interests', value: 'Soccer, Hiking, Videography, Filmmaking, Blockchain', icon: 'spark' },
    { label: 'Currently', value: 'Traumasoft · M.S. @ Trine University', icon: 'briefcase' },
  ],
  stats: [
    { value: 'auto-years', suffix: '+', label: 'Years full-time at Traumasoft' },
    { value: 5, suffix: '', label: 'Product modules shipped across' },
    { value: 20, suffix: '+', label: 'Pages hardened against SQL injection' },
    { value: 3.71, suffix: '', label: 'Undergrad GPA, B.S. Computer Science', decimals: 2 },
  ],

  experience: [
    {
      company: 'Traumasoft',
      role: 'Full Stack Software Engineer',
      type: 'Full-time · On-site',
      location: 'Portage, MI',
      start: 'May 2024',
      end: 'Present',
      logo: 'TS',
      color: '#7bd88f',
      summary:
        'An all-in-one platform that manages every aspect of EMS operations — 911 dispatch (CAD), billing, scheduling, ePCR, assets, and personnel.',
      badge: 'Billing Lead',
      lead: {
        title: 'Sole billing lead on the sprint team',
        text: 'I’m the <strong>sole billing lead and billing domain expert on our sprint team</strong>. The team relies on me for all billing-related features, billing questions, and critical bug fixes in the billing product — the revenue-critical path of the platform. That includes Batch Credits V2, Billing Validation Rules, custom billing forms and invoices, and Waystar real-time eligibility integrations.',
      },
      split: [
        { label: 'Backend', pct: 53 },
        { label: 'Frontend', pct: 38 },
        { label: 'API', pct: 10 },
      ],
      highlights: [
        { title: 'Killed a vulnerability class', text: 'Remediated <strong>all critical SQL injection findings</strong> from an external pen test across <strong>20+ pages</strong>, then replaced one-off patches with a <strong>shared input-validation layer</strong> enforced across Billing, CAD, Scheduling, ePCR and User Admin — supporting SOC 2 readiness.' },
        { title: 'Batch Credits V2', text: 'Built core functionality for the platform’s <strong>largest revenue-path rewrite</strong> — the main Vue 3 batch grid and a reusable column picker adopted across the module. Became the <strong>primary owner</strong> post-release.' },
        { title: 'AI-driven delivery (AI-DLC)', text: 'Run pod sessions with product, QA and engineering to produce PRDs that <strong>AI agents can execute accurately</strong>, then orchestrate those agents across build and review to ship faster with higher quality.' },
      ],
      bullets: [
        'Deliver full-stack features across <strong>5 product modules</strong> on a live 911/EMS dispatch and billing platform.',
        'Drove major enhancements to the <strong>Billing Validation Rules</strong> platform (REST API + Vue 3 UI), replacing hard-coded validators with a self-service page so billing staff configure new rules without a code change or deploy.',
        'Owned two modules in a team-wide <strong>internationalization</strong> effort on a new PHP 8 branch — localized address, date, phone and identifier handling — opening international markets while keeping US behavior intact.',
        'Delivered customer deployments end to end: custom billing forms and invoices, service configuration, and <strong>Waystar real-time eligibility</strong> integrations — turning one-off migrations into a repeatable onboarding process.',
        'Rotate through a two-week <strong>production support</strong> cycle across every module, owning triage and resolution of P1 and high-severity customer issues.',
      ],
      tools: ['PHP', 'JavaScript', 'Vue 3 / Vite', 'Vuetify', 'MySQL', 'Yii', 'REST APIs', 'AWS S3', 'Claude', 'Cursor', 'GitHub Copilot', 'Datadog', 'Bitbucket', 'Jira'],
    },
    {
      company: 'Mozilla',
      role: 'Open Source iOS Engineer',
      type: 'Open source',
      location: 'Remote',
      start: 'Mar 2024',
      end: 'Apr 2024',
      logo: 'M',
      color: '#ff7139',
      summary: 'Contributor to the Mozilla Firefox for iOS app.',
      bullets: [
        'Active open-source contributor with <strong>5+ GitHub contributions</strong> to the Firefox iOS codebase.',
        'Worked in a large, production Swift/UIKit codebase following Mozilla’s review and contribution process.',
      ],
      links: [{ label: 'mozilla-mobile/firefox-ios', href: 'https://github.com/mozilla-mobile/firefox-ios' }],
      tools: ['Swift', 'UIKit', 'Xcode', 'Git', 'GitHub'],
    },
    {
      company: 'Pranos',
      role: 'Software Engineer Intern',
      type: 'Internship',
      location: 'Remote',
      start: 'Jun 2022',
      end: 'Feb 2024',
      logo: 'P',
      color: '#5aa9ff',
      summary: 'Startup building the HoloGlass AR display system.',
      bullets: [
        'Built and maintained <strong>React Native</strong> features (JavaScript/TypeScript) enabling users to publish and control multimedia on the <strong>HoloGlass AR</strong> system.',
        'Evaluated React Native Bluetooth libraries and implemented <strong>iOS Bluetooth permission handling</strong> that unblocked the app’s App Store submission.',
        'Improved code quality and performance by optimizing the codebase and modularizing the navigation screens.',
      ],
      tools: ['React Native', 'TypeScript', 'JavaScript', 'iOS', 'Bluetooth'],
    },
    {
      company: 'Western Michigan University',
      role: 'Web Content Manager',
      type: 'Office of Diversity & Inclusion',
      location: 'Kalamazoo, MI',
      start: 'Sep 2021',
      end: 'Dec 2022',
      logo: 'W',
      color: '#f5c451',
      summary: 'Managed the department’s website, design, and digital presence.',
      bullets: [
        'Managed the department website and digital content in <strong>Drupal CMS</strong>.',
        'Grew Instagram from <strong>0 to 200 followers</strong> and increased web traffic <strong>~15%</strong> through SEO improvements.',
        'Led graphic design and content creation with Canva and Adobe Photoshop to promote diversity initiatives.',
      ],
      tools: ['Drupal', 'SEO', 'Adobe Photoshop', 'Canva'],
    },
    {
      company: 'Develop for Good',
      role: 'Backend Developer / Design Intern',
      type: 'Internship',
      location: 'Remote',
      start: 'Feb 2022',
      end: 'Apr 2022',
      logo: 'D',
      color: '#c792ea',
      summary: 'Pro-bono engineering for a nonprofit produce distribution network.',
      bullets: [
        'Designed and implemented an <strong>operations dashboard</strong> for a nonprofit distributing <strong>6,000 lbs of produce weekly</strong>, replacing manual tracking with data-driven reporting.',
        'Collaborated with designers on <strong>Figma</strong> wireframes and <strong>Airtable</strong> mockups based on client pain points and feedback.',
      ],
      tools: ['Airtable', 'Figma', 'Dashboards'],
    },
    {
      company: 'WMU — CS Department',
      role: 'Grader Assistant',
      type: 'Part-time',
      location: 'Kalamazoo, MI',
      start: 'Jan 2021',
      end: 'May 2021',
      logo: 'CS',
      color: '#8b9bb4',
      summary: 'Teaching support for C Programming for Engineers / Cybersecurity.',
      bullets: ['Assessed and graded code submissions from <strong>120 students</strong> in the C Programming for Engineers / Cybersecurity course.'],
      tools: ['C', 'VS Code'],
    },
  ],

  projects: [
    { title: 'Firefox for iOS', tags: ['open-source', 'ios'], tech: ['Swift', 'UIKit'], description: 'Open-source contributions to Mozilla’s Firefox iOS browser — 5+ merged GitHub contributions.', url: 'https://github.com/mozilla-mobile/firefox-ios', icon: '🦊', featured: true },
    { title: 'Scrumdinger', tags: ['ios'], tech: ['Swift', 'SwiftUI', 'AVFoundation'], description: 'An iOS app that helps teams run their daily scrums, using AVFoundation for real-time speech-to-text transcription.', url: 'https://github.com/rojinpra7/ScrumDinger', image: 'assets/projects/Scrumdinger.jpg', featured: true },
    { title: 'Today Reminder', tags: ['ios'], tech: ['Swift', 'UIKit'], description: 'An iOS productivity app that presents daily reminders and helps users stay focused on their daily tasks.', url: 'https://github.com/rojinpra7/TodayReminder', image: 'assets/projects/Today.jpg' },
    { title: 'ExploreCity', tags: ['ios'], tech: ['Swift', 'MapKit', 'CoreLocation'], description: 'Helps people moving to a new city search it, find great spots based on personal interests, and settle in with an interactive map and guide.', url: 'https://github.com/rojinpra7/ExploreCity', icon: '🗺️' },
    { title: 'Treadmill Workout Tracker', tags: ['ios'], tech: ['Swift', 'SwiftUI'], description: 'An iOS running-tracking health app for logging treadmill workouts.', url: 'https://github.com/rojinpra7/Treadmill_Workout_Tracker', icon: '🏃' },
    { title: 'Instagram Clone', tags: ['ios'], tech: ['Swift', 'Parse'], description: 'Lets users log in/out and upload and comment on photos.', url: 'https://github.com/rojinpra7/Parstagrams', image: 'assets/projects/portfolio-1.jpg' },
    { title: 'Flix Movie Browser', tags: ['ios'], tech: ['Swift', 'REST API'], description: 'Browse, view, and scroll through a list of movies.', url: 'https://github.com/rojinpra7/Flix', image: 'assets/projects/portfolio-2.jpg' },
    { title: 'Twitter Clone', tags: ['ios'], tech: ['Swift', 'OAuth'], description: 'Log in to an existing Twitter account to compose, favorite, and retweet tweets.', url: 'https://github.com/rojinpra7/Twitter', image: 'assets/projects/portfolio-4.jpg' },
    { title: 'Memorize & Set (Stanford CS193p)', tags: ['ios'], tech: ['SwiftUI', 'MVVM'], description: 'Card games built for Stanford’s CS193p course, Developing Apps for iOS, using SwiftUI and MVVM.', url: 'https://github.com/rojinpra7/Set-Game', icon: '🃏' },
    { title: 'Online Shopping', tags: ['web'], tech: ['HTML', 'CSS', 'JavaScript'], description: 'An e-commerce website for buying a variety of products.', url: 'https://github.com/rojinpra7/OnlineWebsite', image: 'assets/projects/portfolio-3.jpg' },
  ],

  skills: {
    Languages: ['PHP', 'JavaScript', 'TypeScript', 'Swift', 'Java', 'Python', 'SQL', 'C', 'C#', 'HTML', 'CSS'],
    Frameworks: ['Vue.js', 'Vuetify', 'jQuery', 'Yii', 'React', 'React Native', 'SwiftUI', 'UIKit', 'Django', 'Spring Boot', 'ASP.NET', 'MapKit', 'Core Location', 'Core Animation', 'AVFoundation', 'MVVM', 'MVC'],
    'AI': ['AI-driven development (AI-DLC)', 'AI agent orchestration', 'PRD-driven specs for AI', 'Claude', 'Cursor', 'GitHub Copilot'],
    Tools: ['Xcode', 'VS Code', 'PhpStorm', 'Git', 'Bitbucket', 'Jira', 'AWS S3', 'MySQL', 'Navicat', 'Datadog', 'Figma', 'Linux', 'WordPress', 'Drupal', 'Airtable', 'Adobe Suite', 'DaVinci Resolve'],
  },

  education: [
    {
      school: 'Trine University',
      degree: 'M.S. in Information Studies',
      detail: 'Hybrid',
      dates: 'Mar 2026 – Mar 2027 (Expected)',
      progress: true,
      coursework: ['Cloud Computing', 'Cybersecurity', 'Project Management', 'Network Management', 'Data Science & Big Data', 'Advanced Database', 'System Engineering Analysis'],
    },
    {
      school: 'Western Michigan University',
      degree: 'B.S. in Computer Science',
      detail: 'Kalamazoo, MI · GPA 3.71',
      dates: '2018 – 2022',
      honors: ['Diether H. Haenicke Scholar', 'CS Departmental Scholar'],
      coursework: ['Data Structures & Algorithms', 'Reusable Software Architecture', 'Artificial Intelligence', 'Database Management', 'System Programming', 'Web Frameworks', 'Intro to Web Technologies', 'Computer Systems'],
    },
  ],

  // Certifications with verification links
  certProgram: {
    title: 'IBM Cybersecurity Analyst Professional Certificate',
    issuer: 'IBM · Coursera',
    text: 'Cybersecurity tools, network & OS security, incident response, penetration testing, and compliance.',
    courses: [
      { name: 'Introduction to Cybersecurity Tools & Cyberattacks', date: 'Jun 2026', url: 'https://www.coursera.org/account/accomplishments/verify/GSMQPR4BQ45Y' },
      { name: 'Operating Systems: Overview, Administration, and Security', date: 'Jun 2026', url: 'https://www.coursera.org/account/accomplishments/verify/NQBCIL6Y7Y30' },
      { name: 'Cybersecurity Compliance Framework, Standards & Regulations', date: 'Jun 2026', url: 'https://www.coursera.org/account/accomplishments/verify/I37BKTIXGEEZ' },
      { name: 'Computer Networks and Network Security', date: 'Jul 2026', url: 'https://www.coursera.org/account/accomplishments/verify/Q2VSHSZX3YC3' },
      { name: 'Penetration Testing, Threat Hunting, and Cryptography', date: 'Jul 2026', url: 'https://www.coursera.org/account/accomplishments/verify/46HRJ4VFN9UD' },
      { name: 'Incident Response and Digital Forensics', date: 'Jul 2026', url: 'https://www.coursera.org/account/accomplishments/verify/RZTXLWR7LOC2' },
      { name: 'Cybersecurity Case Studies and Capstone Project', date: 'Jul 2026', url: 'https://www.coursera.org/account/accomplishments/verify/MYG2YD0ZFQ75' },
    ],
  },
  certifications: [
    { title: 'CodePath iOS Development — Honors', meta: 'CodePath · Fall 2021', text: 'Certificate of Achievement for outstanding performance in CodePath’s iOS Development course at Western Michigan University.', icon: 'cap', url: 'https://drive.google.com/file/d/199TlmGuXLjhHfLlXlUNu43KTYeQ8SOaN/view', cta: 'View certificate' },
    { title: 'Java (Basic)', meta: 'HackerRank · Verified', text: 'Classes, data structures, inheritance, exception handling, and core Java language skills.', icon: 'code', url: 'https://www.hackerrank.com/certificates/e9bbcfaafb65', cta: 'Verify' },
    { title: 'Lyft Job Simulation', meta: 'Forage · Oct 2023', text: 'Completed Lyft’s virtual job simulation program on Forage.', icon: 'briefcase', url: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Lyft/z5WMH5vehnwDferzi_Lyft_k83QuL6eNYXDZDzGd_1697089328786_completion_certificate.pdf', cta: 'View certificate (PDF)' },
  ],
  achievements: [
    { title: 'MIT Bitcoin Expo 2024', meta: 'Attendee', text: 'Explored how blockchain can drive innovation and transparency across industries.', icon: 'chain' },
    { title: 'Stanford CS193p', meta: 'Developing Apps for iOS (online)', text: 'Completed the course, building SwiftUI apps such as Memorize and Set.', icon: 'cap' },
  ],

  // Contact form (same EmailJS setup as the previous site)
  emailjs: {
    serviceId: 'service_qxr5xm4h',
    templateId: 'template_6dz9xk9f',
    publicKey: 'zVy8w4Oow_OScGxzFo',
  },
};
