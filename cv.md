# Zvonimir Planinić

**Full-Stack Engineer, back-end focus**

- Location: Zagreb, Croatia (EU citizen)
- Email: zvon.plan.hr@gmail.com
- LinkedIn: https://www.linkedin.com/in/zvonimirplaninic/
- GitHub: https://github.com/Zplaninic/
- Website: https://zplaninic.github.io/
- CV as PDF: https://zplaninic.github.io/Zvonimir_Planinic_CV.pdf

## Summary

Full-stack engineer with 8 years of experience. Four years building an enterprise SaaS product through both layers (Angular, Node.js, PostgreSQL), then two years building the services behind a DeFi protocol on Sui in TypeScript and Rust. Worked in startup teams of 2 to 4 engineers, directly with the founders, with ownership of back-end architecture decisions and on-call.

## Skills

- **Back-end:** TypeScript, Node.js, Rust, Fastify, Express, FeathersJS, PostgreSQL, SQL, Prisma, REST APIs, GraphQL, WebSockets, MongoDB, Automated testing (Jest, Vitest)
- **Front-end:** Angular, React, JavaScript, HTML5, CSS, React Native (Expo)
- **Infrastructure:** Docker, AWS (EC2, RDS, CloudWatch), Terraform, Ansible, Linux, RabbitMQ, Grafana, CI/CD (GitHub Actions, GitLab CI), Git
- **Also used:** Sui, Move smart contracts (integration), LLM APIs, Python

## Experience

### Full-Stack Developer, [Kuna Labs](https://kunalabs.io/) · [Kai Finance](https://kai.finance/)

2024–2026 · Remote

DeFi protocol on the Sui blockchain combining yield vaults (SAVs) and leveraged concentrated-liquidity positions, with about $30M in total value locked on average in 2025. Team of 3 engineers.

- **Liquidations:** Designed and built the on-chain liquidation monitoring service from scratch: it polls leveraged positions and prices on Sui, computes position health and submits liquidation transactions to the protocol’s Move smart contracts.
- **Performance:** Cut the Postgres query behind a user’s positions in the web app from about 8 s to 50 ms (160x) with new indexes, a query rewrite and schema changes.
- **Ownership:** Owned back-end architecture decisions, working directly with the founders, and was on call for the production services four days a week.
- **Alerts:** Built a Telegram bot end to end, with wallet-signature account linking, webhook handling and automated risk alerts for position owners.
- **Indexing:** Extended the Rust event indexer that follows Sui checkpoints and writes protocol events to PostgreSQL, adding reconstruction of historical object state through GraphQL along with fixes and performance improvements.
- **Simulation:** Extended a Rust simulator that replays transactions against historical Sui checkpoint state, adding historical state loading, reward calculations and the interface for the CLI, and built the TypeScript CLI that uses it to backfill position metrics the chain never stored.
- **Tooling:** Built the internal admin interface for operating positions, vaults and liquidations.
- **Infrastructure:** Deployed and ran the back-end services on Terraform-managed AWS (EC2, RDS, CloudWatch), set up observability with Grafana dashboards and alerts, configured Sui full nodes with Ansible and supported validator operations.

Technologies: TypeScript, Node.js, Fastify, REST APIs, PostgreSQL, GraphQL, Rust, Sui, Docker, AWS (EC2, RDS, CloudWatch), Terraform, Ansible, Grafana, automated testing

Project pages: [Liquidation monitor](https://zplaninic.github.io/projects/liquidations.html), [Positions query, 8 s to 50 ms](https://zplaninic.github.io/projects/queries.html), [Telegram risk alerts](https://zplaninic.github.io/projects/telegram.html), [Checkpoint simulator and backfill CLI](https://zplaninic.github.io/projects/simulator.html), [Sui event indexer](https://zplaninic.github.io/projects/indexer.html)

Public code: [Liquidation bot example](https://github.com/kunalabs-io/kai-liquidation-bot-example)

### Full-Stack Developer, [Nailted](https://nailted.com/)

2020–2024 · Remote

Enterprise B2B platform for performance management and employee engagement, with 20,000 users. Team of 2–4 engineers.

- **Product modules:** Designed, built and owned the core performance modules (360° reviews, 1:1 agendas, pulse surveys) through both layers: Angular front-end and FeathersJS microservices.
- **Queueing:** Built the RabbitMQ pipelines for survey distribution, notifications and digest emails.
- **Data:** Designed the PostgreSQL schemas and queries behind real-time eNPS dashboards.
- **LLM analysis:** Designed the prompts and context for an AI feature that uses an LLM to summarize open-ended review and survey feedback for customers, covering sentiment trends and turnover risk.
- **Team:** Handled onboarding and mentoring of new team members, and worked directly with the founders.

Technologies: TypeScript, Node.js, Angular, FeathersJS, REST APIs, WebSockets, PostgreSQL, RabbitMQ, Docker, Heroku, automated testing (Jest)

Project pages: [Performance management modules](https://zplaninic.github.io/projects/nailted.html)

### Front-End Developer, [Marfeel](https://www.marfeel.com/)

2018–2020 · Barcelona

Ad-tech platform powering client-side ad server, iframe and widget integrations.

- **Front-end:** Built ad server, iframe and widget integrations in JavaScript, HTML5 and CSS.
- **Clients:** Delivered custom implementations for clients, with direct troubleshooting and feedback cycles.

Technologies: JavaScript, Node.js, React, MongoDB

### Traffic Engineer, [Sensefields](https://es.linkedin.com/company/sensefields)

2016–2017 · Barcelona

Smart mobility company building wireless magnetic sensors and IoT for traffic monitoring.

- **Analytics:** Monitored and analyzed traffic data from magnetic sensors.
- **Simulation:** Modeled real and predicted traffic states for urban areas.

Technologies: Python, PTV Vissim, SUMO

## Projects

### Minotaur, climbing club management app

2026 · https://github.com/Zplaninic/minotaur-app

Open-source app used by a climbing club to manage members, training groups, attendance and enrollment requests. Sole developer.

- Built a TypeScript monorepo: a REST API on Fastify, Prisma and PostgreSQL, a React web frontend, an Expo (React Native) mobile app and shared Zod schemas.
- Wrote an enrollment module that parses incoming form emails and recommends a training group for each child by age and free places.
- Tested the back-end with Vitest against a separate PostgreSQL database, run by GitHub Actions on every pull request.

Technologies: TypeScript, Node.js, Fastify, Prisma, PostgreSQL, React, Vite, Expo (React Native), Zod, Vitest, GitHub Actions, Docker

## Education

- M.Sc. Intelligent Transportation Systems, University of Zagreb (2011–2013)
- B.Sc. Traffic Sciences, University of Zagreb (2008–2011)
- Full-Stack Web Development Bootcamp, Ubiqum Code Academy, Barcelona (2017–2018)

## Languages

- Croatian (Native)
- English (C1)
- Spanish (B2)
