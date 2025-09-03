# Project Structure
project-root/
├── node_modules/          # Dependencies
├── public/               # Static assets
├── src/
│   ├── pages/
│   │   ├── Account.jsx   # Account settings page
│   │   ├── CreateAccount.jsx  # Account creation form
│   │   ├── Home.jsx      # Home page
│   │   └── Login.jsx     # Login page
│   ├── App.jsx           # Main application component with routing
│   └── main.jsx          # Application entry point
├── .gitignore           # Git ignore rules
├── eslint.config.js     # ESLint configuration
├── index.html           # HTML template
├── package-lock.json    # Dependency lock file
├── package.json         # Project dependencies and scripts
├── profile.jpeg         # Sample profile image
├── README.md           # Project documentation (this file)
└── vite.config.js      # Vite configuration


# Features
User Account Creation: Form with validation for creating new accounts
Login Functionality: Secure user authentication
Account Management: Profile viewing and editing capabilities
Responsive Design: Mobile-friendly interface
Success Notifications: Popup notifications for user actions

# Technologies Used
React 18
Vite (Build tool and dev server)
Tailwind CSS (Styling)
React Router (Navigation)
React Icons (Icon library)


# Installation
-> Clone the repository
-> Install dependencies:
      npm install
-> Start the development server:
      npm run dev
