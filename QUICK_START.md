# 🚀 Quick Start Guide - FPPI Educational Portal

**Md. Ariful Islam | Faridpur Polytechnic Institute | 7th Semester, Electrical Technology**

---

## ⏱️ 5-Minute Setup

### What You Need
- Computer with Windows/Mac/Linux
- Internet connection
- 10 minutes of your time

### Install Node.js

1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download LTS version (v18 or higher)
3. Install it (next → next → finish)
4. Open terminal/command prompt and verify:

```bash
node --version
npm --version
```

---

## 📥 Download & Setup

### Step 1: Download Files
```
Download all files from outputs folder to your computer
Create a new folder: fppi-educational-portal
```

### Step 2: Open Terminal
- **Windows:** Open Command Prompt or PowerShell
- **Mac:** Open Terminal
- **Linux:** Open Terminal

### Step 3: Navigate to Project Folder
```bash
cd path/to/fppi-educational-portal
```

### Step 4: Install Dependencies
```bash
npm install
```

### Step 5: Create Folder Structure
```
Create src folder if not exists:
- mkdir src

Move these files to src:
- App.jsx
- index.jsx
- index.css

Move index.html to root directory
```

### Step 6: Start the App
```bash
npm start
```

Your browser will open automatically at `http://localhost:3000`

---

## 🔑 Login Credentials (Demo)

### Student Login
- **Roll Number:** 747155
- **Password:** any value
- **Semester:** 7
- **Shift:** 1

### Teacher Login
- **Password:** teacher123

---

## 📂 Folder Structure (After Setup)

```
fppi-educational-portal/
├── node_modules/          (created by npm install)
├── public/
│   └── index.html        (provided)
├── src/
│   ├── App.jsx          (main component - provided)
│   ├── index.jsx        (entry point - provided)
│   └── index.css        (styles - provided)
├── .gitignore           (provided)
├── .env.example         (provided)
├── package.json         (provided)
├── tailwind.config.js   (provided)
├── postcss.config.js    (provided)
└── README.md            (documentation - provided)
```

---

## ✅ Verify Installation

### Check if everything works:
1. You see the login page in your browser
2. Can toggle between Light/Dark mode
3. Can switch between English/Bengali
4. Can login with credentials above
5. Can see dashboard with cards

---

## 🎯 Common Issues & Solutions

### Issue: `npm: command not found`
**Solution:** 
- Restart computer after Node.js installation
- Or restart terminal/command prompt

### Issue: Port 3000 already in use
**Solution:**
```bash
PORT=3001 npm start
```

### Issue: Dependencies not installing
**Solution:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Files not found error
**Solution:**
- Verify file locations
- Check that files are in correct folders
- Make sure file extensions are .jsx not .js

### Issue: Styles not loading
**Solution:**
```bash
# Reinstall Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npm start
```

---

## 📝 What's Included

✅ Complete React Application  
✅ Dark/Light Mode  
✅ English/Bengali Support  
✅ 36 Students Data  
✅ 7 Subjects  
✅ All Features  
✅ Responsive Design  
✅ Production Ready  

---

## 🎓 Features Available

After login, you can:

**Students:**
- 📚 View subjects
- 📊 Check results & GPA
- 📝 Track attendance
- ✍️ Submit assignments
- 💬 Chat with teachers
- 🤖 Ask AI questions
- 👨‍🏫 View teacher info
- 👤 Manage profile

**Teachers:**
- 📤 Upload resources
- 📝 Publish results
- ✅ Mark assignments
- 👥 Manage students
- 📢 Send notifications

---

## 🚀 Deploy to GitHub

When ready to go live:

```bash
# 1. Install GitHub Pages
npm install --save-dev gh-pages

# 2. Update package.json
# Change "homepage" field with your GitHub username

# 3. Build for production
npm run build

# 4. Deploy to GitHub
npm run deploy
```

Details in `GITHUB_DEPLOYMENT_GUIDE.md`

---

## 📚 Documentation Files

- **README.md** - Complete documentation
- **FEATURES_REFERENCE.md** - All features explained
- **GITHUB_DEPLOYMENT_GUIDE.md** - Deploy to GitHub (English & Bengali)
- **QUICK_START.md** - This file

---

## 💡 Tips & Tricks

### Change Demo Data
```javascript
// Edit in App.jsx
const students = [ ... ]  // Add/remove students
const subjects = [ ... ]  // Add/remove subjects
```

### Customize Colors
```javascript
// Edit tailwind.config.js
theme: {
  extend: {
    colors: { ... }
  }
}
```

### Change Theme
```javascript
// Dark mode or light mode preference
setIsDarkMode(true)  // for dark
setIsDarkMode(false) // for light
```

---

## 🔗 Useful Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- [GitHub Pages Guide](https://pages.github.com/)

---

## 🎉 Success Checklist

- ✅ Node.js installed
- ✅ Project folder created
- ✅ npm install completed
- ✅ Files in correct folders
- ✅ npm start running
- ✅ Login page visible
- ✅ Can login with demo credentials
- ✅ All features working
- ✅ Dark mode works
- ✅ Language toggle works

---

## 📞 Need Help?

1. Check the error message in console (F12)
2. Search the error on Stack Overflow
3. Check README.md for more details
4. Create issue on GitHub repository

---

## 🚀 Next Steps

1. **Explore** - Try all features
2. **Customize** - Update with real data
3. **Deploy** - Push to GitHub Pages
4. **Maintain** - Keep it updated
5. **Improve** - Add new features

---

## 📊 System Requirements

| Requirement | Minimum | Recommended |
|------------|---------|-------------|
| RAM | 4GB | 8GB |
| Storage | 500MB | 1GB |
| CPU | 1.5GHz | 2.5GHz+ |
| Node.js | v14 | v18+ |
| npm | v6 | v8+ |
| Browser | Chrome/Firefox | Latest |

---

## 🎯 Development Tips

### Run in Development Mode
```bash
npm start
```
- Auto-refresh on code changes
- Shows error messages in console
- Slower performance

### Build for Production
```bash
npm run build
```
- Optimized bundle
- Minified code
- Fast performance

### Test Locally
```bash
npm start
# Visit http://localhost:3000
# Open DevTools (F12)
# Check Console tab for errors
```

---

## 📅 Maintenance Schedule

### Daily
- Check for new login errors
- Monitor chat messages

### Weekly
- Update student data
- Add new assignments

### Monthly
- Publish results
- System backup
- Performance check

### Quarterly
- Security audit
- Feature update
- User feedback collection

---

## 🎓 Educational Resources

- Learn React: [https://react.dev/learn](https://react.dev/learn)
- Learn Tailwind: [https://tailwindcss.com/docs](https://tailwindcss.com/docs)
- Git Tutorial: [https://git-scm.com/book/en/v2](https://git-scm.com/book/en/v2)
- JavaScript: [https://javascript.info/](https://javascript.info/)

---

## 🔐 Security Notes

For Production Deployment:
- ⚠️ Change demo passwords
- ⚠️ Enable HTTPS
- ⚠️ Validate user input
- ⚠️ Use secure database
- ⚠️ Add authentication
- ⚠️ Regular backups

---

## 📞 Contact Information

**Developer:** Md. Ariful Islam  
**Institution:** Faridpur Polytechnic Institute  
**Department:** Electrical Technology  
**Semester:** 7th  
**Year:** 2026

---

## 📝 Version Info

- **Version:** 1.0.0
- **Release Date:** April 2026
- **Status:** Production Ready ✅
- **Last Updated:** April 25, 2026

---

## 🎉 Congratulations!

You're all set to run the FPPI Educational Portal locally!

**Happy Coding! 💻**

---

**Remember:** If something doesn't work:
1. Don't panic 😊
2. Read the error message carefully
3. Try the solutions above
4. Ask for help if needed

---

**Made with ❤️ by Md. Ariful Islam**
