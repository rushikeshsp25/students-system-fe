# Student System Frontend

A React application for managing student information.

## Features

- View student list
- Add new students
- Student management interface

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will open at [http://localhost:4000](http://localhost:4000)

### Building for Production

Create a production build:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # React components
│   ├── StudentForm.js   # Form for adding/editing students
│   ├── StudentList.js   # List view of students
│   └── *.css           # Component styles
├── services/           # API services
│   └── api.js         # API communication
├── App.js             # Main application component
└── index.js           # Application entry point
```

## Technologies Used

- React 19.1.1
- React DOM 19.1.1
- CSS for styling