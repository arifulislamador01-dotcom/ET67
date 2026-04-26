# 🛠️ Advanced Customization Guide - FPPI Educational Portal

**For Developers & Administrators**

---

## 📋 Table of Contents

1. [Data Customization](#data-customization)
2. [UI Customization](#ui-customization)
3. [Feature Extensions](#feature-extensions)
4. [Backend Integration](#backend-integration)
5. [Database Setup](#database-setup)
6. [Advanced Security](#advanced-security)
7. [Performance Optimization](#performance-optimization)
8. [Troubleshooting](#troubleshooting)

---

## 🔄 Data Customization

### Adding More Students

**Location:** `App.jsx` - Line ~100

```javascript
const students = [
  { id: 1, rollNo: '747155', name: 'MD. JUBORAJ HOSSEN', gpa: 3.42, semester: 7 },
  { id: 2, rollNo: '747157', name: 'TASFIQUR RAHMAN', gpa: 3.11, semester: 7 },
  // ... existing students
  
  // Add new student like this:
  { id: 37, rollNo: '747307', name: 'NEW STUDENT NAME', gpa: 3.50, semester: 7 },
  { id: 38, rollNo: '747308', name: 'ANOTHER STUDENT', gpa: 3.75, semester: 7 }
];
```

**Required Fields:**
- `id` - Unique number (37, 38, etc.)
- `rollNo` - Student ID (unique)
- `name` - Full name
- `gpa` - Grade Point (2.0 - 4.0)
- `semester` - Current semester (1-7)

### Bulk Import Students

```javascript
// Create a function to import from CSV
const importStudentsFromCSV = (csvData) => {
  const rows = csvData.split('\n');
  const students = rows.map((row, index) => {
    const [rollNo, name, gpa] = row.split(',');
    return {
      id: index + 1,
      rollNo: rollNo.trim(),
      name: name.trim(),
      gpa: parseFloat(gpa),
      semester: 7
    };
  });
  return students;
};
```

### Managing Subjects

**Location:** `App.jsx` - Line ~130

```javascript
const subjects = [
  {
    code: '25831',
    name: 'Business Communication',
    credits: 2,
    teacher: 'Sohel Molla',
    shortCode: 'SM'
  },
  // Add new subject:
  {
    code: '26999',
    name: 'NEW SUBJECT NAME',
    credits: 3,
    teacher: 'Teacher Name',
    shortCode: 'TS'
  }
];
```

### Managing Teachers

**Location:** In Teachers component (around line 1200)

```javascript
const teachers = [
  {
    name: 'Sohel Molla',
    code: 'SM',
    phone: '+880 1700000001',
    subject: 'Business Communication'
  },
  // Add new teacher:
  {
    name: 'New Teacher Name',
    code: 'NT',
    phone: '+880 17XXXXXXXX',
    subject: 'Subject Name'
  }
];
```

---

## 🎨 UI Customization

### Change Color Scheme

**File:** `tailwind.config.js`

```javascript
theme: {
  extend: {
    colors: {
      // Primary color (blue to something else)
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',  // Change this
        600: '#2563eb',  // And this
      },
      // Add custom colors
      'fppi-blue': '#0066cc',
      'fppi-green': '#00aa44',
    }
  }
}
```

### Change Button Styles

**In App.jsx**, find button styling and modify:

```javascript
// Before
className="bg-blue-500 text-white rounded-lg"

// After with custom style
className="bg-fppi-blue text-white rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105"
```

### Custom Logo

Replace the "FP" logo:

```javascript
// Find this in the component
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
  <span className="text-lg font-bold text-white">FP</span>
</div>

// Replace with image
<img src="/logo.png" alt="FPPI" className="w-10 h-10 rounded-lg" />
```

### Font Customization

**In index.css:**

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;600;700&display=swap');

body {
  font-family: 'YourFont', sans-serif;
}
```

### Theme Names & Terms

Change institution name:

```javascript
const translations = {
  bn: {
    appName: 'ফরিদপুর পলিটেকনিক ইনস্টিটিউট', // Change here
    tagline: 'শিক্ষার্থী পোর্টাল',
    // ... more translations
  },
  en: {
    appName: 'Faridpur Polytechnic Institute', // Change here
    tagline: 'Student Portal',
    // ... more translations
  }
}
```

---

## 🔌 Feature Extensions

### Add New Page

1. Create new page state:

```javascript
const [currentPage, setCurrentPage] = useState('dashboard');
```

2. Add navigation button:

```javascript
{ icon: BookOpen, label: 'New Page', page: 'newpage' }
```

3. Add content rendering:

```javascript
{currentPage === 'newpage' && (
  <div>
    {/* Your new page content */}
  </div>
)}
```

### Add Quiz Questions

Create a quiz data structure:

```javascript
const quizzes = [
  {
    id: 1,
    subject: 'Electrical Machines-II',
    question: 'What is the function of a transformer?',
    options: [
      'To store electrical energy',
      'To change voltage levels',
      'To convert AC to DC',
      'To measure current'
    ],
    correct: 1,
    difficulty: 'medium',
    explanation: 'Transformers are used to change voltage levels...'
  },
  // Add 1000+ questions
];

// Display quiz
const getQuizzes = (subjectCode) => {
  return quizzes.filter(q => q.subject === subjectCode);
};
```

### Add Video Links

```javascript
const videos = [
  {
    id: 1,
    subject: 'Electrical Machines-II',
    title: 'Introduction to Transformers',
    url: 'https://www.youtube.com/embed/VIDEO_ID',
    duration: 25,
    level: 'beginner'
  },
  {
    id: 2,
    subject: 'Electrical Machines-II',
    title: 'Transformer Equations',
    url: 'https://www.youtube.com/embed/VIDEO_ID',
    duration: 35,
    level: 'intermediate'
  }
];
```

### Add Notifications

```javascript
const [notifications, setNotifications] = useState([
  {
    id: 1,
    type: 'assignment',
    message: 'Assignment 1 due tomorrow',
    time: '2 hours ago',
    read: false
  }
]);

// Add notification
const addNotification = (message, type) => {
  setNotifications([...notifications, {
    id: Date.now(),
    type,
    message,
    time: 'just now',
    read: false
  }]);
};
```

---

## 🗄️ Backend Integration

### API Structure

```javascript
// Create API service
const API_URL = 'https://api.fppi.edu.bd';

// Login API
const loginStudent = async (rollNo, password, semester, shift) => {
  const response = await fetch(`${API_URL}/auth/student-login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rollNo, password, semester, shift })
  });
  return response.json();
};

// Get student data
const getStudentData = async (studentId) => {
  const response = await fetch(`${API_URL}/students/${studentId}`, {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return response.json();
};
```

### Implement API Calls

```javascript
// Replace hardcoded data with API calls
const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const response = await loginStudent(idNumber, password, semester, shift);
    if (response.success) {
      setIsLoggedIn(true);
      setCurrentUser(response.user);
    } else {
      setLoginError(response.message);
    }
  } catch (error) {
    setLoginError('Server error. Please try again.');
  }
};
```

### Backend Framework Recommendation

**Node.js + Express** (JavaScript)
```bash
npm init
npm install express cors dotenv mongoose bcrypt
```

**Python + Django** (Alternative)
```bash
pip install django djangorestframework python-decouple
```

---

## 🗄️ Database Setup

### MongoDB Structure

```javascript
// Students Collection
{
  _id: ObjectId,
  rollNo: "747155",
  name: "MD. JUBORAJ HOSSEN",
  email: "student@fppi.edu.bd",
  phone: "+880 17XXXXXXXX",
  semester: 7,
  shift: 1,
  gpa: 3.42,
  attendance: {
    "26771": 87,
    "26772": 92
  },
  results: {
    "26771": 85.5,
    "26772": 78.2
  },
  assignments: [
    {
      subjectCode: "26771",
      assignmentId: 1,
      submitted: true,
      submittedDate: "2024-04-20"
    }
  ]
}

// Subjects Collection
{
  _id: ObjectId,
  code: "26771",
  name: "Electrical Machines-II",
  credits: 3,
  teacherId: ObjectId,
  semester: 7,
  syllabus: {
    chapters: ["Chapter 1", "Chapter 2"],
    midExam: "50%",
    finalExam: "50%"
  }
}

// Teachers Collection
{
  _id: ObjectId,
  name: "Md. Mostarum Hosen",
  code: "MH",
  phone: "+880 17XXXXXXXX",
  whatsapp: "+880 17XXXXXXXX",
  email: "teacher@fppi.edu.bd",
  subjects: [ObjectId, ObjectId],
  schedule: { /* office hours */ }
}

// Results Collection
{
  _id: ObjectId,
  studentId: ObjectId,
  subjectId: ObjectId,
  semester: 7,
  marks: {
    classTest: 8,
    quiz: 7.5,
    midExam: 35,
    finalExam: 42,
    total: 92.5,
    gpa: 3.8
  },
  submittedDate: "2024-04-25"
}

// Attendance Collection
{
  _id: ObjectId,
  studentId: ObjectId,
  subjectId: ObjectId,
  date: "2024-04-25",
  status: "present", // present, absent
  percentage: 87
}
```

### Firebase Alternative

```javascript
// Initialize Firebase
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: "fppi-portal.firebaseapp.com",
  databaseURL: "https://fppi-portal.firebaseio.com",
  projectId: "fppi-portal"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Get student data
import { ref, get } from "firebase/database";

const getStudent = async (rollNo) => {
  const snapshot = await get(ref(database, 'students/' + rollNo));
  return snapshot.val();
};
```

---

## 🔒 Advanced Security

### Password Security

```javascript
// Install bcrypt: npm install bcryptjs
import bcrypt from 'bcryptjs';

// Hash password on backend
const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Verify password on login
const verifyPassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};
```

### JWT Authentication

```javascript
// Install: npm install jsonwebtoken
import jwt from 'jsonwebtoken';

// Generate token on login
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Verify token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return null;
  }
};
```

### Environment Variables

**Create `.env` file:**
```
REACT_APP_API_URL=https://api.fppi.edu.bd
REACT_APP_JWT_SECRET=your-secret-key-here
REACT_APP_ENCRYPTION_KEY=your-encryption-key
NODE_ENV=production
PORT=5000
```

### HTTPS & SSL

```javascript
// In Node.js server
import https from 'https';
import fs from 'fs';

const options = {
  key: fs.readFileSync('private-key.pem'),
  cert: fs.readFileSync('certificate.pem')
};

https.createServer(options, app).listen(443);
```

### Data Encryption

```javascript
// Install: npm install crypto-js
import CryptoJS from 'crypto-js';

// Encrypt sensitive data
const encryptData = (data, key) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), key).toString();
};

// Decrypt
const decryptData = (encryptedData, key) => {
  const bytes = CryptoJS.AES.decrypt(encryptedData, key);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
};
```

---

## ⚡ Performance Optimization

### Code Splitting

```javascript
import { lazy, Suspense } from 'react';

// Lazy load components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Subjects = lazy(() => import('./pages/Subjects'));
const Marks = lazy(() => import('./pages/Marks'));

// Use with Suspense
<Suspense fallback={<LoadingSpinner />}>
  {currentPage === 'dashboard' && <Dashboard />}
</Suspense>
```

### Memoization

```javascript
import { memo, useMemo } from 'react';

// Memoize components
const StudentCard = memo(({ student }) => (
  <div>{student.name}</div>
));

// Memoize calculations
const StudentList = ({ students }) => {
  const sortedStudents = useMemo(() => {
    return [...students].sort((a, b) => b.gpa - a.gpa);
  }, [students]);

  return <>{/* render */}</>;
};
```

### Image Optimization

```javascript
// Use Next.js Image component or similar
<img 
  src="student.jpg" 
  alt="Student"
  loading="lazy"
  width="200"
  height="200"
/>

// Optimize images with tools like ImageOptim or TinyPNG
```

### Caching Strategy

```javascript
// Service Worker caching
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js');
}

// LocalStorage caching
const cacheData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

const getCachedData = (key) => {
  return JSON.parse(localStorage.getItem(key));
};
```

### Bundle Size Analysis

```bash
# Install analyzer
npm install --save-dev webpack-bundle-analyzer

# Add to build
"analyze": "source-map-explorer 'build/static/js/*.js'"

npm run analyze
```

---

## 🐛 Troubleshooting Advanced Issues

### Issue: State not updating

```javascript
// Wrong - direct mutation
students.push(newStudent);
setState(students);

// Correct - create new array
setState([...students, newStudent]);
```

### Issue: Infinite re-renders

```javascript
// Wrong - dependency array missing
useEffect(() => {
  fetchData();
});

// Correct - with dependencies
useEffect(() => {
  fetchData();
}, [userId]);
```

### Issue: Memory leaks

```javascript
// Cleanup in useEffect
useEffect(() => {
  const subscription = data.subscribe();
  
  return () => {
    subscription.unsubscribe();
  };
}, []);
```

### Issue: CORS errors

```javascript
// Backend solution - add CORS headers
import cors from 'cors';

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Issue: API timeout

```javascript
// Set timeout for API calls
const fetchWithTimeout = (url, timeout = 5000) => {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ]);
};
```

---

## 📊 Monitoring & Analytics

### Add Google Analytics

```javascript
import { useEffect } from 'react';

useEffect(() => {
  // Load Google Analytics
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
}, []);
```

### Error Tracking (Sentry)

```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
  tracesSampleRate: 1.0,
});
```

### Logging

```javascript
const logEvent = (eventName, data) => {
  console.log(`[${new Date().toISOString()}] ${eventName}:`, data);
  // Send to backend
  fetch('/api/logs', {
    method: 'POST',
    body: JSON.stringify({ eventName, data })
  });
};
```

---

## 🚀 Deployment Optimization

### Build Optimization

```bash
# Analyze bundle
npm run build -- --analyze

# Minification happens automatically
# CSS purging configured in tailwind.config.js

# Check bundle size
npm install -g bundlesize
```

### CDN Configuration

```javascript
// Use CDN for static assets
const getAssetUrl = (path) => {
  return `https://cdn.fppi.edu.bd/${path}`;
};
```

### Database Query Optimization

```javascript
// Indexed queries
db.collection('students').where('semester', '==', 7).get();

// Pagination
const pageSize = 20;
const pageNum = 1;
const startIndex = (pageNum - 1) * pageSize;

db.collection('students')
  .limit(pageSize)
  .offset(startIndex)
  .get();
```

---

## 📚 Additional Resources

- **React Advanced:** https://react.dev/reference/react
- **Tailwind Performance:** https://tailwindcss.com/docs/optimizing-for-production
- **Firebase Guide:** https://firebase.google.com/docs
- **Security Best Practices:** https://owasp.org/

---

**Version:** 1.0.0  
**Last Updated:** April 2026  
**Status:** Production Ready
