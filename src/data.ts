export const profile = {
  name: 'Giorgi Tsertsvadze',
  nickname: 'George',
  role: 'Data & database engineering',
  location: 'Šiauliai, Lithuania',
  email: 'tsertsvadzegio56@gmail.com',
  github: 'https://github.com/Cercva1',
  linkedin: 'https://www.linkedin.com/in/george-tsertsvadze-9334b8350/',
  photo: '/george.webp',
}

export const stats = [
  { value: '10+', label: 'websites shipped for real clients' },
  { value: '8.80', label: 'grade average at Vilnius University' },
  { value: '6', label: 'certificates in data, databases and IT' },
  { value: '2028', label: 'BSc Software Engineering, expected' },
]

export type Job = {
  role: string
  company: string
  place: string
  start: string
  end: string
  current: boolean
  points: string[]
  tags: string[]
}

export const experience: Job[] = [
  {
    role: 'AI Training Contractor',
    company: 'Alignerr (Labelbox)',
    place: 'Remote',
    start: 'Nov 2026',
    end: 'Present',
    current: true,
    points: [
      'Review the output of AI coding agents on real software engineering tasks.',
      'Passed the Agentic Coding Evaluation to join the project.',
    ],
    tags: ['Code review', 'AI evaluation'],
  },
  {
    role: 'Co-Founder',
    company: 'ShromAI',
    place: 'Vilnius',
    start: 'Sep 2026',
    end: 'Present',
    current: true,
    points: ['Building an AI startup for the Georgian market with a small founding team.'],
    tags: ['Startup', 'PostgreSQL', 'Next.js'],
  },
  {
    role: 'Freelance Web Developer & Client Support',
    company: 'Self-employed',
    place: 'Tbilisi, remote',
    start: 'Nov 2024',
    end: 'Present',
    current: true,
    points: [
      'Built and run sites for 10+ cafés, restaurants and local businesses in Tbilisi.',
      'Only point of contact for client problems: outages, broken forms, DNS, hosting and failed deploys. I find the real cause, fix it and explain it in plain words.',
      'Shipped a bilingual site with a Supabase (Postgres) news system for Georgian Railway Telecom.',
      'Run a club website on a VPS I manage myself, including PHP forms and self-hosted mail.',
    ],
    tags: ['JavaScript', 'React', 'PHP', 'Supabase', 'Linux VPS', 'Vercel'],
  },
  {
    role: 'AI Trainer',
    company: 'micro1',
    place: 'Remote',
    start: 'Sep 2026',
    end: 'Oct 2026',
    current: false,
    points: ['Evaluated and helped train AI models against strict quality guidelines and deadlines.'],
    tags: ['AI evaluation'],
  },
  {
    role: 'Junior Database Engineer (part-time)',
    company: 'Skytel, internet & TV provider',
    place: 'Georgia',
    start: 'Sep 2023',
    end: 'Jan 2024',
    current: false,
    points: [
      'Designed, organized and maintained SQL databases for customer and service data.',
      'Wrote SQL queries to help the team look into service issues.',
    ],
    tags: ['SQL', 'Database design'],
  },
]

export type Category = 'data' | 'client' | 'software'

export type Project = {
  name: string
  category: Category
  year: string
  blurb: string
  stack: string[]
  repo?: string
  live?: string
  highlight?: boolean
}

const gh = (r: string) => `https://github.com/Cercva1/${r}`

export const projects: Project[] = [
  {
    name: 'SQL Data Engineering Projects',
    category: 'data',
    year: '2026',
    blurb:
      'Job market analysis on a star-schema warehouse (fact, dimension and bridge tables) with DuckDB. Answers which data engineering skills are most in demand, best paid, and the best trade-off between the two.',
    stack: ['SQL', 'DuckDB', 'Star schema', 'Data modeling'],
    repo: gh('SQL_Data_Engineering_Projects'),
    highlight: true,
  },
  {
    name: 'Relational Database Projects',
    category: 'data',
    year: '2026',
    blurb:
      'The five freeCodeCamp certification projects: a celestial bodies database, a World Cup CSV loader, a salon booking CLI, a periodic table fixer and a number guessing game, all PostgreSQL plus Bash.',
    stack: ['PostgreSQL', 'Bash', 'psql', 'CSV ETL'],
    repo: gh('worldcup'),
  },
  {
    name: 'Rust SQL Parser',
    category: 'data',
    year: '2025',
    blurb:
      'A tokenizer and Pratt expression parser written in Rust that turns SELECT and CREATE TABLE statements into a typed syntax tree, with WHERE, ORDER BY, operators and column constraints.',
    stack: ['Rust', 'Parsing', 'SQL'],
    repo: gh('Rust-SQL-Parser'),
  },
  {
    name: 'Distributed Word Indexer',
    category: 'software',
    year: '2025',
    blurb:
      'Scanner agents index the words in text files and send the counts as JSON over TCP to a master server that collects the results. Built in C# for a networking course.',
    stack: ['C#', '.NET', 'TCP sockets', 'JSON'],
    repo: gh('C-Final-Task'),
  },
  {
    name: 'IBERIA Hunters’ Club',
    category: 'client',
    year: '2026',
    blurb:
      'Bilingual Georgian/English site for a hunting club. PHP registration and contact forms, self-hosted mail with SPF, DKIM and DMARC, deployed and managed on a VPS through HestiaCP.',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Linux VPS'],
    repo: gh('IBERIA'),
    live: 'https://iberia.org.ge',
    highlight: true,
  },
  {
    name: 'GRT · Railway Telecom',
    category: 'client',
    year: '2026',
    blurb:
      'Corporate site for a Georgian backbone network operator, with an interactive fiber route map and a news system on Supabase (Postgres, Auth, Storage) so staff can publish without a redeploy.',
    stack: ['JavaScript', 'Supabase', 'PostgreSQL', 'SVG'],
    repo: gh('GRT'),
    live: 'https://gtr-silk.vercel.app',
    highlight: true,
  },
  {
    name: 'Chateau Vartsikhe',
    category: 'client',
    year: '2026',
    blurb:
      'Bilingual booking site for a 5-star resort, built with React and Vite. Twelve room types, a filterable gallery and OtelMS booking integration.',
    stack: ['React', 'Vite', 'OtelMS'],
    repo: gh('Chateau-Vartsikhe-demo-'),
    live: 'https://chateau-vartsikhe-demo.vercel.app',
  },
  {
    name: 'Tbilisi restaurant sites',
    category: 'client',
    year: '2026',
    blurb:
      'Fast, mobile-first landing pages for Los Amigos, MAIZEN Matcha Bar, Zodiaqo, Lulu, Chicos, René and Cafe Turtle Lake, each with its own brand, menu and reservation flow.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    repo: gh('Los-Amigos'),
  },
  {
    name: 'E-Parking Lithuania',
    category: 'software',
    year: '2026',
    blurb:
      'Parking reservation app with sign-in, a full booking lifecycle, simulated payment and cancellation rules, written in plain JavaScript.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    repo: gh('--E-Parking-Lithuania--'),
  },
  {
    name: 'PHP Password Manager',
    category: 'software',
    year: '2025',
    blurb:
      'Generates strong passwords and stores them per user, encrypted with AES, in MySQL through PDO. Object-oriented PHP with hashed logins.',
    stack: ['PHP', 'MySQL', 'PDO', 'AES'],
    repo: gh('PHP-Final-Task'),
  },
]

export type Skill = { name: string; group: string; status: 'using' | 'learning' }

export const skills: Skill[] = [
  { name: 'SQL', group: 'Data', status: 'using' },
  { name: 'PostgreSQL', group: 'Data', status: 'using' },
  { name: 'MySQL', group: 'Data', status: 'using' },
  { name: 'DuckDB', group: 'Data', status: 'using' },
  { name: 'Data modeling', group: 'Data', status: 'using' },
  { name: 'Python', group: 'Languages', status: 'using' },
  { name: 'JavaScript', group: 'Languages', status: 'using' },
  { name: 'Bash', group: 'Languages', status: 'using' },
  { name: 'PHP', group: 'Languages', status: 'using' },
  { name: 'Linux', group: 'Systems', status: 'using' },
  { name: 'Git & GitHub', group: 'Systems', status: 'using' },
  { name: 'CI/CD', group: 'Systems', status: 'using' },
  { name: 'REST APIs', group: 'Web', status: 'using' },
  { name: 'React', group: 'Web', status: 'using' },
  { name: 'Supabase', group: 'Web', status: 'using' },
  { name: 'Airflow', group: 'Data', status: 'learning' },
  { name: 'dbt', group: 'Data', status: 'learning' },
  { name: 'Spark', group: 'Data', status: 'learning' },
  { name: 'BigQuery', group: 'Data', status: 'learning' },
  { name: 'Docker', group: 'Systems', status: 'learning' },
  { name: 'Playwright', group: 'Systems', status: 'learning' },
]

export const education = {
  degree: 'BSc Software Engineering (E-Service Systems)',
  school: 'Vilnius University',
  place: 'Lithuania · online',
  period: 'Sep 2024 – Jan 2028',
  grade: '8.80 / 10',
}

export const certificates = [
  { name: 'Introduction to Data Engineering', issuer: 'DeepLearning.AI & AWS · Coursera', date: 'Nov 2026' },
  { name: 'Data Engineering Crash Course', issuer: 'Luke Barousse', date: 'Oct 2026' },
  { name: 'Relational Database (PostgreSQL & Bash)', issuer: 'freeCodeCamp', date: 'Jun 2026' },
  { name: 'Database Engineer', issuer: 'micro1', date: 'May 2026' },
  { name: 'Java', issuer: 'Udemy', date: 'Sep 2025' },
  { name: 'IT Essentials', issuer: 'Cisco Networking Academy', date: 'Jun 2024' },
]

export const languages = [
  { name: 'Georgian', level: 'native' },
  { name: 'English', level: 'fluent' },
  { name: 'Russian', level: 'intermediate' },
]
