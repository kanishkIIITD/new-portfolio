import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Kanishk Singh',
    monogram: 'KS',
    location: 'New Delhi, India',
    statusText: 'Open to SWE roles',
    eyebrow: "B.Tech. CS · IIIT-Delhi '24",
    headline: 'Software Engineer building sandboxed systems & full-stack web apps.',
    summary:
      'Computer Science graduate from IIIT-Delhi working across TypeScript/JavaScript, Node.js, React, Docker, Redis, and MongoDB. Engineered a multi-language container execution engine and shipped two freelance web platforms end-to-end.',
    email: 'kanishk18044@gmail.com',
    resumePath: '/Kanishk_Singh_Resume_2026.pdf',
    resumeFileName: 'Kanishk_Singh_Resume_2026.pdf',
    socialLinks: [
      {
        id: 'github',
        label: 'GitHub',
        href: 'https://github.com/kanishkIIITD',
        handle: 'github.com/kanishkIIITD',
        external: true,
      },
      {
        id: 'leetcode',
        label: 'LeetCode',
        href: 'https://leetcode.com/u/kanishkIIITD/',
        handle: 'leetcode.com/u/kanishkIIITD',
        external: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/kanishk18044/',
        handle: 'linkedin.com/in/kanishk18044',
        external: true,
      },
      {
        id: 'email',
        label: 'Email',
        href: 'mailto:kanishk18044@gmail.com',
        handle: 'kanishk18044@gmail.com',
        external: false,
      },
    ],
    // Resume-aligned production scale & code-verified engineering metrics
    heroStats: [
      { value: '2–3M', label: 'Monthly Lambda requests', detail: 'Playdex backend API' },
      { value: '250k', label: 'Recorded transactions', detail: '900 wallets · 1,000 collections' },
      { value: '6', label: 'Sandboxed languages', detail: 'C, C++, Java, Python, JS, Bash' },
      { value: '137', label: 'Automated tests', detail: '123 Jest · 14 Node integration' },
    ],
  },

  featuredProjects: [
    {
      id: 'remote-code-execution',
      index: '01',
      title: 'Remote Code Execution Platform',
      subtitle: 'Multi-language sandboxed execution engine, async job queue & Monaco IDE',
      category: 'Systems & Backend',
      timeframe: '2026',
      problem:
        'Executing untrusted user code across multiple languages requires strict resource isolation, bounded execution time, async queuing, and safe output streaming.',
      highlights: [
        'Runs C, C++, Java, Python, JavaScript, and Bash in ephemeral Dockerode containers with NetworkMode none, read-only rootfs, dropped capabilities, non-root UID 65534, CPU/RAM/PID/ulimit quotas, and 64 KB demuxed stream caps.',
        'Decouples API and execution via a Bull v4 Redis queue, standalone worker.js processes, cross-process cancellation over Redis pub/sub (rce:cancel-job), and SSE streaming with automatic 500 ms HTTP polling fallback.',
        'Includes a React + Monaco multi-file IDE, Judge mode (up to 10 test cases), Prometheus telemetry, shareable 7-day snippets, and 14 Node integration tests verifying live container cgroup hardening probes.',
      ],
      stack: ['Node.js', 'Express', 'Dockerode', 'Redis', 'Bull v4', 'Nginx', 'React', 'Monaco', 'SSE'],
      repoUrl: 'https://github.com/kanishkIIITD/Remote-Code-Execution',
      liveUrl: 'https://remote-code-execution-frontend.vercel.app/',
      liveLabel: 'Live Demo',
      previewDiagram: 'rce-architecture',
      diagrams: [
        {
          id: 'rce-architecture',
          label: 'System Architecture',
          caption:
            'Request submission, Bull v4 queuing, Redis pub/sub cancellation, isolated Dockerode sandbox execution, and SSE output delivery.',
        },
      ],
      metrics: [
        { label: 'Languages', value: '6 runtimes' },
        { label: 'Queue concurrency', value: '4 workers' },
        { label: 'Memory / PID cap', value: '128–512 MB · 64 PIDs' },
        { label: 'Timeout / Output', value: '5s · 64 KB / stream' },
        { label: 'Integration tests', value: '14 passing specs' },
        { label: 'Payload cap', value: '10 KB file · 32 KB total' },
      ],
      architectureSections: [
        {
          heading: 'Container Sandbox & Resource Limits',
          points: [
            'Launches isolated containers via Dockerode with User 65534:65534, NetworkMode: "none", ReadonlyRootfs: true, CapDrop: ["ALL"], SecurityOpt: ["no-new-privileges:true"], NanoCpus: 1 vCPU, and Memory === MemorySwap (swap disabled).',
            'Mounts source workspaces read-only at /sandbox:ro and scopes writable /tmp as tmpfs (noexec for interpreted languages; exec enabled for compiled C/C++ binaries), plus ulimits nofile=64 and fsize=32 MB.',
            'Demuxes stdout/stderr through capped PassThrough streams (65,536 bytes each) and enforces a Node.js 5s execution timeout that invokes container.kill() before force-removing the container and temporary workspace.',
            'Classifies verdicts deterministically: cancelled, time_limit_exceeded, output_limit_exceeded, memory_limit_exceeded, compile_error (via stderr sentinel stripping), runtime_error, and accepted.',
          ],
        },
        {
          heading: 'Queuing, Cancellation & Streaming',
          points: [
            'Uses Bull v4 on Redis (queue "code-execution", default concurrency 4) with hourly completed/failed job cleanup and a standalone worker.js entry point decoupled from the Express API.',
            'Propagates cancellation across separate worker processes via the Redis pub/sub channel rce:cancel-job; waiting/delayed jobs are removed from the queue directly.',
            'Streams job state via Server-Sent Events (/api/v1/job-stream/:jobId, 250 ms poll, 45s cap) with seamless client-side fallback to 500 ms HTTP polling.',
            'Exposes JSON (/api/v1/metrics) and Prometheus text (/api/v1/metrics/prometheus) metrics alongside optional MongoDB persistence (ENABLE_MONGO=false by default; snippets fall back to Redis 7-day TTL keys).',
          ],
        },
        {
          heading: 'Validation, IDE & Automated Verification',
          points: [
            'Enforces strict relative path validation blocking traversal segments (..), hidden dotfiles, backslashes, null bytes, duplicate filenames, and entry-file collisions before writing to mkdtemp workspaces.',
            'React + Monaco Editor frontend provides multi-file tabs (up to 10 extra files), Run/Judge mode toggle (up to 10 test cases), dark/light editor theme persistence, resizable split panes, shareable snippets, and localStorage run history (20 entries).',
            '14 integration tests in server/test/integration.test.js verify all 6 language runtimes, UTF-8/stderr demuxing, infinite-loop termination, output truncation, host-file isolation, cross-process cancel, and cgroup probes (uid, CapEff, NoNewPrivs, pids.max, memory.swap.max, cpu.max).',
          ],
        },
      ],
      tradeoffs: [
        'Workers mount /var/run/docker.sock in docker-compose.yml; Compose explicitly notes using DinD, gVisor, or Firecracker for untrusted multi-tenant production isolation.',
        'Supports an optional Linux-only SECCOMP_PROFILE_PATH env hook in executeCodeInDocker.js, though no custom seccomp JSON profile is bundled in the repository.',
        'Per-IP rate limiting (30 req / 60s) uses an in-memory Map rather than Redis, so limits apply per API instance. Nginx is configured as a lightweight reverse proxy without TLS or limit_req directives.',
        'Bull job retries/backoff are intentionally unconfigured to avoid re-executing deterministic user failures; MongoDB is optional and disabled by default.',
      ],
    },
    {
      id: 'playdex-bot',
      index: '02',
      title: 'Playdex Bot',
      subtitle: 'Multi-service Discord economy, games platform & guild-scoped analytics dashboard',
      category: 'Full-Stack Freelance',
      timeframe: 'May – Oct 2025',
      roleLabel: 'Freelance Full Stack Developer',
      problem:
        'Multi-server Discord communities needed a persistent, guild-isolated economy unifying chat commands, interactive games, trading, and analytics in one synchronized web dashboard.',
      highlights: [
        'Architected a 3-package multi-tenant monorepo supporting 900 wallets and 1,000 user collections — uniting an Express REST API (179 endpoints, 23 Mongoose models), a Discord.js v14 bot (91 registered slash commands), and a lazy-loaded React 18 dashboard.',
        'Implemented guild-scoped isolation ({ discordId, guildId }, { user, guildId } unique indexes), Discord OAuth2 via Passport.js, 7-day JWTs, connect-mongo sessions, RBAC middleware, and transactional prediction betting across 250k recorded MongoDB transactions.',
        'Scaled the backend via serverless-http on AWS Lambda (2–3M monthly requests) with Redis (ioredis) caching, a batched PokéAPI cache warmer (concurrency 30, exponential backoff), HTTP polling sync, 17 ECharts views, and 123 Jest tests across 27 active files.',
      ],
      stack: [
        'React 18',
        'Node.js',
        'Express',
        'MongoDB',
        'Redis',
        'AWS Lambda',
        'Discord.js',
        'Zustand',
        'React Query',
        'Passport.js',
      ],
      repoUrl: 'https://github.com/kanishkIIITD/Discord-Gambling-Bot',
      liveUrl: 'https://playdex-bot.vercel.app/',
      liveLabel: 'Live Demo',
      previewDiagram: 'playdex-architecture',
      diagrams: [
        {
          id: 'playdex-architecture',
          label: 'System Architecture',
          caption:
            'Actual verified runtime topology across React dashboard, Express API (AWS Lambda via serverless-http), Discord.js v14 bot, MongoDB, and Redis cache.',
        },
        {
          id: 'playdex-schema',
          label: 'Core Economy Model',
          caption:
            'Subset of the 23 Mongoose models illustrating guild-scoped isolation across accounts, wallets, ledgers, betting, trading, and game collections.',
        },
      ],
      metrics: [
        { label: 'Lambda traffic', value: '2–3M req / mo' },
        { label: 'Economy ledger', value: '250k transactions' },
        { label: 'Wallets / collections', value: '900 / 1,000' },
        { label: 'Jest test suite', value: '123 tests (27 files)' },
        { label: 'API & schemas', value: '179 routes · 23 models' },
        { label: 'Bot commands', value: '91 slash commands' },
      ],
      architectureSections: [
        {
          heading: 'Multi-Service Monorepo & Client State',
          points: [
            'Splits backend/ (Express + Mongoose + ioredis + serverless-http wrapper), discord-bot/ (Discord.js v14 + Winston logger), and frontend/ (React 18 + Tailwind CSS + sharp build-time WebP image conversion).',
            'Frontend combines 4 Zustand stores (user, guild, wallet, UI) with TanStack React Query v5 caching, route-level lazy loading, Framer Motion transitions, Howler.js audio cues across 4 casino games, and 17 ECharts analytics visualizations.',
            'Syncs cross-client state via HTTP polling instead of persistent sockets: bot polls closed unnotified bets every 20s, React Query refetches dashboards every 60s (paused during guild switches), and a heartbeat helper checks /api/auth/heartbeat.',
          ],
        },
        {
          heading: 'Multi-Tenant Auth, Economy & Game Systems',
          points: [
            'Enforces guild isolation through compound unique indexes on User ({ discordId, guildId }) and Wallet ({ user, guildId }), an x-guild-id header guard, and ServerSettings per guild.',
            'Authenticates web users through Passport Discord OAuth2 (identify, email, guilds scopes), issuing 7-day JWTs alongside express-session backed by connect-mongo (24h TTL) and user/admin/superadmin RBAC helpers.',
            'Supports 5 casino games (coinflip, dice, slots w/ progressive jackpot, blackjack, roulette), PvP duels, prediction betting (MongoDB transaction in POST /api/bets/:betId/place), item/Pokémon/CS2 trading & selling, 8-tier rarity progression with guaranteed-rarity and rate buffs, TCG pack generation, a turn-based battle engine, and guild moderation tools.',
          ],
        },
        {
          heading: 'Caching, Reliability & Automated Testing',
          points: [
            'Redis (ioredis) caches PokéAPI moves and Pokémon TCG card sets; a startup cache warmer batches external fetches (concurrency limit 30) with exponential backoff and 24h TTLs.',
            'Backend Discord guild lookups use NodeCache (10m default, extended to 30m for hot keys) paired with a rate-limited batch helper (5 concurrent guilds, 100 ms spacing).',
            'Verified with 123 Jest test blocks across 27 active test files covering auth middleware, Discord client helpers, guild-protected routes, and bot command logic (backend/tests + discord-bot/test).',
          ],
        },
      ],
      tradeoffs: [
        'Uses HTTP polling rather than WebSockets for bot-to-dashboard state sync (20s bot poll, 60s React Query refetch), keeping runtime communication stateless and serverless-friendly at the cost of sub-second push.',
        'Redis (ioredis) is dedicated to read caching and batched warming for external APIs. Prediction bet placement (POST /api/bets/:betId/place) uses multi-document MongoDB transactions, while casino game routes currently use read-modify-write wallet updates.',
        'Next-phase hardening roadmap: modularize legacy route/entry files (userRoutes.js, discord-bot/index.js) into domain routers and standardize auth middleware uniformly across all mutating endpoints.',
        'Infrastructure roadmap: codify the AWS Lambda deployment configuration as infrastructure-as-code alongside automated CI checks.',
      ],
    },
    {
      id: 'bestiespeek',
      index: '03',
      title: 'BestiesPeek',
      subtitle: 'Automated Twitch & YouTube creator hub with IST-aware Redis caching',
      category: 'Full-Stack Freelance',
      timeframe: 'Aug – Oct 2024',
      roleLabel: 'Freelance Full Stack Developer',
      problem:
        'Community viewers following 40+ GTA RP creators across Twitch and YouTube lacked a single dashboard combining live status tracking with recent channel uploads.',
      highlights: [
        'Built an Express + MongoDB backend running two node-cron jobs (*/2 * * * *) that poll Twitch Helix (40 configured logins) and YouTube Data API v3 (2 channels, 10 videos each).',
        'Implemented Redis v4 caching for streamer profiles (180s TTL) and timezone-aware dynamic TTLs for YouTube queries (30 min during 14:00–02:00 IST peak hours, 2 hr off-peak) alongside a Redis YouTube rate limiter (100 req / 60s).',
        'Shipped a responsive React 18 + Tailwind CSS dashboard featuring multi-criteria sorting/filtering, React.lazy + lazy-loaded thumbnails, Framer Motion reveals, and localStorage-persisted Dark Mode.',
      ],
      stack: ['React 18', 'Node.js', 'Express', 'MongoDB', 'Redis', 'node-cron', 'Twitch API', 'YouTube API'],
      repoUrl: 'https://github.com/kanishkIIITD/BestiesPeek',
      liveUrl: 'https://bestiespeek.vercel.app/',
      liveLabel: 'Live Demo',
      previewDiagram: 'bestiespeek-architecture',
      diagrams: [
        {
          id: 'bestiespeek-architecture',
          label: 'Data & Caching Flow',
          caption:
            'Scheduled Twitch/YouTube ingestion, MongoDB persistence, Redis profile & IST-aware YouTube caching, and REST delivery to the React client.',
        },
      ],
      metrics: [
        { label: 'Twitch logins', value: '40 tracked' },
        { label: 'YouTube feeds', value: '2 channels · 10 vids' },
        { label: 'Cron schedule', value: 'Every 2 min' },
        { label: 'Peak / Off-peak TTL', value: '30m / 2h (IST)' },
        { label: 'YT rate limit', value: '100 req / 60s' },
        { label: 'REST endpoints', value: '3 routes' },
      ],
      architectureSections: [
        {
          heading: 'Scheduled Multi-Platform Ingestion',
          points: [
            'Two node-cron tasks execute on */2 * * * *: one polls Twitch /helix/streams in a single Helix query for 40 logins across two streamer groups, and the second refreshes tracked YouTube channels stored in MongoDB.',
            'Separates controllers, Mongoose models (Streamer, YoutubeVideos), services (checkRateLimit, youtubeService), and Redis/Mongo config modules cleanly under server/.',
            'Exposes three REST endpoints under /api/v1: POST /getStreamerData (live status lookup), POST /users (profile upsert + Redis cache), and GET /youtube/channel/:channelId/videos.',
          ],
        },
        {
          heading: 'Caching & API Quota Conservation',
          points: [
            'Caches Twitch profile lookups in Redis v4 under streamer_<name> with a 180s TTL to reduce repeated /helix/users calls.',
            'Uses moment-timezone (Asia/Kolkata) to assign dynamic Redis TTLs for YouTube responses: 1,800s (30 min) during peak viewing hours (14:00–02:00 IST) and 7,200s (2 hr) off-peak.',
            'Guards YouTube fetches with a Redis counter (100 req / 60s window) before querying the Data API v3.',
          ],
        },
        {
          heading: 'Frontend Dashboard & Dark Mode',
          points: [
            'React 18 + Tailwind CSS SPA with route-level views (/besties, /albuterol-boys, /youtube-clips), client-side sorting (All, Live, Offline, Viewers, community roles), and Vercel Analytics / Speed Insights.',
            'Persists user theme preference in localStorage ("darkMode") and applies lazy component loading (React.lazy/Suspense) plus native loading="lazy" thumbnails.',
          ],
        },
      ],
      tradeoffs: [
        'Frontend fetches on initial load and tab/channel switches rather than via WebSockets or background polling; updates occur on the backend cron schedule.',
        'Cron live-status polling pairs a 2-minute trigger with an in-memory 180s NodeCache, resulting in an ~4-minute effective Twitch refresh interval rather than writing directly to Redis.',
        'The Redis rate limiter guards only the YouTube route (non-atomic get + multi().incr().expire()) and runs before checking the Redis cache; tightening it into a Lua/atomic post-cache check is an easy win.',
        'Twitch integration uses static CLIENT_ID/ACCESS_TOKEN env vars without automatic OAuth refresh, and the repo contains no automated test suite yet.',
      ],
    },
  ],

  // Intentionally empty — side experiments removed to keep focus on core SWE work
  sideExperiments: [],

  experience: [
    {
      id: 'exp-playdex',
      role: 'Full Stack Developer',
      organization: 'Playdex Bot',
      engagement: 'Freelance',
      dateRange: 'May 2025 – Oct 2025',
      summary:
        'Owned architecture and delivery across a 3-service Discord bot, Express REST API, and React web platform handling 2–3M monthly AWS Lambda requests.',
      bullets: [
        'Architected a 3-package multi-tenant monorepo supporting 900 wallets and 1,000 user collections — integrating an Express API (179 endpoints, 23 Mongoose models), a Discord.js v14 bot (91 registered slash commands), and a lazy-loaded React 18 dashboard with Zustand 5 and TanStack React Query v5.',
        'Designed guild-scoped isolation using compound unique MongoDB indexes ({ discordId, guildId }, { user, guildId }), Discord OAuth2 (Passport.js), 7-day JWTs, connect-mongo session storage, and RBAC middleware.',
        'Engineered 5 casino games, PvP duels, transactional prediction betting, and item/card trading backed by 250k recorded MongoDB transactions.',
        'Scaled the backend via serverless-http on AWS Lambda (2–3M monthly requests) with Redis caching, HTTP polling sync, 17 ECharts views, and 123 Jest tests across 27 active files.',
      ],
      stack: [
        'MERN',
        'AWS Lambda',
        'Discord.js',
        'Redis',
        'Zustand',
        'React Query',
        'Passport.js',
        'Jest',
      ],
      liveUrl: 'https://playdex-bot.vercel.app/',
      repoUrl: 'https://github.com/kanishkIIITD/Discord-Gambling-Bot',
    },
    {
      id: 'exp-bestiespeek',
      role: 'Full Stack Developer',
      organization: 'BestiesPeek',
      engagement: 'Freelance',
      dateRange: 'Aug 2024 – Oct 2024',
      summary:
        'Delivered a community creator tracking hub aggregating Twitch live statuses and recent YouTube uploads into a single responsive web app.',
      bullets: [
        'Automated Twitch Helix (40 tracked logins) and YouTube Data API v3 (2 channels, 10 videos/channel) ingestion using two node-cron jobs (*/2 * * * *) persisting data in MongoDB.',
        'Implemented Redis v4 caching for Twitch profiles (180s TTL), IST-aware dynamic TTLs for YouTube responses (30 min peak 14:00–02:00 IST / 2 hr off-peak), and a Redis YouTube rate limiter (100 req / 60s).',
        'Built the React 18 + Tailwind CSS frontend with multi-criteria sorting/filtering, lazy image loading, Framer Motion reveals, and localStorage-persisted Dark Mode.',
      ],
      stack: ['MERN', 'Redis', 'node-cron', 'Twitch API', 'YouTube API', 'Tailwind CSS'],
      liveUrl: 'https://bestiespeek.vercel.app/',
      repoUrl: 'https://github.com/kanishkIIITD/BestiesPeek',
    },
  ],

  education: {
    degree: 'B.Tech. in Computer Science',
    institution: 'Indraprastha Institute of Information Technology, Delhi (IIITD)',
    location: 'New Delhi, India',
    dateRange: 'Graduated Jan 2024',
    coursework: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'OOP', 'System Design'],
  },

  skillGroups: [
    {
      id: 'languages',
      category: 'Languages',
      items: ['C++', 'JavaScript (ES2020+)', 'TypeScript', 'Python', 'Bash'],
    },
    {
      id: 'systems-backend',
      category: 'Systems & Backend',
      items: [
        'Node.js',
        'Express.js',
        'REST APIs',
        'Dockerode',
        'Bull v4',
        'Server-Sent Events',
        'Discord.js',
        'Passport.js',
        'OAuth2 / JWT',
        'serverless-http',
      ],
    },
    {
      id: 'frontend',
      category: 'Frontend',
      items: [
        'React 18',
        'Tailwind CSS',
        'Vite',
        'Zustand',
        'TanStack React Query',
        'Framer Motion',
        'ECharts',
        'Monaco Editor',
        'Howler.js',
      ],
    },
    {
      id: 'databases-devops',
      category: 'Databases, DevOps & Testing',
      items: [
        'MongoDB',
        'Mongoose',
        'Redis',
        'Docker',
        'Docker Compose',
        'Nginx',
        'Git',
        'Jest',
        'Node Test Runner',
        'Prometheus',
        'Postman',
        'Vercel',
        'Render',
        'AWS Lambda',
      ],
    },
  ],

  foundations: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'OOP', 'System Design'],
};
