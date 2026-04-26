# 🔧 Troubleshooting & FAQ - FPPI Educational Portal

**Complete Problem Solving Guide**

---

## 📋 Quick Navigation

- [Installation Issues](#installation-issues)
- [Running Issues](#running-issues)
- [Login Problems](#login-problems)
- [Display Issues](#display-issues)
- [Performance Issues](#performance-issues)
- [Deployment Issues](#deployment-issues)
- [Data Issues](#data-issues)
- [Browser Compatibility](#browser-compatibility)
- [Mobile Issues](#mobile-issues)
- [Advanced Debugging](#advanced-debugging)

---

## 🔨 Installation Issues

### Issue: `npm: command not found`

**Symptoms:**
- Terminal/Command Prompt doesn't recognize `npm` command
- Error appears when trying to run `npm install`

**Solutions:**
1. **Check if Node.js is installed:**
   ```bash
   node --version
   npm --version
   ```

2. **If not installed:**
   - Download from https://nodejs.org/
   - Install LTS version (v18+)
   - Restart computer completely
   - Restart terminal/command prompt

3. **If already installed:**
   - Add Node.js to PATH
   - Windows: Search "Environment Variables"
   - Add Node.js bin folder to PATH
   - Restart computer and terminal

### Issue: `Permission denied` error

**Symptoms:**
- Error when trying to install packages
- "EACCES: permission denied"

**Solutions:**

**On Mac/Linux:**
```bash
# Use sudo
sudo npm install

# OR fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
npm install
```

**On Windows:**
```bash
# Run Command Prompt as Administrator
# Then run npm install
```

### Issue: `npm ERR! code ERESOLVE`

**Symptoms:**
- Dependency resolution error
- Multiple warnings about conflicting versions

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and lock file
rm -rf node_modules
rm package-lock.json

# Reinstall
npm install

# Or use legacy peer deps
npm install --legacy-peer-deps
```

### Issue: Disk space error

**Symptoms:**
- "Not enough space" error
- Installation suddenly stops

**Solutions:**
1. Check disk space: `df -h` (Mac/Linux) or `disk usage` (Windows)
2. Free up space (at least 1GB needed)
3. Try installation again

---

## ▶️ Running Issues

### Issue: `npm start` doesn't work

**Symptoms:**
- Command hangs or shows error
- Port issues

**Solutions:**
```bash
# Check if port 3000 is available
# Windows
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :3000

# If port in use, use different port
PORT=3001 npm start

# Or kill the process using port 3000
# Windows
taskkill /PID <PID> /F

# Mac/Linux
kill -9 <PID>
```

### Issue: Blank page instead of login screen

**Symptoms:**
- White/blank page loads
- Console shows errors (F12)

**Solutions:**

1. **Check console for errors (Press F12):**
   - Look for red errors
   - Common: "Cannot find module", "Unexpected token"

2. **Fix import paths:**
   ```javascript
   // Check imports in App.jsx
   import { useState } from 'react';  // ✓ Correct
   import useState from 'react';       // ✗ Wrong
   ```

3. **Check file structure:**
   ```
   src/
   ├── App.jsx  ✓
   ├── index.jsx ✓
   └── index.css ✓
   ```

4. **Clear cache:**
   ```bash
   # Ctrl + Shift + Delete (Windows/Linux)
   # Cmd + Shift + Delete (Mac)
   # Then restart npm start
   ```

### Issue: Styles not loading (no colors, plain text)

**Symptoms:**
- No CSS styles applied
- Page looks broken
- Colors missing

**Solutions:**

1. **Check Tailwind CSS installation:**
   ```bash
   npm list tailwindcss
   ```

2. **Rebuild Tailwind:**
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npm start
   ```

3. **Verify configuration files exist:**
   - `tailwind.config.js` ✓
   - `postcss.config.js` ✓
   - `index.css` with @tailwind directives ✓

4. **Check import in index.jsx:**
   ```javascript
   import './index.css';  // Must be present
   ```

### Issue: `React is not defined` error

**Symptoms:**
- Red error in console
- Component won't load

**Solution:**
```javascript
// Must import React
import React, { useState } from 'react';

// Or use without import in newer React
import { useState } from 'react';  // This is fine in React 17+
```

---

## 🔐 Login Problems

### Issue: Can't login - "Student not found"

**Symptoms:**
- Error message appears after entering roll number
- Can't access student dashboard

**Solutions:**

1. **Check roll number format:**
   - Should be exactly like: `747155`
   - Not `747.155` or `747-155`

2. **Verify student exists in data:**
   - Check `App.jsx` students array
   - Look for exact roll number match
   - Check for typos

3. **Try with known student:**
   ```
   Roll: 747155
   Password: anything
   Semester: 7
   Shift: 1
   ```

### Issue: Teacher login not working

**Symptoms:**
- "Incorrect password" error
- Can't login as teacher

**Solution:**
```
Password must be exactly: teacher123
(case sensitive)
```

**To change teacher password:**
- Find `handleTeacherLogin` function in App.jsx
- Change `teacher123` to your new password
- Restart app

### Issue: Login button doesn't respond

**Symptoms:**
- Click login button but nothing happens
- No error message

**Solutions:**

1. **Check all fields are filled:**
   - Roll number (required)
   - Password (required)
   - Semester (required)
   - Shift (required)

2. **Check browser console (F12):**
   - Look for JavaScript errors
   - Check network tab for API calls

3. **Try different browser:**
   - Chrome, Firefox, Safari
   - Check if issue is browser-specific

---

## 🎨 Display Issues

### Issue: Dark mode not working

**Symptoms:**
- Toggle button doesn't switch theme
- Colors stay the same

**Solutions:**

1. **Check dark mode implementation:**
   ```javascript
   // Verify isDarkMode state exists
   const [isDarkMode, setIsDarkMode] = useState(false);
   
   // Verify toggle button works
   onClick={() => setIsDarkMode(!isDarkMode)}
   ```

2. **Browser cache issue:**
   ```
   Ctrl + Shift + Delete (Windows)
   Cmd + Shift + Delete (Mac)
   ```

3. **Check class names are correct:**
   ```javascript
   // Should include conditional classNames
   className={isDarkMode ? 'bg-slate-900' : 'bg-white'}
   ```

### Issue: Language toggle not working

**Symptoms:**
- English/Bengali button doesn't switch language
- Text stays in same language

**Solutions:**

1. **Check language state:**
   ```javascript
   const [language, setLanguage] = useState('bn');
   ```

2. **Verify translations object:**
   - Both 'en' and 'bn' keys present
   - All text translated

3. **Clear cache:**
   - Full page refresh: F5 or Cmd+R

### Issue: UI elements overlapping

**Symptoms:**
- Buttons overlap with content
- Text unreadable
- Sidebar covers content

**Solutions:**

1. **Check window size:**
   - Try different screen sizes
   - Resize browser window

2. **Mobile responsiveness:**
   - Use F12 → Toggle device toolbar
   - Test on actual phone

3. **Verify Tailwind responsive:**
   ```javascript
   className={`${sidebarOpen ? 'w-64' : 'w-20'}`}
   ```

### Issue: Icons not showing

**Symptoms:**
- Empty spaces instead of icons
- Just showing placeholders

**Solutions:**

1. **Check Lucide React installation:**
   ```bash
   npm list lucide-react
   ```

2. **Reinstall if needed:**
   ```bash
   npm install lucide-react
   ```

3. **Verify imports:**
   ```javascript
   import { Menu, X, Moon, Sun } from 'lucide-react';
   ```

---

## ⚡ Performance Issues

### Issue: App loading slowly

**Symptoms:**
- Takes 10+ seconds to load
- Freezes while loading

**Solutions:**

1. **Check file sizes:**
   ```bash
   npm run build
   # Check build/static folder
   ```

2. **Disable browser extensions:**
   - Chrome: Settings → Extensions
   - Temporarily disable all extensions

3. **Check internet connection:**
   - Must have stable connection
   - Test with speedtest.net

4. **Clear cache:**
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```

### Issue: Clicking buttons is slow

**Symptoms:**
- Delay between click and action
- Page feels unresponsive

**Solutions:**

1. **Close other applications:**
   - Free up system resources

2. **Check browser console:**
   - F12 → Console tab
   - Look for errors or warnings

3. **Update React DevTools:**
   - Can slow down development
   - Works normally in production

### Issue: Chat/scrolling is laggy

**Symptoms:**
- Smooth scrolling is stuttering
- Chat takes time to update

**Solutions:**

1. **Reduce animation effects:**
   - Modify CSS animations
   - Remove hover effects temporarily

2. **Use production build:**
   ```bash
   npm run build
   npx serve -s build
   ```

---

## 🚀 Deployment Issues

### Issue: GitHub Pages shows 404

**Symptoms:**
- Site deployed but shows 404 error
- Blank page or GitHub 404

**Solutions:**

1. **Check homepage in package.json:**
   ```json
   "homepage": "https://yourusername.github.io/fppi-educational-portal/"
   ```

2. **Verify GitHub Pages enabled:**
   - Settings → Pages
   - Source: gh-pages branch
   - Status shows success (green checkmark)

3. **Rebuild and redeploy:**
   ```bash
   rm -rf build
   npm run build
   npm run deploy
   ```

### Issue: Styles not loading on live site

**Symptoms:**
- Works locally but not on GitHub Pages
- No colors, broken layout

**Solutions:**

1. **Check CSS file path:**
   - Should be relative path in build
   - Not absolute path

2. **Verify Tailwind build:**
   ```bash
   # Clear build
   rm -rf build
   # Rebuild
   npm run build
   # Check build/static/css folder
   ```

3. **Browser cache:**
   - Hard refresh: Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

### Issue: Can't deploy - git error

**Symptoms:**
- Error when running `npm run deploy`
- Git related error

**Solutions:**

1. **Initialize git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/repo.git
   git branch -M main
   git push -u origin main
   ```

2. **Check git status:**
   ```bash
   git status
   git log
   ```

3. **Update git:**
   - Download latest from https://git-scm.com/

### Issue: Build command fails

**Symptoms:**
- Error when running `npm run build`
- Build doesn't complete

**Solutions:**

1. **Check for errors in code:**
   ```bash
   npm start  # Run first to check errors
   # Fix any errors shown
   ```

2. **Verify all dependencies installed:**
   ```bash
   npm install
   ```

3. **Check Node version:**
   ```bash
   node --version  # Should be v14 or higher
   ```

---

## 📊 Data Issues

### Issue: Students not showing in dropdown

**Symptoms:**
- Empty dropdown
- Can't select semester or shift

**Solutions:**

1. **Check data in App.jsx:**
   ```javascript
   // Line ~100
   const students = [
     { id: 1, rollNo: '747155', ... },
     // Should have 36 entries
   ];
   ```

2. **Verify structure:**
   ```javascript
   // Each must have these fields:
   id, rollNo, name, gpa, semester
   ```

3. **Reload page:**
   - F5 or Cmd+R
   - Check console for errors

### Issue: Results not showing

**Symptoms:**
- Marks page is empty
- No grades displayed

**Solutions:**

1. **Check subjects array:**
   ```javascript
   const subjects = [
     // Should have at least 5 entries
   ];
   ```

2. **Verify data logic:**
   ```javascript
   // Check if data is being sliced correctly
   subjects.slice(0, 5)  // Gets first 5
   ```

3. **Check array method:**
   - `.map()` used correctly
   - Proper key prop in list

### Issue: Attendance calculation wrong

**Symptoms:**
- Percentage doesn't match actual classes
- Always shows same percentage

**Solutions:**

1. **Check calculation:**
   ```javascript
   // Verify Math.floor logic
   const attendance = Math.floor(50 + Math.random() * 50);
   ```

2. **For real data:**
   - Replace random with actual count
   - Exclude Friday/Saturday
   - Use correct date range

---

## 🌐 Browser Compatibility

### Issue: Works in Chrome but not Firefox

**Symptoms:**
- Page loads in Chrome but not Firefox
- Different behavior in different browsers

**Solutions:**

1. **Check CSS vendor prefixes:**
   ```css
   -webkit-transform: rotate(90deg);
   -moz-transform: rotate(90deg);
   transform: rotate(90deg);
   ```

2. **Use Autoprefixer:**
   ```bash
   npm install -D autoprefixer
   # Already configured in postcss.config.js
   ```

3. **Test in multiple browsers:**
   - Chrome, Firefox, Safari, Edge
   - Check if issue is browser-specific

### Issue: Layout broken in Safari

**Symptoms:**
- Alignment issues in Safari
- Flexbox doesn't work properly

**Solutions:**

1. **Add Safari prefixes:**
   ```css
   display: -webkit-flex;
   display: flex;
   ```

2. **Check Tailwind compatibility:**
   - Tailwind handles most browser issues
   - Clear cache if needed

---

## 📱 Mobile Issues

### Issue: Sidebar won't collapse on mobile

**Symptoms:**
- Sidebar always open
- Covers entire screen on phone

**Solutions:**

1. **Check responsive classes:**
   ```javascript
   // Should have conditional rendering
   {sidebarOpen ? 'w-64' : 'w-20'}
   ```

2. **Test in device mode:**
   - F12 → Toggle device toolbar
   - Test different screen sizes

3. **Fix breakpoints:**
   ```javascript
   // Add md: prefix for responsive
   className="md:w-64 w-20"
   ```

### Issue: Buttons too small on mobile

**Symptoms:**
- Hard to tap buttons
- Buttons too close together

**Solutions:**

1. **Increase button size:**
   ```javascript
   className="px-4 py-3"  // More padding
   ```

2. **Increase touch target:**
   - Minimum 44x44 pixels
   - Add more spacing between buttons

3. **Test on actual device:**
   - Chrome: Inspect → Device Mode
   - Or test on real phone

### Issue: Keyboard covers input on mobile

**Symptoms:**
- Virtual keyboard hides input field
- Can't see what typing

**Solutions:**

1. **Use scroll-into-view:**
   ```javascript
   input.scrollIntoView({ behavior: 'smooth' });
   ```

2. **Reduce viewport height:**
   ```html
   <meta name="viewport" content="width=device-width, 
   initial-scale=1, viewport-fit=cover">
   ```

---

## 🔍 Advanced Debugging

### Enable Debug Mode

**In index.jsx:**
```javascript
// Add at top
const DEBUG = true;

const logDebug = (label, data) => {
  if (DEBUG) console.log(`[DEBUG] ${label}:`, data);
};
```

### Check Network Requests

**Steps:**
1. F12 → Network tab
2. Reload page
3. Look for failed requests (red)
4. Click request to see details

### Profile Performance

**Steps:**
1. F12 → Performance tab
2. Click record
3. Use app for 10 seconds
4. Click stop
5. Analyze timeline

### Debug State

**Install React DevTools:**
```
Chrome Web Store → "React Developer Tools"
Firefox Add-ons → "React Developer Tools"
```

Then use:
- Components tab to inspect props/state
- Profiler tab to measure performance

### Console Debugging

```javascript
// Log component renders
console.log('Component rendered', { currentPage, isLoggedIn });

// Log state changes
console.table(students);

// Log errors
console.error('Login failed:', error);

// Measure time
console.time('operation');
// ... do something
console.timeEnd('operation');
```

---

## 📞 Getting Help

### Before Asking for Help

1. **Read error message carefully**
2. **Check console (F12)**
3. **Search Google for error message**
4. **Check Stack Overflow**
5. **Review relevant documentation**

### Resources

- **React Docs:** https://react.dev/
- **Tailwind Docs:** https://tailwindcss.com/
- **MDN Web Docs:** https://developer.mozilla.org/
- **Stack Overflow:** https://stackoverflow.com/
- **GitHub Issues:** https://github.com/

### How to Report Issue

Include:
1. Error message (exact text)
2. Steps to reproduce
3. Browser and version
4. Screenshot or video
5. Console errors (F12)
6. What you've already tried

---

## ✅ Quick Checklist

Before reinstalling everything:

- [ ] Closed all applications
- [ ] Restarted computer
- [ ] Cleared browser cache
- [ ] Checked file structure
- [ ] Verified node_modules exists
- [ ] Ran `npm install` again
- [ ] Checked error message carefully
- [ ] Searched error on Google
- [ ] Checked related documentation
- [ ] Tried in different browser

---

## 🎓 Common Learner Mistakes

### ❌ Wrong - Mutating state directly
```javascript
students.push(newStudent);  // DON'T
setState(students);
```

### ✅ Correct - Create new array
```javascript
setState([...students, newStudent]);
```

### ❌ Wrong - Missing dependency array
```javascript
useEffect(() => {
  fetchData();
});  // Runs every render
```

### ✅ Correct - With dependencies
```javascript
useEffect(() => {
  fetchData();
}, [userId]);  // Runs when userId changes
```

### ❌ Wrong - Wrong import
```javascript
import useState from 'react';  // Wrong
```

### ✅ Correct - Named import
```javascript
import { useState } from 'react';  // Correct
```

---

## 🚀 Recovery Steps

**If everything breaks:**

```bash
# Start fresh
rm -rf node_modules package-lock.json

# Reinstall
npm cache clean --force
npm install

# Start dev server
npm start

# If still broken
rm -rf .git
git init
npm start
```

---

**Version:** 1.0.0  
**Last Updated:** April 2026  
**Created For:** FPPI Educational Portal
