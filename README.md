Needs Node.js 24 or newer.

Terminal 1: cd server, then npm install, then npm run dev
Terminal 2: cd client, then npm install, then npm run dev
Open the address Vite prints (usually http://localhost:5173).

Edit your details in client/src/data.js and About.jsx.
Messages and feedback are stored in server/portfolio.db. To approve feedback, set approved to 1 (for example with DB Browser for SQLite).
Anti-spam protection is not included; add rate limiting before going online.
