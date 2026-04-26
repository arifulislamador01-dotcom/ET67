# GitHub Deployment Guide | গিটহাব ডিপ্লয়মেন্ট গাইড

## 🚀 Complete Setup Instructions

### ENGLISH VERSION

---

## Step 1: Prepare Your GitHub Account

1. Go to [github.com](https://github.com)
2. Create a new account if you don't have one
3. Verify your email address
4. Generate SSH key (optional but recommended)

---

## Step 2: Create a New Repository

1. Click **"+"** button in top-right corner
2. Select **"New repository"**
3. Fill in the details:
   - **Repository name:** `fppi-educational-portal`
   - **Description:** Comprehensive educational portal for Faridpur Polytechnic Institute
   - **Visibility:** Public (for GitHub Pages)
   - **Initialize with README:** Yes
4. Click **"Create repository"**

---

## Step 3: Clone & Setup Locally

```bash
# Open your terminal/command prompt

# Navigate to your projects folder
cd your-projects-folder

# Clone the repository
git clone https://github.com/yourusername/fppi-educational-portal.git

# Navigate into the project
cd fppi-educational-portal

# Install dependencies
npm install

# Add the React component file
# Copy the content of fppi-educational-website.jsx to src/App.jsx

# Install additional dependency for GitHub Pages
npm install --save-dev gh-pages
```

---

## Step 4: Setup React App Structure

Create these files:

### **public/index.html**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="FPPI Educational Portal">
    <title>Faridpur Polytechnic Institute - Educational Portal</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
    </style>
</head>
<body>
    <div id="root"></div>
</body>
</html>
```

### **src/index.js**
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

### **src/index.css**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

@tailwind base;
@tailwind components;
@tailwind utilities;
```

### **src/App.jsx**
Paste the full React component from `fppi-educational-website.jsx`

### **tailwind.config.js**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate': {
          950: '#03071e',
          900: '#0f1419',
          800: '#1a1f2e',
          700: '#252b3a',
          600: '#303846',
          500: '#3b4652',
        }
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '.5' },
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
```

### **postcss.config.js**
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

## Step 5: Test Locally

```bash
# Start development server
npm start

# Browser will open at http://localhost:3000
# Test all features:
# - Theme toggle (light/dark)
# - Language toggle (English/Bengali)
# - Login system
# - Navigation
# - All pages
```

---

## Step 6: Prepare for GitHub Deployment

### Update **package.json**

Find and update the **"homepage"** field:
```json
"homepage": "https://yourusername.github.io/fppi-educational-portal/",
```

Make sure these scripts exist:
```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "deploy": "gh-pages -d build",
  "predeploy": "npm run build"
}
```

---

## Step 7: Build for Production

```bash
# Create optimized production build
npm run build

# This creates a 'build' folder with optimized files
```

---

## Step 8: Deploy to GitHub Pages

```bash
# Deploy the build folder to GitHub Pages
npm run deploy

# Wait for the process to complete (1-2 minutes)
```

---

## Step 9: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** (gear icon)
3. Scroll to **"Pages"** section (left sidebar)
4. Under **"Source"**:
   - Select branch: `gh-pages`
   - Select folder: `/ (root)`
5. Click **"Save"**

---

## Step 10: Access Your Live Portal

Your website will be live at:
```
https://yourusername.github.io/fppi-educational-portal/
```

It takes about 5-10 minutes to go live after first deployment.

---

## 📝 Git Workflow for Updates

Whenever you make changes:

```bash
# Stage changes
git add .

# Commit with message
git commit -m "Feature: Add new quiz questions"

# Push to GitHub
git push origin main

# Deploy
npm run deploy
```

---

## 🔧 Troubleshooting

### Issue: npm not recognized
- **Solution:** Install Node.js from https://nodejs.org/

### Issue: port 3000 already in use
```bash
# Use different port
PORT=3001 npm start
```

### Issue: GitHub Pages not updating
```bash
# Force update
rm -rf build
npm run build
npm run deploy
```

### Issue: Blank page on deployment
- **Solution:** Check browser console (F12) for errors
- Update the `homepage` in package.json

---

---

## 🇧🇩 বাংলা সংস্করণ

---

## ধাপ ১: গিটহাব অ্যাকাউন্ট তৈরি করুন

1. [github.com](https://github.com) এ যান
2. নতুন অ্যাকাউন্ট তৈরি করুন
3. আপনার ইমেইল যাচাই করুন
4. (ঐচ্ছিক) SSH কী তৈরি করুন

---

## ধাপ ২: নতুন রেপোজিটরি তৈরি করুন

1. উপরের ডানদিকে **"+"** বোতাম ক্লিক করুন
2. **"New repository"** নির্বাচন করুন
3. বিবরণ পূরণ করুন:
   - **Repository name:** `fppi-educational-portal`
   - **Description:** Comprehensive educational portal for Faridpur Polytechnic Institute
   - **Visibility:** Public
   - **Initialize with README:** Yes
4. **"Create repository"** ক্লিক করুন

---

## ধাপ ৩: লোকালি ক্লোন এবং সেটআপ করুন

```bash
# আপনার কমান্ড প্রম্পট/টার্মিনাল খুলুন

# আপনার প্রজেক্ট ফোল্ডারে নেভিগেট করুন
cd your-projects-folder

# রেপোজিটরি ক্লোন করুন
git clone https://github.com/yourusername/fppi-educational-portal.git

# প্রজেক্টে প্রবেश করুন
cd fppi-educational-portal

# ডিপেন্ডেন্সি ইনস্টল করুন
npm install

# React এবং GitHub Pages ডিপেন্ডেন্সি যোগ করুন
npm install --save-dev gh-pages
```

---

## ধাপ ৪: ফাইল স্ট্রাকচার তৈরি করুন

এই ফাইলগুলি তৈরি করুন (উপরে দেখানো হয়েছে):
- `public/index.html`
- `src/index.js`
- `src/index.css`
- `src/App.jsx` (React কম্পোনেন্ট)
- `tailwind.config.js`
- `postcss.config.js`

---

## ধাপ ৫: লোকালি পরীক্ষা করুন

```bash
# ডেভেলপমেন্ট সার্ভার চালু করুন
npm start

# ব্রাউজার http://localhost:3000 এ খুলবে
# সব ফিচার পরীক্ষা করুন
```

---

## ধাপ ৬: প্রোডাকশনের জন্য প্রস্তুত করুন

**package.json** আপডেট করুন:

```json
"homepage": "https://yourusername.github.io/fppi-educational-portal/",
```

নিশ্চিত করুন এই স্ক্রিপ্টগুলি আছে:
```json
"scripts": {
  "start": "react-scripts start",
  "build": "react-scripts build",
  "deploy": "gh-pages -d build",
  "predeploy": "npm run build"
}
```

---

## ধাপ ৭: প্রোডাকশন বিল্ড তৈরি করুন

```bash
# অপটিমাইজড বিল্ড তৈরি করুন
npm run build
```

---

## ধাপ ৮: গিটহাব পেজে ডিপ্লয় করুন

```bash
# GitHub Pages এ ডিপ্লয় করুন
npm run deploy

# সম্পূর্ণ হতে ১-২ মিনিট অপেক্ষা করুন
```

---

## ধাপ ৯: গিটহাব পেজ সক্ষম করুন

1. গিটহাবে আপনার রেপোজিটরি খুলুন
2. **"Settings"** ক্লিক করুন
3. বাম সাইডবারে **"Pages"** খুঁজুন
4. **"Source"** এ:
   - ব্রাঞ্চ নির্বাচন করুন: `gh-pages`
   - ফোল্ডার নির্বাচন করুন: `/ (root)`
5. **"Save"** ক্লিক করুন

---

## ধাপ ১০: লাইভ পোর্টাল অ্যাক্সেস করুন

আপনার ওয়েবসাইট লাইভ হবে:
```
https://yourusername.github.io/fppi-educational-portal/
```

প্রথম ডিপ্লয়মেন্টের পরে ৫-১০ মিনিট অপেক্ষা করুন।

---

## 📝 পরিবর্তনের জন্য Git ওয়ার্কফ্লো

যখনই পরিবর্তন করবেন:

```bash
# পরিবর্তন যোগ করুন
git add .

# কমেন্ট সহ সংরক্ষণ করুন
git commit -m "Feature: নতুন কুইজ প্রশ্ন যোগ করা হয়েছে"

# GitHub এ পুশ করুন
git push origin main

# ডিপ্লয় করুন
npm run deploy
```

---

## 🔧 সমস্যা সমাধান

### সমস্যা: npm চেনা যাচ্ছে না
**সমাধান:** Node.js ইনস্টল করুন https://nodejs.org/

### সমস্যা: পোর্ট ৩০০০ ব্যবহারে আছে
```bash
PORT=3001 npm start
```

### সমস্যা: GitHub Pages আপডেট হচ্ছে না
```bash
rm -rf build
npm run build
npm run deploy
```

### সমস্যা: ডিপ্লয়মেন্টে খালি পেজ দেখা যাচ্ছে
**সমাধান:** 
- ব্রাউজার কনসোল চেক করুন (F12)
- `package.json` এ `homepage` আপডেট করুন

---

## দ্রুত রেফারেন্স

| কমান্ড | উদ্দেশ্য |
|--------|----------|
| `npm start` | লোকাল ডেভেলপমেন্ট শুরু করুন |
| `npm run build` | প্রোডাকশন বিল্ড তৈরি করুন |
| `npm run deploy` | GitHub Pages এ ডিপ্লয় করুন |
| `git add .` | সব পরিবর্তন যোগ করুন |
| `git commit -m "msg"` | পরিবর্তন সংরক্ষণ করুন |
| `git push` | GitHub এ পাঠান |

---

## সফল ডিপ্লয়মেন্টের চেকলিস্ট

- ✅ Node.js ইনস্টল করা হয়েছে
- ✅ GitHub অ্যাকাউন্ট তৈরি করা হয়েছে
- ✅ রেপোজিটরি তৈরি করা হয়েছে
- ✅ সব ফাইল সঠিকভাবে যোগ করা হয়েছে
- ✅ `npm install` চালানো হয়েছে
- ✅ `package.json` আপডেট করা হয়েছে
- ✅ লোকাল পরীক্ষা সফল হয়েছে
- ✅ `npm run build` চালানো হয়েছে
- ✅ `npm run deploy` চালানো হয়েছে
- ✅ GitHub Pages সক্ষম করা হয়েছে

---

**আপনার শিক্ষামূলক পোর্টাল এখন লাইভ! 🎓**

---

## 📞 সাহায্যের জন্য

যদি কোনো সমস্যা হয়:
1. Error ম্যাসেজ কপি করুন
2. Stack Overflow এ সার্চ করুন
3. GitHub Issues খুলুন
4. রেপোজিটরির Discussion এ প্রশ্ন করুন

---

**সংস্করণ:** 1.0.0  
**শেষ আপডেট:** এপ্রিল ২০২৬  
**স্ট্যাটাস:** প্রোডাকশন প্রস্তুত ✅
