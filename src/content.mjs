// All CV content. Edit here, then run `node build.mjs`.
export const DESC =
  'Zvonimir Planinić, full-stack engineer with a back-end focus: TypeScript, Node.js, PostgreSQL, Rust, Angular and React. Zagreb, Croatia.';

export const HEADLINE = 'Full-Stack Engineer, back-end focus';
// Short version for the site header. The PDF summary is longer: see CV below.
export const PITCH =
  'Full-stack engineer with 8 years of experience. Four years on enterprise SaaS (Angular, Node.js, PostgreSQL), two on DeFi services on Sui (TypeScript, Rust).';
export const LINKS = {
  location: 'Zagreb, Croatia',
  workPermit: 'EU citizen',
  email: 'zvon.plan.hr@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zvonimirplaninic/',
  github: 'https://github.com/Zplaninic/',
  site: 'https://zplaninic.github.io/',
  // Set to false while the site is offline: the PDF CV then leaves the site link out.
  siteLive: true,
};

export const PROJECTS = [
  {
    id: 'liquidations',
    title: 'Liquidation monitor',
    org: 'Kai Finance',
    years: '2024–2026',
    role: 'Designed and built from scratch',
    lead: 'On-chain monitoring service that watches leveraged concentrated-liquidity positions.',
    steps: [
      'Poll positions and prices from Sui.',
      'Compute each position’s health.',
      'Submit a liquidation transaction when a position falls below the limit.',
      'Warn the owner through Telegram when a position gets close to the limit.',
      'Operate vaults and positions from the internal admin interface.',
    ],
    stack: 'TypeScript, Node.js, Fastify, PostgreSQL, Sui, AWS, Terraform, Ansible',
    repo: 'https://github.com/kunalabs-io/kai-liquidation-bot-example',
    repoLabel: 'Public example of the bot',
  },
  {
    id: 'minotaur',
    title: 'Climbing club app',
    org: 'Personal project',
    orgLabel: 'Type',
    years: '2026',
    role: 'Sole developer',
    lead: 'Open-source app a climbing club uses to manage members, training groups, attendance and enrollment requests.',
    steps: [
      'Trainers and admins log in to the React web app or the Expo mobile app.',
      'Both apps call one Fastify REST API; request and response shapes are shared as Zod schemas.',
      'The API reads and writes PostgreSQL through Prisma. Each club is its own organization and never sees another club’s data.',
      'Enrollment form emails are parsed into requests, and each child gets a recommended training group by age and free places.',
      'Vitest runs the back-end tests against a separate database, in GitHub Actions on every pull request.',
    ],
    stack:
      'TypeScript, Node.js, Fastify, Prisma, PostgreSQL, React, Vite, Expo (React Native), Zod, Vitest, GitHub Actions, Docker',
    repo: 'https://github.com/Zplaninic/minotaur-app',
    repoLabel: 'Source on GitHub',
  },
  {
    id: 'nailted',
    title: 'Performance management modules',
    org: 'Nailted',
    years: '2020–2024',
    role: 'Designed, built and owned',
    lead: 'Core modules of an enterprise B2B platform for performance management and employee engagement: 360° reviews, 1:1 agendas and pulse surveys.',
    steps: [
      'The Angular app calls a FeathersJS service to create a review, a 1:1 agenda or a pulse survey.',
      'The service stores it in PostgreSQL and publishes a job to RabbitMQ.',
      'A worker consumes the job and sends the survey, notification or digest emails.',
      'Answers come back through the API and feed the real-time eNPS dashboards.',
      'An LLM summarizes the open-ended answers for the customer. That feature was built with others; my part was the prompts and the context.',
    ],
    stack: 'TypeScript, Node.js, Angular, FeathersJS, PostgreSQL, RabbitMQ, Docker, Heroku, Mustache',
  },
  {
    id: 'queries',
    title: 'Positions query, 8 s to 50 ms',
    org: 'Kai Finance',
    years: '2024–2026',
    role: 'Diagnosed and fixed',
    lead: 'The PostgreSQL query behind a user’s positions in the Kai Finance web app went from about 8 seconds to about 50 milliseconds.',
    steps: [
      'The web app asks the API for one wallet’s positions, with their history and metrics.',
      'The original query took about 8 seconds.',
      'I added indexes for the lookup, rewrote the query and changed the schema it reads from.',
      'The same request now takes about 50 milliseconds, 160 times faster.',
    ],
    stack: 'PostgreSQL, SQL, TypeScript, Node.js',
  },
  {
    id: 'telegram',
    title: 'Telegram risk alerts',
    org: 'Kai Finance',
    years: '2024–2026',
    role: 'Built end to end',
    lead: 'Telegram bot that warns users when their leveraged positions get close to the liquidation limit.',
    steps: [
      'The user starts the bot; Telegram calls the back-end webhook.',
      'The back-end issues a one-time nonce.',
      'The user signs the nonce with their wallet.',
      'The back-end verifies the signature and links the chat to the address.',
      'The notifier sends risk alerts for that address’s positions.',
    ],
    stack: 'TypeScript, Node.js, PostgreSQL',
  },
  {
    id: 'simulator',
    title: 'Checkpoint simulator and backfill CLI',
    org: 'Kai Finance',
    years: '2024–2026',
    role: 'Extended the simulator, built the CLI',
    lead: 'Replays on-chain transactions against historical Sui checkpoint state to recover metrics the chain never stored.',
    mine: 'In the simulator I added the loading of historical state, the reward calculations and the interface the CLI calls.',
    steps: [
      'Pick a checkpoint range in the TypeScript CLI.',
      'For each checkpoint, ask the Rust simulator to replay the relevant transaction.',
      'The simulator loads object state as it was at that checkpoint.',
      'Store pending and pool rewards in PostgreSQL.',
    ],
    stack: 'Rust, TypeScript, Node.js, PostgreSQL',
  },
  {
    id: 'indexer',
    title: 'Sui event indexer',
    org: 'Kai Finance',
    years: '2024–2026',
    role: 'Extended an existing indexer',
    lead: 'Rust indexer that follows Sui checkpoints and stores protocol events in PostgreSQL.',
    mine: 'I added the reconstruction of past object state through GraphQL, plus fixes and performance work.',
    steps: [
      'Stream checkpoints from a Sui full node.',
      'Decode protocol events and write them to PostgreSQL.',
      'Reconstruct past object state through GraphQL where events alone are not enough.',
      'Save the checkpoint cursor so restarts resume in place.',
    ],
    stack: 'Rust, GraphQL, PostgreSQL, Docker',
  },
];
// Projects section of the PDF CV.
export const CV_PROJECTS = [
  {
    title: 'Minotaur, climbing club management app',
    when: '2026',
    url: 'https://github.com/Zplaninic/minotaur-app',
    desc: 'Open-source app used by a climbing club to manage members, training groups, attendance and enrollment requests. Sole developer.',
    bullets: [
      'Built a TypeScript monorepo: a REST API on Fastify, Prisma and PostgreSQL, a React web frontend, an Expo (React Native) mobile app and shared Zod schemas.',
      'Wrote an enrollment module that parses incoming form emails and recommends a training group for each child by age and free places.',
      'Tested the back-end with Vitest against a separate PostgreSQL database, run by GitHub Actions on every pull request.',
    ],
    stack:
      'TypeScript, Node.js, Fastify, Prisma, PostgreSQL, React, Vite, Expo (React Native), Zod, Vitest, GitHub Actions, Docker',
  },
];

export const JOBS = [
  {
    title: 'Full-Stack Developer',
    org: '<a href="https://kunalabs.io/">Kuna Labs</a> · <a href="https://kai.finance/">Kai Finance</a>',
    orgPlain: 'Kuna Labs (Kai Finance)',
    // Bullets shown on the site; the PDF lists all of them
    siteBullets: ['Ownership', 'Liquidations', 'Performance', 'Infrastructure'],
    links: [['Liquidation bot example', 'https://github.com/kunalabs-io/kai-liquidation-bot-example']],
    when: '2024–2026',
    where: 'Remote',
    latest: true,
    desc: 'DeFi protocol on the Sui blockchain combining yield vaults (SAVs) and leveraged concentrated-liquidity positions, with about $30M in total value locked on average in 2025. Team of 3 engineers.',
    bullets: [
      [
        'Liquidations',
        'designed and built the on-chain liquidation monitoring service from scratch: it polls leveraged positions and prices on Sui, computes position health and submits liquidation transactions to the protocol’s Move smart contracts.',
      ],
      [
        'Performance',
        'cut the Postgres query behind a user’s positions in the web app from about 8 s to 50 ms (160x) with new indexes, a query rewrite and schema changes.',
      ],
      [
        'Ownership',
        'owned back-end architecture decisions, working directly with the founders, and was on call for the production services four days a week.',
      ],
      [
        'Alerts',
        'built a Telegram bot end to end, with wallet-signature account linking, webhook handling and automated risk alerts for position owners.',
      ],
      [
        'Indexing',
        'extended the Rust event indexer that follows Sui checkpoints and writes protocol events to PostgreSQL, adding reconstruction of historical object state through GraphQL along with fixes and performance improvements.',
      ],
      [
        'Simulation',
        'extended a Rust simulator that replays transactions against historical Sui checkpoint state, adding historical state loading, reward calculations and the interface for the CLI, and built the TypeScript CLI that uses it to backfill position metrics the chain never stored.',
      ],
      ['Tooling', 'built the internal admin interface for operating positions, vaults and liquidations.'],
      [
        'Infrastructure',
        'deployed and ran the back-end services on Terraform-managed AWS (EC2, RDS, CloudWatch), set up observability with Grafana dashboards and alerts, configured Sui full nodes with Ansible and supported validator operations.',
      ],
    ],
    stack:
      'TypeScript, Node.js, Fastify, REST APIs, PostgreSQL, GraphQL, Rust, Sui, Docker, AWS (EC2, RDS, CloudWatch), Terraform, Ansible, Grafana, automated testing',
    projects: ['liquidations', 'queries', 'telegram', 'simulator', 'indexer'],
  },
  {
    title: 'Full-Stack Developer',
    org: '<a href="https://nailted.com/">Nailted</a>',
    when: '2020–2024',
    where: 'Remote',
    desc: 'Enterprise B2B platform for performance management and employee engagement, with 20,000 users. Team of 2–4 engineers.',
    bullets: [
      [
        'Product modules',
        'designed, built and owned the core performance modules (360° reviews, 1:1 agendas, pulse surveys) through both layers: Angular front-end and FeathersJS microservices.',
      ],
      ['Queueing', 'built the RabbitMQ pipelines for survey distribution, notifications and digest emails.'],
      ['Data', 'designed the PostgreSQL schemas and queries behind real-time eNPS dashboards.'],
      [
        'LLM analysis',
        'designed the prompts and context for an AI feature that uses an LLM to summarize open-ended review and survey feedback for customers, covering sentiment trends and turnover risk.',
      ],
      ['Team', 'handled onboarding and mentoring of new team members, and worked directly with the founders.'],
    ],
    stack:
      'TypeScript, Node.js, Angular, FeathersJS, REST APIs, WebSockets, PostgreSQL, RabbitMQ, Docker, Heroku, automated testing (Jest)',
    projects: ['nailted'],
  },
  {
    title: 'Front-End Developer',
    org: '<a href="https://www.marfeel.com/">Marfeel</a>',
    when: '2018–2020',
    where: 'Barcelona',
    desc: 'Ad-tech platform powering client-side ad server, iframe and widget integrations.',
    bullets: [
      ['Front-end', 'built ad server, iframe and widget integrations in JavaScript, HTML5 and CSS.'],
      ['Clients', 'delivered custom implementations for clients, with direct troubleshooting and feedback cycles.'],
    ],
    stack: 'JavaScript, Node.js, React, MongoDB',
    projects: [],
  },
  {
    title: 'Traffic Engineer',
    org: '<a href="https://es.linkedin.com/company/sensefields">Sensefields</a>',
    when: '2016–2017',
    where: 'Barcelona',
    desc: 'Smart mobility company building wireless magnetic sensors and IoT for traffic monitoring.',
    bullets: [
      ['Analytics', 'monitored and analyzed traffic data from magnetic sensors.'],
      ['Simulation', 'modeled real and predicted traffic states for urban areas.'],
    ],
    stack: 'Python, PTV Vissim, SUMO',
    projects: [],
  },
];

export const MOVE = 'Move smart contracts (integration)';
export const TESTING = 'Automated testing (Jest, Vitest)';
export const INFRA = {
  group: 'Infrastructure',
  items: [
    'Docker',
    'AWS (EC2, RDS, CloudWatch)',
    'Terraform',
    'Ansible',
    'Linux',
    'RabbitMQ',
    'Grafana',
    'CI/CD (GitHub Actions, GitLab CI)',
    'Git',
  ],
};
export const EDUCATION = [
  ['2011–2013', 'M.Sc. Intelligent Transportation Systems', 'University of Zagreb'],
  ['2008–2011', 'B.Sc. Traffic Sciences', 'University of Zagreb'],
  ['2017–2018', 'Full-Stack Web Development Bootcamp', 'Ubiqum Code Academy, Barcelona'],
];

export const LANGUAGES = [
  ['Croatian', 'Native'],
  ['English', 'C1'],
  ['Spanish', 'B2'],
];

// About page. Paragraphs and area texts are HTML: they may hold links and entities.
export const ABOUT = {
  lead: 'M.Sc. in intelligent transportation systems and two years as a traffic engineer. In software since 2018: front-end first, then full-stack.',
  background: [
    "I studied traffic sciences at the University of Zagreb and finished a master's in intelligent transportation systems in 2013. My first engineering job was at Sensefields in Barcelona, analyzing data from wireless magnetic sensors and simulating real and predicted traffic in Python, Vissim and SUMO.",
    'In 2017 I joined the full-stack bootcamp at Ubiqum Code Academy, then spent two years on front-end integrations at Marfeel, also in Barcelona.',
    'Since 2020 I have worked remotely as a full-stack developer: four years at Nailted on performance-management modules, RabbitMQ pipelines and eNPS dashboards, then two years at Kuna Labs on Kai Finance, a DeFi protocol on Sui, on the liquidation service, the event indexer and the transaction simulator in TypeScript and Rust.',
    'In 2026 I built the app my climbing club uses for members, training groups and enrollment. It is <a href="projects/minotaur.html">described here</a>.',
  ],
  areas: [
    ['Full-stack delivery', 'Features built end to end: Angular and React front-ends, Node.js APIs, PostgreSQL.'],
    ['Data pipelines', 'Event indexing, RabbitMQ queues and historical backfills.'],
    ['Databases', 'PostgreSQL schema design and query optimization: one query went from 8&nbsp;s to 50&nbsp;ms.'],
    ['Reliability', 'On-call, monitoring and alerting for services that handle real funds.'],
    ['AI features', 'Prompt and context design for LLM analysis of employee feedback.'],
    ['Blockchain', 'DeFi on Sui: liquidation service, Rust event indexer, transaction simulation.'],
  ],
  outside: [
    ['Rock climbing', 'Indoor and outdoor.'],
    ['Hiking', 'In the mountains.'],
  ],
};
export const PROJECTS_LEAD =
  'Systems I built or extended, at work and on my own, each with a diagram of how the pieces fit together.';

// Grouping used by the site and by the PDF.
export const SKILLS = [
  {
    group: 'Back-end',
    strong: true,
    items: [
      'TypeScript',
      'Node.js',
      'Rust',
      'Fastify',
      'Express',
      'FeathersJS',
      'PostgreSQL',
      'SQL',
      'Prisma',
      'REST APIs',
      'GraphQL',
      'WebSockets',
      'MongoDB',
      TESTING,
    ],
  },
  { group: 'Front-end', items: ['Angular', 'React', 'JavaScript', 'HTML5', 'CSS', 'React Native (Expo)'] },
  INFRA,
  { group: 'Also used', items: ['Sui', MOVE, 'LLM APIs', 'Python'] },
];

// What the PDF CV adds to the shared content: its headline, a longer summary and the skill grouping.
export const CV = {
  headline: HEADLINE,
  pitch:
    'Full-stack engineer with 8 years of experience. Four years building an enterprise SaaS product through both layers (Angular, Node.js, PostgreSQL), then two years building the services behind a DeFi protocol on Sui in TypeScript and Rust. Worked in startup teams of 2 to 4 engineers, directly with the founders, with ownership of back-end architecture decisions and on-call.',
  skills: SKILLS,
};
