Evently — Local Events Discovery App
A full-stack event discovery web app built with React, Firebase, and Tailwind CSS. Users can browse local events, filter by category or date, RSVP, like events, and create their own.
🔗 Live Demo: https://react-end-term-project-seven.vercel.app/

Features

🔍 Browse and search local events
🗂️ Filter by category and date
❤️ Like and RSVP to events
➕ Create your own events (authenticated users)
🔐 User authentication (Sign Up / Login) via Firebase Auth
📡 Real-time event updates via Firebase Firestore
📍 12 hardcoded local Puducherry events always visible to every visitor
📱 Fully responsive design


Tech Stack
TechnologyPurposeReact 19UI frameworkViteBuild tool & dev serverFirebase (Auth + Firestore)Authentication & real-time databaseTailwind CSSStylingReact Router DOM v7Client-side routing

Project Structure
my-app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/             # Images and static assets
│   ├── components/
│   │   ├── EventCard.jsx   # Reusable event card component
│   │   ├── Navbar.jsx      # Navigation bar
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   ├── AuthContext.jsx  # Firebase auth state
│   │   └── EventContext.jsx # Events state (Firebase + local)
│   ├── data/
│   │   └── localEvents.js  # 12 hardcoded local Puducherry events
│   ├── pages/
│   │   ├── Home.jsx         # Landing page with filters
│   │   ├── EventDetails.jsx # Single event view
│   │   ├── CreateEvent.jsx  # Create event form
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Profile.jsx
│   │   └── NotFound.jsx
│   ├── services/
│   │   └── firebase.js     # Firebase config & initialisation
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.cjs
└── vite.config.js

Getting Started
Prerequisites

Node.js v18 or higher
npm

Installation
bash# 1. Clone or extract the project
cd my-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
The app will be available at http://localhost:5173
Build for Production
bashnpm run build
Preview Production Build
bashnpm run preview

Deployment
This app is deployed on Vercel.
🔗 https://react-end-term-project-seven.vercel.app/
To deploy your own copy:

Push your project to a GitHub repository
Go to vercel.com and import the repository
Vercel will auto-detect Vite and configure the build settings
Click Deploy


Environment & Firebase Config
Firebase credentials are stored directly in src/services/firebase.js. The app uses:

Firebase Auth — Email/password authentication
Firebase Firestore — Real-time events database


Local Events
Even without any Firebase data, the app always displays 12 curated local events from Puducherry covering categories like Festival, Music, Tech, Wellness, Sports, Art, Cultural, Workshop, and Community. These are defined in src/data/localEvents.js and are automatically merged with any events created via Firebase.

Scripts
CommandDescriptionnpm run devStart development servernpm run buildBuild for productionnpm run previewPreview production buildnpm run lintRun ESLint
