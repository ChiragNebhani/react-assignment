# React Dashboard Application

A React application with Google login and dashboard displaying data from multiple APIs with search and pagination features.

## Features

- Google SSO authentication using Firebase
- Dashboard with data from Profile and Credit Card APIs
- Search functionality to filter data
- Pagination with 10 records per page
- Responsive design

## Setup Instructions

### Prerequisites

- Node.js installed
- Google account for testing

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd react-assignment
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The app will run at `http://localhost:5173`

## Usage

### Login
- Open the application
- Click "Sign in with Google"
- Authenticate with your Google account
- You'll be redirected to the dashboard

### Dashboard
- View data from both APIs in a table
- Use the search box to filter records
- Navigate through pages using pagination controls
- Click your profile icon to logout

## Technology Stack

- React 18
- Vite
- React Router
- Firebase Authentication
- TailwindCSS
- Axios

## Project Structure

```
src/
├── components/
│   ├── Loader.jsx
│   └── Table.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx
├── services/
│   └── api.js
├── utils/
│   └── tableHelpers.js
├── firebase.config.js
└── App.jsx
```

## APIs Used

The dashboard integrates data from two endpoints:

**Profile API**
- URL: `https://7q3k6vhat1.execute-api.ap-south-1.amazonaws.com/dev/profile`
- Returns user profile data

**Credit Card API**
- URL: `https://7q3k6vhat1.execute-api.ap-south-1.amazonaws.com/dev/card/credit`
- Returns credit card information

Both APIs are called on dashboard load and the data is combined for display.

## Build

To create a production build:
```bash
npm run build
```

The build output will be in the `dist` folder.
