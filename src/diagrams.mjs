// Diagrams drawn with the helpers in svg.mjs. DIAGRAMS keys match PROJECTS ids.
import { box, edge, svg, figure } from './svg.mjs';

export function timeline() {
  const x = (y) => 110 + (y - 2008) * (630 / 18);
  const rows = [
    ['Education', 34],
    ['Traffic', 78],
    ['Software', 122],
  ];
  const bars = [
    [0, 2008, 2011, 'B.Sc.', 'bar-edu'],
    [0, 2011, 2013, 'M.Sc.', 'bar-edu'],
    [0, 2017, 2018, 'Bootcamp', 'bar-edu', 'before'],
    // Courses taken now and then beside the jobs: hatched, so the bar does not read as full-time study.
    [0, 2018, 2026, 'Courses: Codely, Master.dev', 'bar-edu occasional'],
    [1, 2016, 2018, 'Sensefields', 'bar-traffic'],
    [2, 2018, 2020, 'Marfeel', 'bar-sw'],
    [2, 2020, 2024, 'Nailted', 'bar-sw'],
    [2, 2024, 2026, 'Kuna Labs', 'bar-now'],
  ];
  let s =
    '<defs><pattern id="tl-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch" x1="1.5" y1="0" x2="1.5" y2="7"/></pattern></defs>';
  for (const yr of [2008, 2011, 2014, 2017, 2020, 2023, 2026]) {
    s += `<line class="grid-line" x1="${x(yr)}" y1="22" x2="${x(yr)}" y2="150"/><text class="ax" x="${x(yr)}" y="168" text-anchor="middle">${yr}</text>`;
  }
  rows.forEach(([n, y]) => {
    s += `<text class="lane" x="0" y="${y + 15}">${n}</text>`;
  });
  // A label goes inside its bar when it fits, otherwise after it, or before it when the bar is marked 'before'.
  bars.forEach(([r, a, b, label, cls, side]) => {
    const y = rows[r][1],
      w = x(b) - x(a) - 2,
      before = side === 'before',
      fits = !before && w > label.length * 6.2 + 10,
      dark = fits && !cls.startsWith('bar-edu');
    s += `<rect class="${cls}" x="${x(a) + 1}" y="${y}" width="${w}" height="22" rx="11"/>`;
    s += `<text class="bar-label${dark ? '' : ' out'}" x="${before ? x(a) - 5 : fits ? x(a) + 8 : x(b) + 5}" y="${y + 15}"${before ? ' text-anchor="end"' : ''}>${label}</text>`;
  });
  s += `<line class="pivot" x1="${x(2017)}" y1="10" x2="${x(2017)}" y2="150"/><text class="pivot-label" x="${x(2017) - 6}" y="14" text-anchor="end">switch to software, 2017</text>`;
  return figure(
    svg(
      'tl',
      760,
      176,
      'Career timeline from 2008 to 2026: traffic engineering education and work until 2017, then a bootcamp and three software roles, with occasional courses on Codely and Master.dev since 2018.',
      s,
    ),
    'Traffic engineering until 2017, software since the bootcamp that year. Occasional courses on Codely and Master.dev beside the jobs.',
  );
}

// Compact career line for the hero: studies, traffic, bootcamp, then three software roles
export function heroStrip() {
  const x = (y) => 60 + (y - 2008) * (760 / 18),
    Y = 34;
  const segs = [
    [2008, 2013, 'Studies', 'edu', 1],
    [2016, 2018, 'Sensefields', 'traffic', -1],
    [2017, 2018, 'Ubiqum', 'edu', 1],
    [2018, 2020, 'Marfeel', 'sw', -1],
    [2020, 2024, 'Nailted', 'sw', 1],
    [2024, 2026, 'Kuna Labs', 'now', -1],
  ];
  let s = `<line class="base" x1="${x(2008)}" y1="${Y}" x2="${x(2026)}" y2="${Y}"/>`;
  segs.forEach(([a, b, label, cls, side]) => {
    s += `<line class="seg ${cls}" x1="${x(a) + 4}" y1="${Y}" x2="${x(b) - 4}" y2="${Y}"/>`;
    s += `<text class="lbl ${cls}" x="${(x(a) + x(b)) / 2}" y="${side < 0 ? Y - 12 : Y + 22}" text-anchor="middle">${label}</text>`;
  });
  s += `<text class="yr" x="${x(2008) - 10}" y="${Y + 4}" text-anchor="end">2008</text><text class="yr" x="${x(2026) + 10}" y="${Y + 4}">2026</text>`;
  s += `<circle class="now-dot" cx="${x(2026) - 4}" cy="${Y}" r="5"/>`;
  return `<svg class="strip" viewBox="0 0 880 64" role="img" aria-label="Career line: studies 2008 to 2013, Sensefields 2016, Ubiqum bootcamp 2017, Marfeel 2018, Nailted 2020, Kuna Labs 2024 to 2026.">${s}</svg>`;
}

export const DIAGRAMS = {
  indexer: () =>
    figure(
      svg(
        'ix',
        760,
        236,
        'The Rust indexer streams checkpoints from a Sui full node, queries Sui GraphQL for past object state, and writes events to PostgreSQL for the back-end services.',
        box(20, 40, 150, 56, 'Sui full node', 'checkpoints') +
          box(300, 40, 160, 56, 'Rust indexer', 'checkpoint cursor', 'hl') +
          box(590, 40, 150, 56, 'PostgreSQL', 'events, positions') +
          box(300, 160, 160, 56, 'Sui GraphQL', 'historical objects') +
          box(590, 160, 150, 56, 'Back-end services', 'admin, analytics') +
          edge('ix', '170,68 296,68', 'streams checkpoints', 234, 58) +
          edge('ix', '460,68 586,68', 'writes events', 524, 58, { hl: true }) +
          edge('ix', '380,96 380,156', 'state at checkpoint N', 388, 132, { anchor: 'start' }) +
          edge('ix', '665,96 665,156', 'SQL', 673, 132, { anchor: 'start' }),
      ),
      'The indexer is the only writer. It records the last checkpoint it processed, so a restart resumes from the cursor instead of from genesis.',
    ),

  liquidations: () =>
    figure(
      svg(
        'lq',
        760,
        250,
        'The liquidation monitor reads positions and prices from Sui, checks each position health, submits a liquidation transaction when it is below the limit, and sends a Telegram alert when it is close.',
        box(20, 52, 140, 56, 'Sui RPC', 'positions, prices') +
          box(250, 52, 170, 56, 'Liquidation monitor', 'polls positions', 'hl') +
          box(510, 52, 150, 56, 'Health check', 'below threshold?') +
          box(510, 178, 150, 56, 'Liquidate', 'signed transaction', 'hl') +
          box(250, 178, 170, 56, 'Risk notifier', 'Telegram alerts') +
          box(20, 178, 140, 56, 'Admin interface', 'vaults, positions') +
          edge('lq', '160,80 246,80', 'reads', 203, 70) +
          edge('lq', '420,80 506,80', '', 0, 0) +
          edge('lq', '585,108 585,174', 'below limit', 593, 146, { hl: true, anchor: 'start' }) +
          edge('lq', '540,108 540,140 335,140 335,174', 'close to limit', 438, 132) +
          edge('lq', '90,178 90,112', 'operates', 98, 150, { anchor: 'start' }) +
          edge('lq', '660,206 730,206 730,24 90,24 90,48', 'submits on-chain', 410, 18, { hl: true }),
      ),
      'Positions under the limit are liquidated on-chain. Positions close to it trigger a warning to the owner first.',
    ),

  simulator: () =>
    figure(
      svg(
        'sm',
        760,
        236,
        'The backfill CLI asks the Rust simulator to replay a transaction at checkpoint N; the simulator loads historical object state, returns pending and pool rewards, and the CLI writes the metrics to PostgreSQL.',
        `<text class="lane" x="95" y="26" text-anchor="middle">for N in range</text>` +
          box(20, 40, 150, 56, 'Backfill CLI', 'TypeScript') +
          box(300, 40, 160, 56, 'Rust simulator', 'replays transaction', 'hl') +
          box(580, 40, 160, 56, 'Historical state', 'objects at checkpoint N') +
          box(300, 164, 160, 56, 'PostgreSQL', 'position metrics') +
          edge('sm', '170,60 296,60', 'checkpoint N, tx', 234, 52) +
          edge('sm', '460,68 576,68', 'loads objects', 518, 58) +
          edge('sm', '298,84 174,84', 'pending + pool rewards', 236, 104, { hl: true }) +
          edge('sm', '95,96 95,192 296,192', 'writes metrics', 196, 184),
      ),
      'The chain only stores current state. Replaying transactions against old checkpoints recovers metrics that were never recorded.',
    ),

  telegram: () => {
    const L = [
      ['User', 110],
      ['Telegram bot', 300],
      ['Back-end', 490],
      ['Wallet', 670],
    ];
    let s = '';
    L.forEach(([n, x]) => {
      s +=
        box(x - 70, 14, 140, 36, n, '', n === 'Back-end' ? 'hl' : '') +
        `<line class="life" x1="${x}" y1="50" x2="${x}" y2="350"/>`;
    });
    const msg = (a, b, y, label, o = {}) => {
      const x1 = L[a][1],
        x2 = L[b][1],
        d = x2 > x1 ? -4 : 4;
      return edge('tg', `${x1},${y} ${x2 + d},${y}`, label, (x1 + x2) / 2, y - 7, o);
    };
    s += msg(0, 1, 88, '/start');
    s += msg(1, 2, 124, 'webhook');
    s += msg(2, 0, 160, 'link with one-time nonce');
    s += msg(0, 3, 196, 'sign nonce');
    s += msg(3, 2, 232, 'signature + address');
    s += box(420, 250, 140, 40, 'verify signature', 'link chat to address', 'hl');
    s += msg(2, 0, 330, 'risk alert for linked positions', { hl: true });
    return figure(
      svg(
        'tg',
        760,
        356,
        'Sequence: the user starts the bot, the back-end issues a nonce, the user signs it in their wallet, the back-end verifies the signature and links the Telegram chat to the wallet address, then sends risk alerts.',
        s,
      ),
      'The signature proves the Telegram user owns the wallet. Alerts go only to chats linked this way.',
    );
  },

  nailted: () =>
    figure(
      svg(
        'nl',
        760,
        250,
        'The Angular app calls FeathersJS services, which read and write PostgreSQL and publish jobs to RabbitMQ; workers consume the queue to send surveys, notifications and Mustache digest emails.',
        box(20, 52, 140, 56, 'Angular app', 'reviews, 1:1s, surveys') +
          box(240, 52, 170, 56, 'FeathersJS services', 'microservices') +
          box(500, 52, 150, 56, 'PostgreSQL', 'eNPS queries') +
          box(240, 178, 170, 56, 'RabbitMQ', 'survey + notify queues', 'hl') +
          box(500, 178, 150, 56, 'Workers', 'Mustache emails') +
          edge('nl', '160,80 236,80', 'API', 198, 70) +
          edge('nl', '410,80 496,80', 'SQL', 453, 70) +
          edge('nl', '325,108 325,174', 'publishes jobs', 333, 146, { hl: true, anchor: 'start' }) +
          edge('nl', '410,206 496,206', 'consumes', 453, 196, { hl: true }) +
          edge('nl', '575,48 575,24 90,24 90,48', 'real-time eNPS dashboards', 332, 18),
      ),
      'Slow work (sending a survey to a whole company, digest emails) leaves the request path through RabbitMQ, so the app stays fast.',
    ),

  queries: () =>
    figure(
      svg(
        'qr',
        760,
        250,
        'The Kai Finance web app asks the API for one wallet’s positions; the API runs a PostgreSQL query that took about 8 seconds before the change and about 50 milliseconds after.',
        box(20, 30, 150, 56, 'Kai web app', 'one wallet') +
          box(300, 30, 160, 56, 'API', 'positions endpoint') +
          box(590, 30, 150, 56, 'PostgreSQL', 'positions, history', 'hl') +
          edge('qr', '170,58 296,58', 'request', 234, 48) +
          edge('qr', '460,58 586,58', 'SQL query', 524, 48, { hl: true }) +
          `<text class="lane" x="20" y="136">query time, to scale</text>` +
          `<g class="node"><rect x="20" y="150" width="720" height="30" rx="10"/></g>` +
          `<text class="t" x="36" y="170">before: about 8 s</text>` +
          `<g class="node hl"><rect x="20" y="200" width="4.5" height="30" rx="2"/></g>` +
          `<text class="el hl" x="36" y="220">after: about 50 ms</text>`,
      ),
      'Same request and same data. New indexes, a rewritten query and a schema change made it 160 times faster.',
    ),

  minotaur: () =>
    figure(
      svg(
        'mn',
        760,
        250,
        'The React web app and the Expo mobile app call one Fastify API, which stores data in PostgreSQL through Prisma; the enrollment module turns form emails into requests with a recommended training group.',
        box(20, 52, 150, 56, 'React web app', 'trainers, admins') +
          box(20, 178, 150, 56, 'Expo mobile app', 'React Native') +
          box(300, 52, 170, 56, 'Fastify API', 'REST, Zod schemas', 'hl') +
          box(590, 52, 150, 56, 'PostgreSQL', 'one org per club') +
          box(300, 178, 170, 56, 'Enrollment module', 'parse, recommend group', 'hl') +
          box(590, 178, 150, 56, 'Form emails', 'enrollment requests') +
          edge('mn', '170,72 296,72', 'REST', 234, 62) +
          edge('mn', '170,206 236,206 236,92 296,92', 'same API', 244, 150, { anchor: 'start' }) +
          edge('mn', '470,80 586,80', 'Prisma', 528, 70) +
          edge('mn', '586,206 474,206', 'email text', 530, 196) +
          edge('mn', '385,174 385,112', 'request + group', 393, 146, { hl: true, anchor: 'start' }),
      ),
      'One API serves both apps. The enrollment module is plain TypeScript with no dependencies, so the same code runs in the back-end, the browser and the mobile app.',
    ),
};
