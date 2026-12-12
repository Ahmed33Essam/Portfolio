export const PROFILE = {
  name: 'Ahmed Essam Mohamed',
  email: 'mr.timekeeper33@gmail.com',
  phone: '01116047578',
  location: 'Minya, Egypt',
  timezone: 'Africa/Cairo',
  github: 'https://github.com/Ahmed33Essam',
  linkedin: 'https://www.linkedin.com/in/ahmed-essam-861771233',
};

export const SKILLS_MARQUEE = [
  'C#',
  'ASP.NET MVC',
  'ASP.NET Web API',
  'ASP.NET Core',
  'Entity Framework Core',
  'LINQ',
  'ADO.NET',
  'SQL Server',
  'SignalR',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Mongoose',
  'REST APIs',
  'JWT',
  'WinForms',
  'Clean Architecture',
  'Microservices',
  'AutoMapper',
  'MediatR',
  'Hangfire',
  'JwtBearer',
  'Identity',
  'Blazor',
  'MudBlazor',
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Vite',
  'Tailwind CSS',
  'Supabase',
  'Bootstrap',
  'jQuery',
  'Figma',
  'Photoshop',
  'Illustrator',
  'OOP',
  'SOLID',
  'Design Patterns',
  'Clean Code',
  'Async/Await',
  'Multithreading',
  'Git & GitHub',
  'C',
  'C++',
  'Java',
  'Python',
  'XML',
  'JSON',
];

/** Skills that get a featured chip in the marquee. */
export const FEATURED_SKILLS = ['Node.js', 'React'];

export const PROJECTS = [
  {
    id: 'default-erp',
    index: '01',
    title: 'DEFAULT ERP',
    tag: 'Node.js + MongoDB + React · 2026',
    subtitle: 'Bilingual Inventory & Accounting System',
    summary:
      'Built a bilingual inventory and accounting system for real trading work: stock across warehouses, purchasing and sales with returns, cashboxes, collections, reports, and an audit log on every change.',
    brief:
      'Replace spreadsheets with one system a trading company can run on: stock in and out of warehouses, purchasing and sales with returns, cash and collections, and reports that add up, in Arabic and English.',
    approach:
      'Built a Node.js and Express API over MongoDB with JWT auth and a permission layer checked per role on every route, then a React and Vite front end that mirrors the same rules, with full right-to-left Arabic layouts alongside the English ones.',
    highlights: [
      'English and Arabic UI with full RTL layouts',
      'Per-role permissions for admin, manager, accountant, sales, warehouse, viewer and controller',
      'Sales invoices, returns, proformas, purchasing, warehouse transfers, opening stock, collections, expenses and reports',
      'Audit log on every change, plus an embeddings-based assistant for asking questions about the data',
      'Private codebase, walkthrough on request',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'React', 'Vite', 'REST APIs'],
    link: null,
    theme: { bg: '#080d1a', accent: '#0022ff', soft: '#4ade80', fg: '#ffffff', kind: 'erp' },
  },
  {
    id: 'shift',
    index: '02',
    title: 'Shift',
    tag: 'JavaScript + Supabase · 2026',
    subtitle: 'Arabic-First Nursing Staffing Platform',
    summary:
      'Shipped a live Arabic-first platform that connects nurses with hospitals: profiles with certificates, job posts, applications, notifications, and a dashboard for each side.',
    brief:
      'Give nurses one place to find shifts and give hospitals one place to post them, in Arabic, on a phone, without paperwork.',
    approach:
      'Built a right-to-left single-page app on Supabase for auth, data and file storage, with separate nurse and facility dashboards, in-app notifications, dark mode, and client-side image resizing before upload so certificate photos stay small.',
    highlights: [
      'Live at shift-nine-blue.vercel.app',
      'Arabic-first RTL interface with dark mode',
      'Separate nurse and facility dashboards with job posts, applications and withdrawal',
      'Supabase auth, database and storage for certificates and avatars',
      'Client-side image resizing before upload',
    ],
    stack: ['JavaScript', 'Supabase', 'Auth', 'Storage', 'RTL UI', 'Vercel'],
    link: { label: 'Visit live site', url: 'https://shift-nine-blue.vercel.app' },
    theme: { bg: '#06161a', accent: '#14b8a6', soft: '#5eead4', fg: '#ffffff', kind: 'rtl' },
  },
  {
    id: 'eduquest-fullstack',
    index: '03',
    title: 'EDUQuest',
    tag: 'Blazor WebAssembly + ASP.NET Core · 2025',
    subtitle: 'Full-Stack Educational Platform',
    summary:
      'Built a full-featured e-learning platform with role-based access, course creation, file/video uploads, quizzes, and lesson-based navigation.',
    brief:
      'Build a complete e-learning platform enabling instructors to author rich courses and students to learn through structured lessons, video uploads, and interactive quizzes.',
    approach:
      'Implemented a clean layered architecture with ASP.NET Core, Entity Framework Core, and a responsive Blazor WebAssembly front end powered by MudBlazor and role-based access control.',
    highlights: [
      'Role-based access for Students, Instructors, and Admins',
      'Course creation, file & video uploads, quizzes, and lesson-based navigation',
      'Clean layered architecture with EF Core & responsive MudBlazor UI',
    ],
    stack: ['C#', 'ASP.NET Core', 'Blazor WebAssembly', 'EF Core', 'MudBlazor', 'SQL Server'],
    link: { label: 'GitHub & Video Demo', url: 'https://github.com/Ahmed33Essam/EDUQuest_Full_Project' },
    theme: { bg: '#0c1226', accent: '#0022ff', soft: '#5a6eff', fg: '#ffffff', kind: 'lms' },
  },
  {
    id: 'eduquest-uiux',
    index: '04',
    title: 'EDUQuest UI/UX',
    tag: 'Figma UI/UX Design · 2025',
    subtitle: 'Interactive Product Design & Prototypes',
    summary:
      'Designed a modern educational platform UI in Figma with interactive prototypes for authentication, course browsing, and progress tracking.',
    brief:
      'Design a clear, accessible, and intuitive interface system for both students and instructors before engineering the full-stack EDUQuest platform.',
    approach:
      'Created responsive layouts and clickable Figma prototypes covering authentication flows, course discovery, lesson navigation, and progress tracking.',
    highlights: [
      'Interactive Figma prototypes for auth, browsing, and progress tracking',
      'Responsive layouts tuned for accessibility and intuitive UX',
      'Unified design system supporting student and instructor dashboards',
    ],
    stack: ['Figma', 'Interactive Prototypes', 'UI/UX', 'Responsive Design', 'Accessibility'],
    link: { label: 'Watch Prototype Video', url: 'https://drive.google.com/file/d/1OBKJkR2_hdqp3PLSXNn2g77ZyAFGfm5V/view' },
    theme: { bg: '#f5f5f5', accent: '#0022ff', soft: '#686868', fg: '#111111', kind: 'figma' },
  },
  {
    id: 'chat-signalr',
    index: '05',
    title: 'ChatWithSignalR',
    tag: 'ASP.NET Core SignalR + Blazor · 2025',
    subtitle: 'Real-Time Chat with Presence',
    summary:
      'Built a real-time chat service on ASP.NET Core SignalR with a typed client contract, live presence, and direct message routing, consumed by a Blazor WebAssembly client.',
    brief:
      'Deliver messages between connected users the moment they are sent and keep an accurate list of who is online, without polling the server.',
    approach:
      'Implemented a typed hub against a shared client contract, a thread-safe connection registry keyed by connection id, and presence broadcasts on connect and disconnect, split into hub, contracts and client projects in one solution.',
    highlights: [
      'Typed SignalR hub driven by a shared client interface',
      'Thread-safe connection registry with live presence updates',
      'Direct message forwarding between connected users',
      'Blazor WebAssembly client in the same solution',
    ],
    stack: ['C#', 'ASP.NET Core', 'SignalR', 'Blazor WebAssembly', 'Real-Time Messaging'],
    link: { label: 'View on GitHub', url: 'https://github.com/Ahmed33Essam/ChatWithSignalR' },
    theme: { bg: '#101014', accent: '#0022ff', soft: '#a78bfa', fg: '#ffffff', kind: 'realtime' },
  },
  {
    id: 'company-api',
    index: '06',
    title: 'Company API',
    tag: 'ASP.NET Core Web API · 2024',
    subtitle: 'Clean Architecture RESTful Service',
    summary:
      'Built a RESTful API in ASP.NET Core for managing products and departments with full CRUD, validation, and controller-based routing.',
    brief:
      'Engineer a clean, maintainable REST API for managing company products and departments with strict separation of concerns.',
    approach:
      'Applied Clean Architecture using explicit DTOs, service interfaces, repository abstractions, validation, and Entity Framework Core.',
    highlights: [
      'Full CRUD operations for products and departments with validation',
      'Controller-based routing with clean DTO mapping',
      'Scalable Repository + Service architecture over Entity Framework Core',
    ],
    stack: ['C#', 'ASP.NET Core Web API', 'Clean Architecture', 'DTOs', 'Repositories', 'EF Core'],
    link: null,
    theme: { bg: '#141414', accent: '#0022ff', soft: '#4ade80', fg: '#ffffff', kind: 'api' },
  },
  {
    id: 'iti-management',
    index: '07',
    title: 'ITI Management',
    tag: 'ASP.NET MVC + SQL Server · 2024',
    subtitle: 'Educational Management System',
    summary:
      'Designed and built an MVC-based educational management system using C# and SQL Server with role-based access for Admins, Instructors, and Trainees.',
    brief:
      'Streamline multi-role academic operations across departments, courses, tracks, and trainee cohorts in a structured web portal.',
    approach:
      'Built an ASP.NET MVC application backed by SQL Server stored procedures and views for efficient relational queries and role-gated workflows.',
    highlights: [
      'Role-based access for Admins, Instructors, and Trainees',
      'Dynamic management of departments, courses, tracks, and students',
      'SQL Server stored procedures and views for efficient data handling',
    ],
    stack: ['C#', 'ASP.NET MVC', 'SQL Server', 'Stored Procedures', 'Views', 'Bootstrap'],
    link: null,
    theme: { bg: '#101828', accent: '#5a6eff', soft: '#94a3b8', fg: '#ffffff', kind: 'mvc' },
  },
  {
    id: 'password-manager',
    index: '08',
    title: 'Password Manager',
    tag: 'C# Console · AES Security · 2023',
    subtitle: 'Encrypted Credential Vault',
    summary:
      'Developed a secure password manager in C# with user registration, login, and AES-encrypted credential storage.',
    brief:
      'Store user credentials safely behind a master password with strong symmetric encryption in a clean console interface.',
    approach:
      'Implemented registration, login verification, and AES-encrypted credential persistence using modular, maintainable C# code.',
    highlights: [
      'User registration & login protected by a master password',
      'AES-encrypted storage for credential confidentiality',
      'Modular, clean C# console architecture',
    ],
    stack: ['C#', '.NET', 'AES Encryption', 'OOP', 'Clean Code'],
    link: null,
    theme: { bg: '#0b1015', accent: '#4ade80', soft: '#5a6eff', fg: '#ffffff', kind: 'vault' },
  },
  {
    id: 'simple-compiler',
    index: '09',
    title: 'Simple Compiler',
    tag: 'Python · Lexer & Parser · 2023',
    subtitle: 'Custom Language Compiler Front-End',
    summary:
      'Built a basic compiler in Python with lexical analysis, parsing, and error handling for a custom language.',
    brief:
      'Implement lexical tokenization, grammar parsing, and syntax error reporting for a custom programming language.',
    approach:
      'Designed a regex-based tokenizer paired with a recursive descent parser and modular grammar rules for future language extensions.',
    highlights: [
      'Regex-based lexical analysis producing typed token streams',
      'Recursive descent parser enforcing custom grammar rules',
      'Descriptive syntax error handling and extensible design',
    ],
    stack: ['Python', 'Regex Lexer', 'Recursive Descent', 'Grammar Rules', 'Algorithms'],
    link: null,
    theme: { bg: '#16141c', accent: '#5a6eff', soft: '#f59e0b', fg: '#ffffff', kind: 'compiler' },
  },
  {
    id: 'slot-next',
    index: '10',
    title: 'Your project.',
    tag: 'Could be next · Let’s talk',
    subtitle: 'Start a conversation',
    summary: 'Looking for a dedicated Back-End (.NET & Node.js) or Full-Stack developer? Let’s build something reliable together.',
    slot: true,
    stack: [],
    link: null,
  },
];

/**
 * Generates a crisp 1600x1000 canvas preview artwork for each project so the
 * Three.js 3D Work Orbit cylinder and fallback grid render real architectural UI cards.
 */
export function renderProjectCardCanvas(project) {
  const c = document.createElement('canvas');
  c.width = 1600;
  c.height = 1000;
  const ctx = c.getContext('2d');

  if (project.slot) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.setLineDash([18, 14]);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#0022ff';
    ctx.strokeRect(42, 42, c.width - 84, c.height - 84);
    ctx.setLineDash([]);
    ctx.fillStyle = '#0022ff';
    ctx.beginPath();
    ctx.arc(c.width / 2, 355, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(c.width / 2 - 28, 355);
    ctx.lineTo(c.width / 2 + 28, 355);
    ctx.moveTo(c.width / 2, 327);
    ctx.lineTo(c.width / 2, 383);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '500 100px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.fillStyle = '#111111';
    ctx.fillText('Your project.', c.width / 2, 595);
    ctx.fillStyle = '#686868';
    ctx.fillText('Could be next.', c.width / 2, 705);
    return c;
  }

  const { bg, accent, soft, fg, kind } = project.theme;
  const isLight = bg === '#ffffff' || bg === '#f5f5f5';

  // Background + subtle dot grid
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.fillStyle = isLight ? 'rgba(17,17,17,0.08)' : 'rgba(255,255,255,0.06)';
  for (let y = 24; y < c.height; y += 36) {
    for (let x = 24; x < c.width; x += 36) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Glow accent
  const grad = ctx.createRadialGradient(1320, 180, 40, 1320, 180, 720);
  grad.addColorStop(0, isLight ? 'rgba(0, 34, 255, 0.14)' : 'rgba(0, 34, 255, 0.34)');
  grad.addColorStop(1, 'transparent');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Top chrome bar
  ctx.fillStyle = isLight ? 'rgba(17,17,17,0.06)' : 'rgba(255,255,255,0.06)';
  ctx.fillRect(72, 68, c.width - 144, 68);
  ['#ff5f57', '#febc2e', '#28c840'].forEach((dot, i) => {
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(118 + i * 30, 102, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = isLight ? '#686868' : '#a3a3a3';
  ctx.font = '500 24px "Space Grotesk", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${project.index} // ${project.tag.toUpperCase()}`, c.width - 110, 110);

  // Left editorial info
  ctx.textAlign = 'left';
  ctx.fillStyle = accent;
  ctx.font = '600 26px "Space Grotesk", sans-serif';
  ctx.fillText(project.subtitle.toUpperCase(), 88, 255);

  ctx.fillStyle = fg;
  let titleSize = 104;
  ctx.font = `600 ${titleSize}px "Space Grotesk", sans-serif`;
  while (titleSize > 58 && ctx.measureText(project.title).width > 740) {
    titleSize -= 6;
    ctx.font = `600 ${titleSize}px "Space Grotesk", sans-serif`;
  }
  ctx.fillText(project.title, 84, 368);

  // Schematic visual widget on right half
  const wx = 860;
  const wy = 220;
  const ww = 640;
  const wh = 540;
  ctx.fillStyle = isLight ? '#ffffff' : '#1b1b20';
  ctx.strokeStyle = isLight ? 'rgba(17,17,17,0.14)' : 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(wx, wy, ww, wh, 28);
  ctx.fill();
  ctx.stroke();

  if (kind === 'lms' || kind === 'mvc') {
    // Course cards & sidebar
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(wx + 36, wy + 40, 160, 460, 16);
    ctx.fill();
    for (let r = 0; r < 3; r++) {
      ctx.fillStyle = isLight ? '#f0f0f0' : '#26262e';
      ctx.beginPath();
      ctx.roundRect(wx + 228, wy + 40 + r * 160, 376, 134, 16);
      ctx.fill();
      ctx.fillStyle = soft;
      ctx.fillRect(wx + 260, wy + 78 + r * 160, 210, 16);
      ctx.fillStyle = isLight ? '#888' : '#777';
      ctx.fillRect(wx + 260, wy + 114 + r * 160, 290, 12);
    }
  } else if (kind === 'figma') {
    // Wireframe artboards
    for (let k = 0; k < 3; k++) {
      ctx.strokeStyle = k === 1 ? accent : 'rgba(17,17,17,0.22)';
      ctx.lineWidth = k === 1 ? 4 : 2;
      ctx.beginPath();
      ctx.roundRect(wx + 42 + k * 192, wy + 68, 170, 390, 20);
      ctx.stroke();
      ctx.fillStyle = k === 1 ? accent : 'rgba(17,17,17,0.08)';
      ctx.fillRect(wx + 66 + k * 192, wy + 110, 122, 90);
      ctx.fillRect(wx + 66 + k * 192, wy + 225, 122, 16);
      ctx.fillRect(wx + 66 + k * 192, wy + 258, 90, 14);
    }
  } else if (kind === 'api' || kind === 'vault' || kind === 'compiler') {
    // Code / endpoint blocks
    const lines = kind === 'api'
      ? ['GET    /api/v1/products', 'POST   /api/v1/products', 'GET    /api/v1/departments', 'PUT    /api/v1/departments/{id}', '200 OK · Clean Architecture DTO']
      : kind === 'vault'
      ? ['[MASTER_KEY]  VERIFIED', 'CIPHER        AES-256-CBC', 'VAULT_ENTRIES ENCRYPTED', 'STATUS        LOCKED / SAFE', 'AUTH          HASH + SALT']
      : ['LEXER    ->  TOKEN_STREAM', 'PARSER   ->  RECURSIVE_DESCENT', 'GRAMMAR  ->  AST_VERIFIED', 'ERRORS   ->  0 SYNTAX_FAULTS', 'TARGET   ->  PYTHON_MODULAR'];
    ctx.font = '500 24px monospace';
    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? accent : isLight ? '#222' : '#d4d4d8';
      ctx.fillText(line, wx + 48, wy + 110 + idx * 82);
      ctx.fillStyle = isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(wx + 48, wy + 132 + idx * 82, 540, 2);
    });
  } else if (kind === 'erp') {
    // Sidebar, KPI tiles and an invoice ledger
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(wx + 36, wy + 40, 92, 460, 16);
    ctx.fill();
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.42)';
      ctx.beginPath();
      ctx.roundRect(wx + 58, wy + 74 + i * 58, 48, 12, 6);
      ctx.fill();
    }

    ctx.fillStyle = isLight ? 'rgba(17,17,17,0.06)' : 'rgba(255,255,255,0.1)';
    ctx.beginPath();
    ctx.roundRect(wx + ww - 214, wy + 478, 178, 44, 22);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(wx + ww - 210, wy + 482, 84, 36, 18);
    ctx.fill();
    ctx.font = '600 22px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.fillText('EN', wx + ww - 168, wy + 507);
    ctx.fillStyle = isLight ? '#686868' : '#9aa0a6';
    ctx.fillText('AR', wx + ww - 76, wy + 507);
    ctx.textAlign = 'left';

    [['STOCK', '128'], ['CASH', '24'], ['AUDIT', 'ON']].forEach(([label, value], i) => {
      const kx = wx + 156 + i * 152;
      ctx.fillStyle = isLight ? '#f2f2f2' : '#22222a';
      ctx.beginPath();
      ctx.roundRect(kx, wy + 40, 136, 100, 14);
      ctx.fill();
      ctx.fillStyle = soft;
      ctx.font = '600 18px "Space Grotesk", sans-serif';
      ctx.fillText(label, kx + 16, wy + 72);
      ctx.fillStyle = fg;
      ctx.font = '600 34px "Space Grotesk", sans-serif';
      ctx.fillText(value, kx + 16, wy + 114);
    });

    ['INV-1042  PAID', 'INV-1043  RETURN', 'PO-0331  OPEN', 'TRF-W2-W1  DONE', 'RCPT-0088  PAID'].forEach((line, i) => {
      const ry = wy + 176 + i * 62;
      ctx.fillStyle = isLight ? '#f7f7f7' : 'rgba(255,255,255,0.06)';
      ctx.beginPath();
      ctx.roundRect(wx + 156, ry, 448, 48, 12);
      ctx.fill();
      ctx.fillStyle = i === 1 ? '#f59e0b' : fg;
      ctx.font = '500 21px monospace';
      ctx.fillText(line, wx + 172, ry + 32);
      ctx.fillStyle = i === 1 ? '#f59e0b' : accent;
      ctx.beginPath();
      ctx.arc(wx + 582, ry + 24, 7, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (kind === 'rtl') {
    // Mirrored right-to-left layout with a live badge
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(wx + 36, wy + 40, ww - 72, 62, 14);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i === 0 ? '#ffffff' : 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.roundRect(wx + ww - 104 - i * 84, wy + 60, 64, 12, 6);
      ctx.fill();
    }
    for (let i = 0; i < 2; i++) {
      const cx = wx + ww - 72 - 268 - i * 284;
      ctx.fillStyle = isLight ? '#f4f4f4' : '#20242b';
      ctx.beginPath();
      ctx.roundRect(cx, wy + 140, 268, 250, 18);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(cx + 24, wy + 168, 96, 96, 12);
      ctx.fill();
      ctx.fillStyle = soft;
      ctx.fillRect(cx + 24, wy + 288, 180, 14);
      ctx.fillStyle = isLight ? 'rgba(17,17,17,0.35)' : 'rgba(255,255,255,0.35)';
      ctx.fillRect(cx + 24, wy + 320, 210, 10);
      ctx.fillRect(cx + 24, wy + 344, 150, 10);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(cx + 148, wy + 356, 96, 26, 13);
      ctx.fill();
    }
    ctx.fillStyle = soft;
    ctx.beginPath();
    ctx.arc(wx + 84, wy + 448, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.font = '600 24px "Space Grotesk", sans-serif';
    ctx.fillText('LIVE  /  RTL  /  dir=rtl', wx + 106, wy + 457);
  } else if (kind === 'realtime') {
    // Hub with connected clients on message lanes
    const hx = wx + ww / 2;
    const hy = wy + 200;
    const nodes = [[wx + 130, wy + 120], [wx + ww - 130, wy + 120], [wx + 150, wy + 430], [wx + ww - 150, wy + 430]];
    ctx.strokeStyle = isLight ? 'rgba(17,17,17,0.16)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    nodes.forEach(([nx, ny]) => {
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(nx, ny);
      ctx.stroke();
    });
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.roundRect(hx - 100, hy - 54, 200, 108, 20);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 24px "Space Grotesk", sans-serif';
    ctx.fillText('SIGNALR HUB', hx, hy - 6);
    ctx.font = '500 17px monospace';
    ctx.fillText('IChatClient', hx, hy + 26);
    ctx.textAlign = 'left';
    nodes.forEach(([nx, ny], idx) => {
      ctx.fillStyle = isLight ? '#ffffff' : '#23232b';
      ctx.beginPath();
      ctx.roundRect(nx - 78, ny - 34, 156, 68, 14);
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = soft;
      ctx.beginPath();
      ctx.arc(nx - 50, ny, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.font = '500 19px monospace';
      ctx.fillText('conn_0' + (idx + 1), nx - 32, ny + 7);
    });
    ctx.fillStyle = fg;
    ctx.font = '600 22px "Space Grotesk", sans-serif';
    ctx.fillText('PRESENCE   4 ONLINE', wx + 48, wy + 500);
  } else {
    // 2D vector canvas
    ctx.strokeStyle = accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(wx + 80, wy + 90, 220, 220);
    ctx.beginPath();
    ctx.arc(wx + 410, wy + 310, 120, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = soft;
    ctx.beginPath();
    ctx.moveTo(wx + 120, wy + 420);
    ctx.lineTo(wx + 310, wy + 140);
    ctx.lineTo(wx + 510, wy + 420);
    ctx.closePath();
    ctx.stroke();
  }

  // Stack pills at bottom-left
  ctx.font = '500 26px "Space Grotesk", sans-serif';
  let px = 88;
  const py = 820;
  project.stack.slice(0, 4).forEach((tech) => {
    const tw = ctx.measureText(tech).width + 44;
    ctx.fillStyle = isLight ? 'rgba(17,17,17,0.06)' : 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.roundRect(px, py, tw, 54, 27);
    ctx.fill();
    ctx.fillStyle = fg;
    ctx.fillText(tech, px + 22, py + 36);
    px += tw + 14;
  });

  return c;
}
