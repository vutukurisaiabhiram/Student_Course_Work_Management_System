# Study Work Management System

A comprehensive web application for managing student courses, registration, timetables, grades, CGPA, internals, and attendance.

## 🚀 Live Demo

**Deployed on Vercel:** [https://student-course-work-management-syst-smoky.vercel.app](https://student-course-work-management-syst-smoky.vercel.app)

## Features

- 🔐 User Authentication (Login)
- 📚 Course Registration (Operating Systems, AIML, Networking, Java, Python, DBMS)
- 📅 Weekly Timetable View (Week & List views with grades and attendance)
- 📊 Grades Management with CGPA Calculation
- 📝 Internal Marks Tracking (Test 1, Test 2, Assignment, Project)
- ✅ Attendance Tracking with Percentage Calculation
- 🎨 Modern UI with Tailwind CSS
- 💾 Local Storage for data persistence

## Tech Stack

- React 18
- Vite
- React Router DOM
- Tailwind CSS

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Usage

1. **Login:** Use any email and password to login (authentication is simulated)
2. **Register Courses:** Navigate to Courses page and register for available courses:
   - Operating Systems (CS301)
   - Artificial Intelligence & Machine Learning (CS401)
   - Computer Networks (CS302)
   - Java Programming (CS201)
   - Python Programming (CS202)
   - Database Management Systems (CS303)
3. **View Timetable:** Check your weekly schedule with course details, grades, and attendance
4. **Manage Grades:** 
   - Assign grades (A+, A, B+, B, C+, C, D, F) for each course
   - View CGPA calculated automatically based on credits and grades
   - Add internal marks (Test 1, Test 2, Assignment, Project - 25 marks each)
5. **Track Attendance:** 
   - Record total classes and attended classes
   - View attendance percentage with color-coded status (Good/Warning/Critical)

## Project Structure

```
src/
├── components/          # Reusable components
│   └── Layout.jsx       # Main layout with navigation
├── context/             # React context providers
│   ├── AuthContext.jsx  # Authentication context
│   └── CourseContext.jsx # Course grades, internals, attendance context
├── pages/               # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── CourseRegistration.jsx
│   ├── Timetable.jsx
│   ├── Grades.jsx      # Grades and CGPA management
│   └── Attendance.jsx  # Attendance tracking
├── App.jsx              # Main app component with routing
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Commands

- `npm run dev` - Start development server (usually runs on http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Notes

- Data is stored in browser's localStorage
- Login accepts any email/password combination
- Course registrations, grades, internals, and attendance persist across sessions
- CGPA is calculated using the formula: (Σ(Grade Points × Credits)) / Total Credits
- Grade Points: A+ = 10, A = 9, B+ = 8, B = 7, C+ = 6, C = 5, D = 4, F = 0
- Internal marks: Test 1 (25), Test 2 (25), Assignment (25), Project (25) - Total 100 marks
- Attendance status: ≥75% = Good (Green), 60-74% = Warning (Yellow), <60% = Critical (Red)
