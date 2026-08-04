export interface Stat {
  value: string
  label: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Social {
  label: string
  url: string
  icon: 'github' | 'linkedin' | 'leetcode'
}

export interface SkillGroup {
  category: string
  skills: Array<string>
}

export interface ExperienceItem {
  company: string
  url: string
  role: string
  period: string
  highlights: Array<string>
}

export interface Project {
  title: string
  description: string
  tech: Array<string>
  github?: string
  live?: string
}

export interface Achievement {
  title: string
  description: string
}

export interface EducationItem {
  institution: string
  url: string
  degree: string
  period: string
  location: string
}

export interface Resume {
  name: string
  title: string
  subTitle: string
  photoUrl: string
  summary: string
  email: string
  phone: string
  resumeUrl: string
  navLinks: Array<NavLink>
  stats: Array<Stat>
  socials: Array<Social>
  skillGroups: Array<SkillGroup>
  experience: Array<ExperienceItem>
  projects: Array<Project>
  achievements: Array<Achievement>
  education: Array<EducationItem>
}

export const resume: Resume = {
  name: 'Sunil J',
  title: 'Senior Software Engineer',
  subTitle: 'Full-Stack Engineer',
  photoUrl: '/me.jpeg',
  summary:
    'Senior Software Engineer with 4+ years of experience in event-driven systems and cloud-native architectures (AWS/GCP). Built high-throughput pipelines processing 30K+ users/run and reduced CI/CD build times by 50%. Skilled in scaling distributed systems, optimizing cloud costs, and delivering enterprise SaaS features end-to-end.',
  email: 'iam.sunil.code@gmail.com',
  phone: '+91 9025608051',
  resumeUrl: '/resume.pdf',
  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  stats: [
    { value: '4+', label: 'Years of Experience' },
    { value: '30%', label: 'Cloud Cost Savings' },
    { value: '50%', label: 'Faster CI/CD Builds' },
    { value: '1000+', label: 'LeetCode Problems' },
  ],
  socials: [
    { label: 'GitHub', url: 'https://github.com/iamsunildev', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/iamsunildev',
      icon: 'linkedin',
    },
    {
      label: 'LeetCode',
      url: 'https://leetcode.com/iamsunildev',
      icon: 'leetcode',
    },
  ],
  skillGroups: [
    {
      category: 'Languages',
      skills: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      category: 'Frameworks',
      skills: ['React', 'Tanstack Start', 'Angular', 'Express.js', 'NestJS', 'Redux', 'Zustand'],
    },
    {
      category: 'Platforms',
      skills: ['AWS', 'Google Cloud', 'Cloudflare', 'Vercel'],
    },
    {
      category: 'Databases / ORMs',
      skills: [
        'PostgreSQL',
        'MySQL',
        'Redis',
        'Firebase',
        'Elasticsearch',
        'Prisma',
        'Sequelize',
      ],
    },
    {
      category: 'Tools',
      skills: [
        'Docker',
        'Kubernetes',
        'S3',
        'EC2',
        'Lambda',
        'SQS',
        'ECS',
        'Cloud Run',
        'Cloud Functions',
        'Pub/Sub',
        'Sentry',
        'CloudWatch',
        'GitHub Actions',
        'Cloud Build',
        'pnpm'
      ],
    },
    {
      category: 'CS Fundamentals',
      skills: ['Linux', 'Data Structures', 'Algorithms', '1000+ LeetCode Problems'],
    },
  ],
  experience: [
    {
      company: 'Whizlabs',
      url: 'https://www.whizlabs.com',
      role: 'Senior Software Engineer',
      period: 'Mar 2025 – Present',
      highlights: [
        'Led frontend modernization of a production React/TypeScript monolith — migrated from CRA to Vite and integrated React Compiler, improving build times, page load, and long-term maintainability.',
        'Implemented LTI 1.3 integrations to onboard 5+ enterprise LMS partners, reducing per-client integration time from days to minutes and unblocking a key revenue channel.',
        'Designed a bulk user onboarding pipeline using AWS SQS, S3 event notifications, and Lambda with chunked processing and retries — replacing a synchronous flow that timed out beyond a few hundred users; now reliably handles 30K+ users in a single run.',
        'Architected a License Management System replacing legacy direct course enrollment with a license-seat model supporting rotation, lifecycle states, and grace periods, giving enterprise clients real-time visibility into purchased vs used capacity.',
        'Mentored 2 interns on codebase architecture, code review practices, and production workflows; both converted to full-time engineers based on delivery and performance.',
        'Optimized CI/CD pipelines by migrating from npm to pnpm, restructuring Dockerfiles for better layer caching, and parallelizing build steps — cutting build times by ~50% and pipeline cost by ~30%.',
      ],
    },
    {
      company: 'Iamneo.ai',
      url: 'https://iamneo.ai',
      role: 'Software Engineer',
      period: 'Jun 2022 – Mar 2025',
      highlights: [
        'Led the end-to-end development of the PAT Workflow application from initial scoping through production rollout, owning architecture, API design, and frontend delivery.',
        'Migrated workloads from VM instance groups to Kubernetes (GKE), introducing horizontal pod autoscaling and resource limits that reduced infrastructure spend by ~30% while improving traffic-spike resilience.',
        'Built a CI/CD pipeline on Google Cloud Build and GitHub Actions with automated tests, image builds, and staged deploys — taking deployments from a manual multi-step process to a single merge-to-deploy flow.',
        'Upgraded Node.js and packages, migrated codebase to TypeScript, and introduced comprehensive unit tests, achieving 99% endpoint reliability and reduced technical debt.',
        'Led a project to optimize unused AWS resources by categorizing each based on purpose and implementing S3 bucket expiration policies, resulting in substantial annual cost reductions.',
        'Optimized SQL queries, reducing execution time by over ~80%, significantly improving database performance and overall system efficiency.',
        'Owned frontend feature delivery for the platform, improving responsiveness across devices and shipping UX changes that improved page load and user engagement.',
      ],
    },
  ],
  projects: [
    {
      title: 'Cloud Transcoder',
      description:
        'A cloud-native transcoder built with AWS Lambda and S3 to convert videos to different formats and resolutions.',
      tech: ['Python', 'Docker', 'S3', 'EC2', 'CloudWatch', 'CloudFront'],
      github: 'https://github.com/iamsunildev/cloud-transcoder'
    },
    {
      title: "Audio House",
      description:
        'A audio chat application made with React, Typescript, Stream.io',
      tech: ['React', 'TypeScript', 'Stream.io', 'Node.js', 'Express.js'],
      github: 'https://github.com/iamsunildev/audio-house',
    },
    {
      title: 'Ping Point',
      description:
        'A real time chat application, with individual/group chats, profiles, sharing media files and more.',
      tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Socket.io'],
      github: 'https://github.com/iamsunildev/ping-point',
    },
  ],
  achievements: [
    {
      title: 'Algorithmic Depth',
      description:
        'Solved 1,000+ LeetCode problems and earned 25+ badges across DSA topics including DP and Graphs.',
    },
    {
      title: 'Ranked 1st in UG',
      description:
        'Graduated with distinction — ranked 1st in BSc Computer Technology (2022).',
    },
    {
      title: 'Whizlabs Recognition',
      description:
        'Recognized twice for delivering the LTI 1.3 enterprise integration and resolving high-priority production issues under tight deadlines.',
    },
    {
      title: 'Iamneo Awards',
      description:
        'Awarded Neo Champion, Shining Star, and Rookie Neo for overall performance, team contribution, and rapid early-career growth.',
    },
  ],
  education: [
    {
      institution: 'SRM University',
      url: 'https://www.srmist.edu.in',
      degree: 'MCA (Computer Application)',
      period: 'Jun 2023 – May 2025',
      location: 'Tamil Nadu, India',
    },
    {
      institution: 'VLB College of Arts and Science',
      url: 'https://www.vlbjcas.ac.in',
      degree: 'BSc (Computer Technology)',
      period: 'Jul 2019 – May 2022',
      location: 'Tamil Nadu, India',
    },
  ],
}
