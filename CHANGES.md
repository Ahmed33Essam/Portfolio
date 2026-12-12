# What changed in this version

Projects: three added, one retired. The "Your project." card is still last.

Added
- 01 DEFAULT ERP: bilingual inventory and accounting system, Node.js + Express + MongoDB API, React + Vite front end, per-role permissions, invoices and returns, audit log. Private, so it has no link; the case study says the codebase is private and a walkthrough is available on request.
- 02 Shift: live Arabic-first nursing staffing platform on Supabase. Links to the live site.
- 05 ChatWithSignalR: ASP.NET Core SignalR real-time chat with a typed hub, presence and direct messaging, plus a Blazor WebAssembly client. Links to the repo.

Retired
- Graphical Object (WinForms shape drawing). The Graphical-object repo is still on GitHub; it just is not in the project ring any more.

Renumbered
- Every project index shifted to make room, so the counter now reads 01 / 10 and the slot card is 10.

Skills marquee: 39 to 50 chips. Added Node.js, Express.js, MongoDB, Mongoose, REST APIs, JWT, React, Vite, Tailwind CSS, Supabase, ASP.NET Core. Nothing was added that the repos do not show.

Card artwork: three new canvas kinds in `renderProjectCardCanvas`, in the same style as the existing ones.
- `erp`: sidebar, stock and cash tiles, invoice ledger, EN / AR toggle.
- `rtl`: mirrored right-to-left layout with a live badge.
- `realtime`: hub with connected clients on message lanes.

Other small changes
- Project titles now shrink to fit the card instead of running under the artwork box.
- A favicon was added, so the console has no 404 on load.
- The work section intro line and the static counter/caption in index.html were updated to match the new list.

To run: `npm start`, then open http://127.0.0.1:4173
