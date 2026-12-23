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
    resumePath: '/Kanishk_Singh_Resume.pdf',
    resumeFileName: 'Kanishk_Singh_Resume.pdf',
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
    // Strictly code-verified counts across the featured repositories
    heroStats: [
      { value: '6', label: 'Sandboxed languages', detail: 'C, C++, Java, Python, JS, Bash' },
      { value: '179', label: 'REST endpoints', detail: 'Playdex Express API' },
      { value: '137', label: 'Automated tests', detail: '123 Jest · 14 Node integration' },
      { value: '3', label: 'Live deployments', detail: 'Hosted on Vercel' },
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
        'Architected a 3-package monorepo: an Express REST API (179 endpoints across 14 route modules, 23 Mongoose models), a Discord.js v14 bot (62 command files, 91 registered slash commands), and a lazy-loaded React 18 dashboard.',
        'Implemented guild-scoped compound unique indexes ({ discordId, guildId }, { user, guildId }), Discord OAuth2 via Passport.js, 7-day JWTs, connect-mongo sessions, RBAC middleware, and transactional bet placement in MongoDB.',
        'Added Redis (ioredis) caching with a batched PokéAPI cache warmer (concurrency 30, exponential backoff), HTTP polling sync between bot/dashboard, 17 ECharts views, Howler.js audio, and 123 Jest tests across 27 active files.',
      ],
      stack: [
        'React 18',
        'Node.js',
        'Express',
        'MongoDB',
        'Redis',
        'Discord.js',
        'Zustand',
        'React Query',
        'ECharts',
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
            'Actual verified runtime topology across React dashboard, Express API (serverless-http ready), Discord.js v14 bot, MongoDB, and Redis cache.',
        },
        {
          id: 'playdex-schema',
          label: 'Core Economy Model',
          caption:
            'Subset of the 23 Mongoose models illustrating guild-scoped isolation across accounts, wallets, ledgers, betting, trading, and game collections.',
        },
      ],
      metrics: [
        { label: 'REST endpoints', value: '179 routes' },
        { label: 'Slash commands', value: '91 registered' },
        { label: 'Mongoose models', value: '23 schemas' },
        { label: 'Jest test suite', value: '123 tests (27 files)' },
        { label: 'Chart components', value: '17 ECharts views' },
        { label: 'State stores', value: '4 Zustand stores' },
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
        'Uses HTTP polling rather than WebSockets; discord-bot/index.js retains an explicit TODO for future WebSocket balance updates.',
        'Redis is used solely for read caching (no Bull queue or Redis rate limiter exists in the repository). serverless-http wraps the Express app for Lambda compatibility, though no serverless.yml infra file is checked in.',
        'Only bet placement (POST /api/bets/:betId/place) wraps mutations in a multi-document MongoDB transaction; casino game routes use read-modify-write wallet updates.',
        'Legacy growth left large route/entry files (userRoutes.js, discord-bot/index.js) and selective JWT middleware coverage; refactoring into domain modules with uniform auth middleware is the highest-leverage next step.',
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

  // Clearly separated optional side experiment — easy to remove later by emptying this array
  sideExperiments: [
    {
      id: 'miscrits-vision-automation',
      index: 'EX-01',
      title: 'Background Window Vision & EV-Driven Automation',
      subtitle: 'Win32 PrintWindow/PostMessage engine, OpenCV + Tesseract 5 OCR & Gaussian KO-risk math',
      category: 'Side Experiment · Python Desktop',
      timeframe: '2026',
      problem:
        'Explored non-invasive desktop automation using only occluded window screenshots, computer vision, OCR, and statistical decision-making — with zero memory reading or packet injection.',
      highlights: [
        'Built ~4,233 LOC across 7 typed Python modules using Win32 APIs (Per-Monitor DPI v2, PrintWindow occlusion-safe capture with GDI cleanup, PostMessage background clicks) and atomic JSON config writes.',
        'Combined OpenCV sub-crop & color-checked template matching, multi-pass Tesseract 5 LSTM OCR with fuzzy matching, and dual HSV bar + OCR cross-checked health reading.',
        'Modeled empirical damage history with a Gaussian KO-probability estimator (math.erfc) comparing immediate capture EV against expected next-turn value.',
      ],
      stack: ['Python 3.11', 'OpenCV', 'Tesseract OCR', 'NumPy', 'pywin32', 'Tkinter'],
      repoUrl: 'https://github.com/kanishkIIITD/Miscrits-auto-farm-and-train-bot',
      previewDiagram: 'miscrits-pipeline',
      diagrams: [
        {
          id: 'miscrits-pipeline',
          label: 'Vision & Decision Pipeline',
          caption:
            'Threaded capture → multi-stage CV/OCR analysis → EV/KO-risk decision logic → background Win32 input with queue-bridged Tkinter diagnostics.',
        },
      ],
      metrics: [
        { label: 'Codebase', value: '4,233 Python LOC' },
        { label: 'Modules', value: '7 focused files' },
        { label: 'Capture mode', value: 'PrintWindow (BG)' },
        { label: 'Decision model', value: 'Gaussian erfc EV' },
        { label: 'Config safety', value: 'Atomic os.replace' },
        { label: 'Platform', value: 'Windows only' },
      ],
      architectureSections: [
        {
          heading: 'Win32 Systems & Background Input',
          points: [
            'Enables Per-Monitor DPI Awareness v2 before GUI initialization so client-relative coordinates remain stable across window moves and scaling factors.',
            'Captures occluded windows via PrintWindow (PW_CLIENTONLY | PW_RENDERFULLCONTENT) with blank-frame rejection and strict GDI handle cleanup in finally blocks, sending non-focus-stealing clicks via PostMessage.',
          ],
        },
        {
          heading: 'Computer Vision, OCR & Probability Engine',
          points: [
            'Uses occlusion-resistant template sub-crops alongside BGR mean-absolute-difference color checks to eliminate false positives on dimmed/glowing states.',
            'Runs 3-pass Tesseract 5 LSTM OCR (upscaled grayscale, Otsu binarization, fallback scale) paired with SequenceMatcher fuzzy matching and HSV+OCR health cross-checking.',
            'Tracks empirical hit damage and (HP%, catch%) pairs to compute Gaussian KO probability via math.erfc, choosing between weakening and immediate action on expected value.',
          ],
        },
        {
          heading: 'State Machine & Calibration UX',
          points: [
            'Single daemon worker thread communicates with a 4-tab dark Tkinter/ttk control panel through a thread-safe queue.Queue, supporting dry-run mode, global F7/F8 hotkeys, and fullscreen dimmed region-picker overlays.',
          ],
        },
      ],
      tradeoffs: [
        'Windows-only desktop utility built around a specific game client (Miscrits); the repository includes an explicit Terms of Service disclaimer noting it is shared strictly for educational/automation reference.',
        'Lacks automated unit tests for pure math/OCR helpers, reads template PNGs from disk per poll tick instead of caching in memory, and has no demo screenshots or video in the repo.',
        'Included here purely as a technical systems experiment to decide whether to keep alongside the core web/backend projects.',
      ],
      note: 'Screen-based CV/OCR automation study for Windows (no memory reading or packet tampering). Repository includes a ToS disclaimer; kept here as an optional side experiment.',
      isSideExperiment: true,
    },
  ],

  experience: [
    {
      id: 'exp-playdex',
      role: 'Full Stack Developer',
      organization: 'Playdex Bot',
      engagement: 'Freelance',
      dateRange: 'May 2025 – Oct 2025',
      summary:
        'Owned architecture and delivery across a 3-service Discord bot, Express REST API, and React web platform supporting multi-server virtual economies.',
      bullets: [
        'Built and integrated an Express API (179 endpoints, 23 Mongoose models), a Discord.js v14 bot (62 command files, 91 registered slash commands), and a lazy-loaded React 18 dashboard with Zustand 5 and TanStack React Query v5.',
        'Designed guild-scoped multi-tenancy using compound unique MongoDB indexes ({ discordId, guildId }, { user, guildId }), Discord OAuth2 (Passport.js), 7-day JWTs, connect-mongo session storage, and RBAC middleware.',
        'Implemented transactional bet placement (MongoDB sessions), Redis (ioredis) caching with a batched cache warmer (concurrency 30, exponential backoff), HTTP polling sync, 17 ECharts views, and 123 Jest tests across 27 active files.',
      ],
      stack: ['MERN', 'Discord.js', 'Redis', 'Zustand', 'React Query', 'ECharts', 'Passport.js', 'Jest'],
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
        'Netlify',
      ],
    },
  ],

  foundations: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'OOP', 'System Design'],
};
