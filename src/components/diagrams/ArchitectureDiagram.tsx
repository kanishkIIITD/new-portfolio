import type { ArchitectureDiagramId } from '../../types/portfolio';

interface ArchitectureDiagramProps {
  id: ArchitectureDiagramId;
  className?: string;
}

const FONT_MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
const FONT_SANS = '"Geist", "Inter", ui-sans-serif, system-ui, sans-serif';

interface BoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  detail?: string;
  accent?: boolean;
  dashed?: boolean;
}

function DiagramBox({ x, y, w, h, title, subtitle, detail, accent, dashed }: BoxProps) {
  const cx = x + w / 2;
  const lineCount = subtitle && detail ? 3 : subtitle ? 2 : 1;
  const titleY =
    lineCount === 3 ? y + h / 2 - 14 : lineCount === 2 ? y + h / 2 - 6 : y + h / 2 + 4;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={accent ? 'var(--diagram-accent-bg)' : 'var(--diagram-node)'}
        stroke={accent ? 'var(--diagram-accent-stroke)' : 'var(--diagram-stroke)'}
        strokeWidth={1.25}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        fill="var(--text-primary)"
        fontFamily={FONT_SANS}
        fontSize={12}
        fontWeight={600}
      >
        {title}
      </text>
      {subtitle ? (
        <text
          x={cx}
          y={titleY + 15}
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontFamily={FONT_MONO}
          fontSize={9.5}
        >
          {subtitle}
        </text>
      ) : null}
      {detail ? (
        <text
          x={cx}
          y={titleY + 29}
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontFamily={FONT_MONO}
          fontSize={8.75}
        >
          {detail}
        </text>
      ) : null}
    </g>
  );
}

function GroupFrame({
  x,
  y,
  w,
  h,
  label,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="var(--diagram-node-alt)"
        fillOpacity={0.45}
        stroke="var(--diagram-stroke)"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <text
        x={x + 12}
        y={y + 17}
        fill="var(--text-secondary)"
        fontFamily={FONT_MONO}
        fontSize={9}
        fontWeight={500}
        letterSpacing="0.06em"
      >
        {label.toUpperCase()}
      </text>
    </g>
  );
}

function ArrowDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker
        id={`${prefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path
          d="M 1.5 1.5 L 8.5 5 L 1.5 8.5"
          fill="none"
          stroke="var(--diagram-line)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
      <marker
        id={`${prefix}-arrow-accent`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path
          d="M 1.5 1.5 L 8.5 5 L 1.5 8.5"
          fill="none"
          stroke="var(--diagram-accent-stroke)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </marker>
    </defs>
  );
}

function EdgeLabel({ x, y, text }: { x: number; y: number; text: string }) {
  const approxWidth = text.length * 5.6 + 10;
  return (
    <g>
      <rect
        x={x - approxWidth / 2}
        y={y - 8}
        width={approxWidth}
        height={15}
        rx={4}
        fill="var(--diagram-bg)"
      />
      <text
        x={x}
        y={y + 2.5}
        textAnchor="middle"
        fill="var(--text-secondary)"
        fontFamily={FONT_MONO}
        fontSize={8.5}
      >
        {text}
      </text>
    </g>
  );
}

function RceArchitectureSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 340"
      className={className}
      role="img"
      aria-label="Remote Code Execution Platform architecture diagram"
    >
      <ArrowDefs prefix="rce" />

      <GroupFrame x={20} y={18} w={164} h={150} label="Client" />
      <DiagramBox
        x={34}
        y={42}
        w={136}
        h={56}
        title="React + Monaco"
        subtitle="multi-file IDE"
        detail="Run / Judge modes"
      />
      <DiagramBox
        x={34}
        y={108}
        w={136}
        h={46}
        title="Output & History"
        subtitle="stdout · stderr"
      />

      <GroupFrame x={218} y={18} w={194} h={206} label="API Layer · Nginx" />
      <DiagramBox
        x={232}
        y={42}
        w={166}
        h={52}
        title="Nginx Proxy"
        subtitle="upstream app:4000"
      />
      <DiagramBox
        x={232}
        y={104}
        w={166}
        h={54}
        title="Express REST API"
        subtitle="/execute · /judge"
        detail="rate limit + validation"
        accent
      />
      <DiagramBox
        x={232}
        y={168}
        w={166}
        h={42}
        title="SSE / Polling"
        subtitle="/job-stream (250ms)"
      />

      <GroupFrame x={448} y={18} w={252} h={134} label="Redis Broker" />
      <DiagramBox
        x={462}
        y={42}
        w={224}
        h={40}
        title="Snippets Cache"
        subtitle="7-day TTL (fallback if Mongo off)"
      />
      <DiagramBox
        x={462}
        y={92}
        w={108}
        h={48}
        title="Bull v4 Queue"
        subtitle="concurrency: 4"
        accent
      />
      <DiagramBox
        x={580}
        y={92}
        w={106}
        h={48}
        title="Pub / Sub"
        subtitle="rce:cancel-job"
      />

      <GroupFrame x={448} y={176} w={252} h={146} label="Execution Worker" />
      <DiagramBox
        x={462}
        y={200}
        w={224}
        h={48}
        title="worker.js · Dockerode"
        subtitle="mkdtemp · demuxStream · 5s kill"
      />
      <DiagramBox
        x={462}
        y={258}
        w={224}
        h={52}
        title="Isolated Sandbox"
        subtitle="6 runtimes · net=none · RO rootfs"
        detail="uid 65534 · CapDrop ALL · 64KB cap"
        accent
      />

      <DiagramBox
        x={20}
        y={240}
        w={164}
        h={62}
        title="Telemetry"
        subtitle="/metrics/prometheus"
        detail="JSON + text 0.0.4"
      />
      <DiagramBox
        x={218}
        y={240}
        w={194}
        h={62}
        title="MongoDB (Optional)"
        subtitle="ENABLE_MONGO=false"
        detail="ExecutionLog · Snippet"
        dashed
      />

      {/* Flows */}
      <path
        d="M 170 68 L 232 68"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#rce-arrow-accent)"
      />
      <EdgeLabel x={201} y={56} text="POST" />

      <path
        d="M 315 94 L 315 104"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#rce-arrow)"
      />
      <path
        d="M 315 158 L 315 168"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#rce-arrow)"
      />
      <path
        d="M 232 189 L 198 189 L 198 131 L 170 131"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.35"
        strokeDasharray="4 3"
        markerEnd="url(#rce-arrow-accent)"
      />
      <EdgeLabel x={200} y={160} text="SSE" />

      <path
        d="M 398 118 L 462 118"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#rce-arrow-accent)"
      />
      <EdgeLabel x={430} y={106} text="enqueue" />

      <path
        d="M 398 106 L 424 106 L 424 62 L 462 62"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        markerEnd="url(#rce-arrow)"
      />

      <path
        d="M 516 140 L 516 200"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.4"
        markerEnd="url(#rce-arrow-accent)"
      />
      <path
        d="M 633 140 L 633 200"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.3"
        strokeDasharray="3 3"
        markerEnd="url(#rce-arrow)"
      />
      <EdgeLabel x={633} y={165} text="cancel" />

      <path
        d="M 574 248 L 574 258"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.4"
        markerEnd="url(#rce-arrow-accent)"
      />

      <path
        d="M 272 210 L 272 226 L 102 226 L 102 240"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
        markerEnd="url(#rce-arrow)"
      />
      <path
        d="M 315 210 L 315 240"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
        markerEnd="url(#rce-arrow)"
      />
    </svg>
  );
}

function PlaydexArchitectureSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 330"
      className={className}
      role="img"
      aria-label="Playdex Bot verified system architecture diagram"
    >
      <ArrowDefs prefix="pdx" />

      <GroupFrame x={20} y={24} w={178} h={172} label="Clients" />
      <DiagramBox
        x={34}
        y={48}
        w={150}
        h={58}
        title="React 18 Dashboard"
        subtitle="Zustand · React Query"
        detail="17 ECharts · Howler.js"
      />
      <DiagramBox
        x={34}
        y={122}
        w={150}
        h={58}
        title="Discord.js v14 Bot"
        subtitle="91 slash commands"
        detail="62 command modules"
      />

      <GroupFrame x={238} y={24} w={214} h={172} label="Backend Service" />
      <DiagramBox
        x={252}
        y={48}
        w={186}
        h={52}
        title="Auth & Guild Guard"
        subtitle="Passport OAuth2 · JWT"
        detail="RBAC · x-guild-id"
      />
      <DiagramBox
        x={252}
        y={114}
        w={186}
        h={66}
        title="Express REST API"
        subtitle="179 endpoints · 14 routers"
        detail="serverless-http handler"
        accent
      />

      <GroupFrame x={492} y={24} w={208} h={172} label="Data & Cache" />
      <DiagramBox
        x={506}
        y={48}
        w={180}
        h={60}
        title="MongoDB Atlas"
        subtitle="23 Mongoose models"
        detail="connect-mongo sessions"
        accent
      />
      <DiagramBox
        x={506}
        y={122}
        w={180}
        h={58}
        title="Redis (ioredis)"
        subtitle="read cache · 24h TTL"
        detail="cache warmer (conc: 30)"
      />

      <GroupFrame x={20} y={222} w={680} h={84} label="External APIs & Sync" />
      <DiagramBox
        x={34}
        y={246}
        w={196}
        h={46}
        title="Discord API / OAuth2"
        subtitle="NodeCache (10–30m TTL)"
      />
      <DiagramBox
        x={252}
        y={246}
        w={196}
        h={46}
        title="PokéAPI"
        subtitle="moves + exponential backoff"
      />
      <DiagramBox
        x={470}
        y={246}
        w={216}
        h={46}
        title="Pokémon TCG API"
        subtitle="in-memory limiter + Redis"
      />

      {/* Arrows */}
      <path
        d="M 184 74 L 252 74"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#pdx-arrow-accent)"
      />
      <EdgeLabel x={218} y={62} text="60s poll" />

      <path
        d="M 184 150 L 252 150"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#pdx-arrow-accent)"
      />
      <EdgeLabel x={218} y={138} text="20s poll" />

      <path
        d="M 345 100 L 345 114"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#pdx-arrow)"
      />

      <path
        d="M 438 134 L 470 134 L 470 78 L 506 78"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.45"
        markerEnd="url(#pdx-arrow-accent)"
      />
      <path
        d="M 438 152 L 506 152"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#pdx-arrow)"
      />

      <path
        d="M 109 180 L 109 246"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        markerEnd="url(#pdx-arrow)"
      />
      <path
        d="M 345 180 L 345 246"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        markerEnd="url(#pdx-arrow)"
      />
      <path
        d="M 596 180 L 596 246"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        markerEnd="url(#pdx-arrow)"
      />
    </svg>
  );
}

function PlaydexSchemaSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 310"
      className={className}
      role="img"
      aria-label="Playdex Bot core MongoDB data model diagram"
    >
      <ArrowDefs prefix="sch" />

      <DiagramBox
        x={24}
        y={28}
        w={190}
        h={58}
        title="ServerSettings"
        subtitle="PK: guildId (unique)"
        detail="log/poke channels"
      />
      <DiagramBox
        x={265}
        y={28}
        w={190}
        h={66}
        title="User"
        subtitle="{ discordId, guildId }"
        detail="role · inventory · buffs"
        accent
      />
      <DiagramBox
        x={506}
        y={28}
        w={190}
        h={66}
        title="Wallet"
        subtitle="{ user, guildId }"
        detail="guild-scoped balance"
        accent
      />

      <DiagramBox
        x={24}
        y={132}
        w={190}
        h={60}
        title="Bet"
        subtitle="guildId · status"
        detail="closingTime · options"
      />
      <DiagramBox
        x={265}
        y={132}
        w={190}
        h={60}
        title="PlacedBet"
        subtitle="MongoDB transaction"
        detail="betId · user · stake"
        accent
      />
      <DiagramBox
        x={506}
        y={132}
        w={190}
        h={60}
        title="Transaction"
        subtitle="26 ledger enum types"
        detail="wallet · delta · meta"
      />

      <DiagramBox
        x={24}
        y={224}
        w={206}
        h={58}
        title="Casino & Duels"
        subtitle="Blackjack · Jackpot · Duel"
      />
      <DiagramBox
        x={257}
        y={224}
        w={206}
        h={58}
        title="Pokémon & TCG"
        subtitle="Pokemon · BattleSession · Card"
      />
      <DiagramBox
        x={490}
        y={224}
        w={206}
        h={58}
        title="CS2 & Trading"
        subtitle="CS2Skin · Inventory · Trade"
      />

      {/* Relations */}
      <path
        d="M 214 58 L 265 58"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#sch-arrow)"
      />
      <EdgeLabel x={239} y={46} text="1:N" />

      <path
        d="M 455 58 L 506 58"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.45"
        markerEnd="url(#sch-arrow-accent)"
      />
      <EdgeLabel x={480} y={46} text="1:1" />

      <path
        d="M 601 94 L 601 132"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.4"
        markerEnd="url(#sch-arrow-accent)"
      />
      <EdgeLabel x={622} y={113} text="1:N" />

      <path
        d="M 214 162 L 265 162"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#sch-arrow)"
      />
      <EdgeLabel x={239} y={150} text="1:N" />

      <path
        d="M 360 94 L 360 132"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.3"
        markerEnd="url(#sch-arrow)"
      />
      <path
        d="M 455 162 L 506 162"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.3"
        strokeDasharray="3 3"
        markerEnd="url(#sch-arrow-accent)"
      />

      <path
        d="M 360 192 L 360 224"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <path
        d="M 127 210 L 593 210"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
      />
      <path
        d="M 127 210 L 127 224"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        markerEnd="url(#sch-arrow)"
      />
      <path
        d="M 593 210 L 593 224"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        markerEnd="url(#sch-arrow)"
      />

      <text
        x="360"
        y="299"
        textAnchor="middle"
        fill="var(--text-secondary)"
        fontFamily={FONT_MONO}
        fontSize={9}
      >
        Representative subset of 23 Mongoose models · all user economy records scoped by guildId
      </text>
    </svg>
  );
}

function BestiesPeekArchitectureSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 270"
      className={className}
      role="img"
      aria-label="BestiesPeek ingestion and caching architecture diagram"
    >
      <ArrowDefs prefix="bst" />

      <GroupFrame x={20} y={24} w={168} h={218} label="External APIs" />
      <DiagramBox
        x={34}
        y={56}
        w={140}
        h={66}
        title="Twitch Helix"
        subtitle="/streams · /users"
        detail="40 configured logins"
      />
      <DiagramBox
        x={34}
        y={150}
        w={140}
        h={66}
        title="YouTube Data v3"
        subtitle="search · videos"
        detail="2 channels · 10 vids"
      />

      <GroupFrame x={224} y={24} w={206} h={218} label="Node / Express" />
      <DiagramBox
        x={238}
        y={56}
        w={178}
        h={66}
        title="node-cron Jobs"
        subtitle="*/2 * * * *"
        detail="NodeCache 180s (~4m eff.)"
        accent
      />
      <DiagramBox
        x={238}
        y={150}
        w={178}
        h={66}
        title="REST API (/api/v1)"
        subtitle="3 routes + limiter"
        detail="YT guard: 100 req / 60s"
        accent
      />

      <GroupFrame x={464} y={24} w={122} h={218} label="Storage" />
      <DiagramBox
        x={476}
        y={56}
        w={98}
        h={66}
        title="MongoDB"
        subtitle="Streamer"
        detail="YoutubeVideos"
      />
      <DiagramBox
        x={476}
        y={150}
        w={98}
        h={66}
        title="Redis v4"
        subtitle="profiles: 180s"
        detail="YT: 30m / 2h"
        accent
      />

      <DiagramBox
        x={608}
        y={86}
        w={94}
        h={98}
        title="React 18"
        subtitle="Tailwind"
        detail="Dark Mode"
      />

      <path
        d="M 174 88 L 238 88"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.45"
        markerEnd="url(#bst-arrow-accent)"
      />
      <path
        d="M 174 182 L 238 182"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#bst-arrow)"
      />
      <path
        d="M 416 88 L 476 88"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.35"
        markerEnd="url(#bst-arrow)"
      />
      <path
        d="M 416 182 L 476 182"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.45"
        markerEnd="url(#bst-arrow-accent)"
      />
      <path
        d="M 416 162 L 446 162 L 446 106 L 476 106"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.15"
        strokeDasharray="3 3"
        markerEnd="url(#bst-arrow)"
      />
      <path
        d="M 574 106 L 594 106 L 594 126 L 608 126"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.25"
        markerEnd="url(#bst-arrow)"
      />
      <path
        d="M 574 182 L 594 182 L 594 148 L 608 148"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.4"
        markerEnd="url(#bst-arrow-accent)"
      />
      <text
        x="360"
        y="260"
        textAnchor="middle"
        fill="var(--text-secondary)"
        fontFamily={FONT_MONO}
        fontSize={8.75}
      >
        IST-aware Redis TTL: 30m during 14:00–02:00 IST peak · 2h off-peak
      </text>
    </svg>
  );
}

function MiscritsPipelineSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 720 240"
      className={className}
      role="img"
      aria-label="Background window vision and EV decision pipeline diagram"
    >
      <ArrowDefs prefix="msc" />

      <DiagramBox
        x={22}
        y={42}
        w={150}
        h={82}
        title="Win32 Capture"
        subtitle="PrintWindow (BG)"
        detail="DPI v2 · GDI cleanup"
      />
      <DiagramBox
        x={198}
        y={42}
        w={164}
        h={82}
        title="OpenCV + OCR"
        subtitle="sub-crop + color diff"
        detail="3-pass Tesseract 5"
        accent
      />
      <DiagramBox
        x={388}
        y={42}
        w={156}
        h={82}
        title="EV Decision Math"
        subtitle="Gaussian erfc KO"
        detail="EV(act) vs next turn"
        accent
      />
      <DiagramBox
        x={570}
        y={42}
        w={128}
        h={82}
        title="Win32 Input"
        subtitle="PostMessage"
        detail="no focus steal"
      />

      <DiagramBox
        x={140}
        y={156}
        w={210}
        h={58}
        title="Tkinter Control Panel"
        subtitle="queue.Queue · F7/F8 · overlays"
      />
      <DiagramBox
        x={390}
        y={156}
        w={210}
        h={58}
        title="BotConfig (Dataclass)"
        subtitle="atomic tmp + os.replace JSON"
      />

      <path
        d="M 172 82 L 198 82"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#msc-arrow-accent)"
      />
      <path
        d="M 362 82 L 388 82"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#msc-arrow-accent)"
      />
      <path
        d="M 544 82 L 570 82"
        fill="none"
        stroke="var(--diagram-accent-stroke)"
        strokeWidth="1.5"
        markerEnd="url(#msc-arrow-accent)"
      />
      <path
        d="M 280 124 L 245 156"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.25"
        strokeDasharray="3 3"
        markerEnd="url(#msc-arrow)"
      />
      <path
        d="M 466 124 L 495 156"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.25"
        strokeDasharray="3 3"
        markerEnd="url(#msc-arrow)"
      />
      <path
        d="M 350 185 L 390 185"
        fill="none"
        stroke="var(--diagram-line)"
        strokeWidth="1.2"
        markerEnd="url(#msc-arrow)"
      />
    </svg>
  );
}

export function ArchitectureDiagram({ id, className = 'h-auto w-full' }: ArchitectureDiagramProps) {
  switch (id) {
    case 'rce-architecture':
      return <RceArchitectureSvg className={className} />;
    case 'playdex-architecture':
      return <PlaydexArchitectureSvg className={className} />;
    case 'playdex-schema':
      return <PlaydexSchemaSvg className={className} />;
    case 'bestiespeek-architecture':
      return <BestiesPeekArchitectureSvg className={className} />;
    case 'miscrits-pipeline':
      return <MiscritsPipelineSvg className={className} />;
  }
}
