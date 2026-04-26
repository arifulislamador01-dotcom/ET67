import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Globe, LogOut, Send, Upload, Bell, User, Phone, MessageCircle, Home, BookOpen, BarChart3, Users, Brain, FileText, Zap, ChevronDown, AlertCircle, CheckCircle, Award, Calendar, Clock } from 'lucide-react';

const ElectricalTechnologyPortal = () => {
  // ============== STATE MANAGEMENT ==============
  const [currentPage, setCurrentPage] = useState('login');
  const [userType, setUserType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('bn');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Login/Signup states
  const [semester, setSemester] = useState('7');
  const [shift, setShift] = useState('1');
  const [rollNumber, setRollNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  
  // Teacher login
  const [teacherId, setTeacherId] = useState('');
  const [teacherPassword, setTeacherPassword] = useState('');
  
  // Real-time data
  const [currentTime, setCurrentTime] = useState(new Date());
  const [registeredStudents, setRegisteredStudents] = useState(() => {
    const saved = localStorage.getItem('registeredStudents');
    return saved ? JSON.parse(saved) : {};
  });

  // Real-time clock effect
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // ============== STUDENT DATA (36 STUDENTS) ==============
  const students = [
    { id: 1, rollNo: '747155', name: 'MD. JUBORAJ HOSSEN', gpa: 3.42, semester: 7, shift: 1, phone: '+880 1700000001' },
    { id: 2, rollNo: '747157', name: 'TASFIQUR RAHMAN', gpa: 3.11, semester: 7, shift: 1, phone: '+880 1700000002' },
    { id: 3, rollNo: '747158', name: 'MD. RATUL MONDOL', gpa: 3.32, semester: 7, shift: 1, phone: '+880 1700000003' },
    { id: 4, rollNo: '747161', name: 'MD. SHAKIBUL ISLAM', gpa: 3.03, semester: 7, shift: 1, phone: '+880 1700000004' },
    { id: 5, rollNo: '747162', name: 'SALMAN MRIDHA', gpa: 3.58, semester: 7, shift: 1, phone: '+880 1700000005' },
    { id: 6, rollNo: '747168', name: 'MD JHAT SHEIKH', gpa: 2.8, semester: 7, shift: 1, phone: '+880 1700000006' },
    { id: 7, rollNo: '747173', name: 'LATIFUL ISLAM', gpa: 2.6, semester: 7, shift: 1, phone: '+880 1700000007' },
    { id: 8, rollNo: '747180', name: 'MD. HASIBUL ISLAM', gpa: 3.31, semester: 7, shift: 1, phone: '+880 1700000008' },
    { id: 9, rollNo: '747189', name: 'MD. ALIPUZUR ROHOMAN NAHIN', gpa: 3.05, semester: 7, shift: 1, phone: '+880 1700000009' },
    { id: 10, rollNo: '747192', name: 'MD. IBRAHIM ISLAM', gpa: 3.82, semester: 7, shift: 1, phone: '+880 1700000010' },
    { id: 11, rollNo: '747194', name: 'MD. TARIKUL ISLAM', gpa: 3.81, semester: 7, shift: 2, phone: '+880 1700000011' },
    { id: 12, rollNo: '747195', name: 'DIP K ARMOKER', gpa: 2.64, semester: 7, shift: 2, phone: '+880 1700000012' },
    { id: 13, rollNo: '747201', name: 'MD. ESTLAR HOSEN', gpa: 3.18, semester: 7, shift: 2, phone: '+880 1700000013' },
    { id: 14, rollNo: '747202', name: 'MD. HARZUL ISLAM', gpa: 3.59, semester: 7, shift: 2, phone: '+880 1700000014' },
    { id: 15, rollNo: '747205', name: 'MD. BILLAL HOSSEN', gpa: 3.53, semester: 7, shift: 2, phone: '+880 1700000015' },
    { id: 16, rollNo: '747213', name: 'MD. MONJIL KHONDOKAR', gpa: 2.98, semester: 7, shift: 2, phone: '+880 1700000016' },
    { id: 17, rollNo: '747217', name: 'MD. ENAMUL SHEIKH', gpa: 3.19, semester: 7, shift: 2, phone: '+880 1700000017' },
    { id: 18, rollNo: '747218', name: 'MD. MAHI (DIS)', gpa: 2.73, semester: 7, shift: 2, phone: '+880 1700000018' },
    { id: 19, rollNo: '747226', name: 'RUMIA AKTER (FEQ)', gpa: 3.44, semester: 7, shift: 1, phone: '+880 1700000019' },
    { id: 20, rollNo: '747228', name: 'MD. ARIFUL ISLAM', gpa: 3.13, semester: 7, shift: 1, phone: '+880 1700000020' },
    { id: 21, rollNo: '747229', name: 'SOHAN SHEIKH', gpa: 3.65, semester: 7, shift: 1, phone: '+880 1700000021' },
    { id: 22, rollNo: '747231', name: 'ABU TALHA', gpa: 3.17, semester: 7, shift: 1, phone: '+880 1700000022' },
    { id: 23, rollNo: '747235', name: 'BIDHAN SAHA', gpa: 3.18, semester: 7, shift: 1, phone: '+880 1700000023' },
    { id: 24, rollNo: '747236', name: 'ASHA KHATUN (FEQ)', gpa: 3.73, semester: 7, shift: 1, phone: '+880 1700000024' },
    { id: 25, rollNo: '747237', name: 'MD. EAMIN HOSSAIN', gpa: 3.2, semester: 7, shift: 1, phone: '+880 1700000025' },
    { id: 26, rollNo: '747253', name: 'ROTINA AKTER (FEQ)', gpa: 3.06, semester: 7, shift: 1, phone: '+880 1700000026' },
    { id: 27, rollNo: '747257', name: 'ROBIN HOSSIN', gpa: 3.15, semester: 7, shift: 2, phone: '+880 1700000027' },
    { id: 28, rollNo: '747258', name: 'AHAD BEPARY', gpa: 3.78, semester: 7, shift: 2, phone: '+880 1700000028' },
    { id: 29, rollNo: '747266', name: 'MD. SIAM MAHMUD', gpa: 2.75, semester: 7, shift: 2, phone: '+880 1700000029' },
    { id: 30, rollNo: '747267', name: 'ARAFIN SIDDIQUE AKASH', gpa: 3.93, semester: 7, shift: 2, phone: '+880 1700000030' },
    { id: 31, rollNo: '747270', name: 'JAHIDUL ISLAM', gpa: 3.44, semester: 7, shift: 2, phone: '+880 1700000031' },
    { id: 32, rollNo: '747277', name: 'JISAN ISLAM', gpa: 2.61, semester: 7, shift: 2, phone: '+880 1700000032' },
    { id: 33, rollNo: '747286', name: 'JAYEDBEEN FAHIM', gpa: 2.94, semester: 7, shift: 2, phone: '+880 1700000033' },
    { id: 34, rollNo: '747288', name: 'S. M MANUR HASAN RIFAT', gpa: 2.84, semester: 7, shift: 1, phone: '+880 1700000034' },
    { id: 35, rollNo: '747303', name: 'MD. SHAKIL AHOMAD RIMON', gpa: 2.65, semester: 7, shift: 1, phone: '+880 1700000035' },
    { id: 36, rollNo: '747306', name: 'MUSTAKIM BILLAH PRANTO', gpa: 3.42, semester: 7, shift: 1, phone: '+880 1700000036' }
  ];

  // Teachers with correct names
  const teachers = [
    { id: 1, name: 'Sohel Molla', shortCode: 'SM', subject: 'Business Communication', phone: '+880 1700000101', whatsapp: '+880 1700000101', email: 'sohel@fppi.edu.bd', password: 'sm123' },
    { id: 2, name: 'Hanida Akter', shortCode: 'HA', subject: 'Innovation & Entrepreneurship', phone: '+880 1700000102', whatsapp: '+880 1700000102', email: 'hanida@fppi.edu.bd', password: 'ha123' },
    { id: 3, name: 'Md. Mostarum Hosen', shortCode: 'MH', subject: 'Electrical Machines-II', phone: '+880 1700000103', whatsapp: '+880 1700000103', email: 'mostarum@fppi.edu.bd', password: 'mh123' },
    { id: 4, name: 'Tasfiqur Rahman', shortCode: 'TR', subject: 'Transmission and Distribution', phone: '+880 1700000104', whatsapp: '+880 1700000104', email: 'tasfiqur@fppi.edu.bd', password: 'tr123' },
    { id: 5, name: 'Rabiul Islam', shortCode: 'RI', subject: 'Switch Gear and Protection', phone: '+880 1700000105', whatsapp: '+880 1700000105', email: 'rabiul@fppi.edu.bd', password: 'ri123' }
  ];

  // Daily Hadith (Arabic + Bengali)
  const hadithData = [
    {
      arabic: "قال النبي صلى الله عليه وسلم: الدنيا سجن المؤمن وجنة الكافر",
      bengali: "নবী মুহাম্মদ (সাঃ) বলেছেন: পৃথিবী হল বিশ্বাসীর জন্য কারাগার এবং কাফেরের জন্য স্বর্গ",
      translation: "The Prophet said: The world is a prison for the believer and paradise for the disbeliever"
    },
    {
      arabic: "طلب العلم فريضة على كل مسلم ومسلمة",
      bengali: "জ্ঞান অন্বেষণ প্রতিটি মুসলিম এবং মুসলিমার জন্য একটি বাধ্যতামূলক কর্তব্য",
      translation: "Seeking knowledge is a duty upon every Muslim male and female"
    },
    {
      arabic: "إن الله مع الصابرين",
      bengali: "আল্লাহ অবশ্যই ধৈর্যশীলদের সাথে আছেন",
      translation: "Verily, Allah is with the patient ones"
    }
  ];

  // ============== TRANSLATIONS ==============
  const translations = {
    bn: {
      appName: '⚡ বিদ্যুৎ প্রযুক্তি পোর্টাল',
      welcome: 'স্বাগতম',
      studentLogin: 'শিক্ষার্থী লগইন',
      teacherLogin: 'শিক্ষক লগইন',
      rollNumber: 'রোল নম্বর',
      password: 'পাসওয়ার্ড',
      teacherId: 'শিক্ষক আইডি',
      login: 'লগইন করুন',
      logout: 'লগ আউট',
      semester: 'সেমিস্টার',
      shift: 'শিফট',
      dashboard: 'ড্যাশবোর্ড',
      subjects: 'বিষয়',
      marks: 'ফলাফল',
      attendance: 'উপস্থিতি',
      resources: 'সম্পদ',
      assignments: 'নির্ধারিত কাজ',
      chat: 'চ্যাট',
      profile: 'প্রোফাইল',
      teachers: 'শিক্ষকগণ',
      aiAssistant: 'এআই সহায়ক',
      dailyHadith: 'দৈনিক হাদিস',
      currentTime: 'বর্তমান সময়',
      date: 'তারিখ',
      islamicDate: 'ইসলামিক তারিখ',
      successMessage: 'সফলভাবে লগইন করেছেন!'
    },
    en: {
      appName: '⚡ Electrical Technology Portal',
      welcome: 'Welcome',
      studentLogin: 'Student Login',
      teacherLogin: 'Teacher Login',
      rollNumber: 'Roll Number',
      password: 'Password',
      teacherId: 'Teacher ID',
      login: 'Login',
      logout: 'Logout',
      semester: 'Semester',
      shift: 'Shift',
      dashboard: 'Dashboard',
      subjects: 'Subjects',
      marks: 'Results',
      attendance: 'Attendance',
      resources: 'Resources',
      assignments: 'Assignments',
      chat: 'Chat',
      profile: 'Profile',
      teachers: 'Teachers',
      aiAssistant: 'AI Assistant',
      dailyHadith: 'Daily Hadith',
      currentTime: 'Current Time',
      date: 'Date',
      islamicDate: 'Islamic Date',
      successMessage: 'Successfully logged in!'
    }
  };

  const t = translations[language];

  // ============== HELPER FUNCTIONS ==============
  
  // Get Islamic date (simple calculation)
  const getIslamicDate = () => {
    const gregorianDate = currentTime;
    const islamicYear = Math.floor((gregorianDate.getFullYear() - 622) * 1.03) + 1;
    return `${gregorianDate.getDate()}/${gregorianDate.getMonth() + 1}/${islamicYear}`;
  };

  // Handle Student Login
  const handleStudentLogin = (e) => {
    e.preventDefault();
    
    if (!rollNumber || !password || !semester || !shift) {
      setLoginError(language === 'bn' ? 'সব ফিল্ড পূরণ করুন' : 'Fill all fields');
      return;
    }

    const student = students.find(s => s.rollNo === rollNumber && s.semester === parseInt(semester) && s.shift === parseInt(shift));
    
    if (!student) {
      setLoginError(language === 'bn' ? 'শিক্ষার্থী খুঁজে পাওয়া যায়নি' : 'Student not found');
      return;
    }

    // Check if registered
    if (!registeredStudents[rollNumber]) {
      setLoginError(language === 'bn' ? 'প্রথমে নিবন্ধন করুন' : 'Please sign up first');
      return;
    }

    // Verify password
    if (registeredStudents[rollNumber].password !== password) {
      setLoginError(language === 'bn' ? 'ভুল পাসওয়ার্ড' : 'Incorrect password');
      return;
    }

    setIsLoggedIn(true);
    setUserType('student');
    setCurrentUser({ ...student, ...registeredStudents[rollNumber] });
    setCurrentPage('welcome');
    setLoginError('');
  };

  // Handle Teacher Login
  const handleTeacherLogin = (e) => {
    e.preventDefault();
    
    if (!teacherId || !teacherPassword) {
      setLoginError(language === 'bn' ? 'সব ফিল্ড পূরণ করুন' : 'Fill all fields');
      return;
    }

    // Teacher format: SM, HA, MH, TR, RI
    const teacher = teachers.find(t => t.shortCode === teacherId && t.password === teacherPassword);
    
    if (!teacher) {
      setLoginError(language === 'bn' ? 'ভুল শিক্ষক আইডি বা পাসওয়ার্ড' : 'Incorrect Teacher ID or password');
      return;
    }

    setIsLoggedIn(true);
    setUserType('teacher');
    setCurrentUser(teacher);
    setCurrentPage('welcome');
    setLoginError('');
  };

  // Register Student
  const registerStudent = (newRoll, newPassword) => {
    const newRegistered = { ...registeredStudents };
    newRegistered[newRoll] = { password: newPassword, registeredAt: new Date().toISOString() };
    setRegisteredStudents(newRegistered);
    localStorage.setItem('registeredStudents', JSON.stringify(newRegistered));
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentUser(null);
    setCurrentPage('login');
    setRollNumber('');
    setPassword('');
    setTeacherId('');
    setTeacherPassword('');
    setLoginError('');
  };

  // ============== FORMAT TIME ==============
  const formatTime = () => {
    return currentTime.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  const formatDate = () => {
    return currentTime.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatDateBN = () => {
    const months = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    const days = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
    return `${days[currentTime.getDay()]}, ${currentTime.getDate()} ${months[currentTime.getMonth()]} ${currentTime.getFullYear()}`;
  };

  // Get random hadith
  const getTodayHadith = () => {
    const dayIndex = currentTime.getDate() % hadithData.length;
    return hadithData[dayIndex];
  };

  // ============== LOGIN PAGE ==============
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'} transition-colors duration-500`}>
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-blue-500' : 'bg-purple-500'} animate-pulse`}></div>
          <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-indigo-500' : 'bg-blue-500'} animate-pulse`}></div>
        </div>

        <div className={`relative z-10 w-full max-w-md mx-4 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white'} rounded-2xl shadow-2xl p-8 backdrop-blur-sm`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-xl ${isDarkMode ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-gradient-to-br from-purple-500 to-blue-600'} flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform`}>
              <span className="text-3xl">⚡</span>
            </div>
            <h1 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.appName}</h1>
            <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>Faridpur Polytechnic Institute</p>
          </div>

          {/* Controls */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`flex-1 py-2 px-4 rounded-lg ${isDarkMode ? 'bg-slate-700 text-yellow-400' : 'bg-gray-100 text-gray-900'} flex items-center justify-center gap-2 transition-all hover:shadow-lg`}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className={`flex-1 py-2 px-4 rounded-lg ${isDarkMode ? 'bg-slate-700 text-blue-400' : 'bg-gray-100 text-gray-900'} flex items-center justify-center gap-2 transition-all hover:shadow-lg`}
            >
              <Globe size={18} />
              {language.toUpperCase()}
            </button>
          </div>

          {/* Login Tabs */}
          <div className="flex gap-3 mb-6 bg-gray-100 dark:bg-slate-700 p-1 rounded-lg">
            <button
              onClick={() => setUserType('student')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${userType === 'student' ? `${isDarkMode ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 shadow-md'}` : isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}
            >
              {t.studentLogin}
            </button>
            <button
              onClick={() => setUserType('teacher')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${userType === 'teacher' ? `${isDarkMode ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 shadow-md'}` : isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}
            >
              {t.teacherLogin}
            </button>
          </div>

          {/* Login Form */}
          {userType === 'student' && (
            <form onSubmit={handleStudentLogin} className="space-y-4">
              {loginError && (
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'} text-sm animate-pulse`}>
                  {loginError}
                </div>
              )}

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.semester}</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:border-blue-500 transition-colors`}
                >
                  {[1, 2, 3, 4, 5, 6, 7].map(s => (
                    <option key={s} value={s}>Semester {s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.shift}</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:border-blue-500 transition-colors`}
                >
                  <option value="1">Shift 1</option>
                  <option value="2">Shift 2</option>
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.rollNumber}</label>
                <input
                  type="text"
                  placeholder="e.g., 747155"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} focus:outline-none focus:border-blue-500 transition-colors`}
                />
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.password}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} focus:outline-none focus:border-blue-500 transition-colors`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {t.login}
              </button>

              <p className={`text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                Demo Roll: 747155 | First time: Register at Welcome page
              </p>
            </form>
          )}

          {userType === 'teacher' && (
            <form onSubmit={handleTeacherLogin} className="space-y-4">
              {loginError && (
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'} text-sm animate-pulse`}>
                  {loginError}
                </div>
              )}

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.teacherId}</label>
                <select
                  value={teacherId}
                  onChange={(e) => setTeacherId(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:border-blue-500 transition-colors`}
                >
                  <option value="">Select Teacher</option>
                  {teachers.map(teacher => (
                    <option key={teacher.id} value={teacher.shortCode}>{teacher.name} ({teacher.shortCode})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.password}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={teacherPassword}
                  onChange={(e) => setTeacherPassword(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} focus:outline-none focus:border-blue-500 transition-colors`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                {t.login}
              </button>

              <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-blue-900 text-blue-100' : 'bg-blue-100 text-blue-700'} text-xs`}>
                <p className="font-bold mb-2">Demo Teachers:</p>
                <ul className="space-y-1 text-xs">
                  <li>SM (Sohel Molla) - sm123</li>
                  <li>HA (Hanida Akter) - ha123</li>
                  <li>MH (Md. Mostarum Hosen) - mh123</li>
                  <li>TR (Tasfiqur Rahman) - tr123</li>
                  <li>RI (Rabiul Islam) - ri123</li>
                </ul>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ============== WELCOME PAGE ==============
  if (currentPage === 'welcome') {
    const hadith = getTodayHadith();
    
    return (
      <div className={`min-h-screen flex flex-col ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-blue-50 to-indigo-100'}`}>
        {/* Welcome Header */}
        <div className={`${isDarkMode ? 'bg-gradient-to-r from-blue-900 to-indigo-900' : 'bg-gradient-to-r from-blue-600 to-indigo-600'} text-white p-8 text-center`}>
          <h1 className="text-4xl font-bold mb-4">⚡ {t.welcome}!</h1>
          <p className="text-xl mb-2">{currentUser?.name || currentUser?.shortCode}</p>
          <p className="text-blue-100">Faridpur Polytechnic Institute - Electrical Technology</p>
        </div>

        {/* Real-time Information */}
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 p-8`}>
          {/* Current Time Clock */}
          <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-lg p-6 shadow-lg`}>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="text-blue-500" />
              <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.currentTime}</h2>
            </div>
            <div className={`text-4xl font-mono font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'} mb-2`}>
              {formatTime()}
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              {language === 'bn' ? formatDateBN() : formatDate()}
            </p>
          </div>

          {/* Islamic Date & Calendar */}
          <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-lg p-6 shadow-lg`}>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="text-green-500" />
              <h2 className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.islamicDate}</h2>
            </div>
            <p className={`text-3xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>
              {getIslamicDate()}
            </p>
            <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
              Hijri Calendar
            </p>
          </div>
        </div>

        {/* Daily Hadith */}
        <div className={`${isDarkMode ? 'bg-slate-700 border-l-4 border-green-500' : 'bg-white border-l-4 border-green-600'} m-8 p-8 rounded-lg shadow-lg`}>
          <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            📖 {t.dailyHadith}
          </h2>
          
          <div className={`space-y-4 ${isDarkMode ? 'text-slate-200' : 'text-gray-700'}`}>
            <div className="text-right text-lg font-arabic p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900 dark:to-orange-900 rounded">
              {hadith.arabic}
            </div>
            
            <div className="p-4 border-l-4 border-amber-500">
              <p className="font-bold mb-2">{language === 'bn' ? 'বাংলা অর্থ:' : 'Bengali Translation:'}</p>
              <p className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>{hadith.bengali}</p>
            </div>

            <div className="p-4 border-l-4 border-amber-500">
              <p className="font-bold mb-2">English Translation:</p>
              <p className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>{hadith.translation}</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="p-8 text-center">
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all"
          >
            Continue to Dashboard →
          </button>

          <button
            onClick={handleLogout}
            className="ml-4 px-8 py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // ============== DASHBOARD PAGE ==============
  return (
    <div className={`min-h-screen flex ${isDarkMode ? 'bg-slate-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} ${isDarkMode ? 'bg-slate-800 border-r border-slate-700' : 'bg-white border-r border-gray-200'} transition-all duration-300 overflow-y-auto`}>
        <div className="p-4 text-center">
          <span className="text-2xl">⚡</span>
          {sidebarOpen && <p className="text-xs font-bold mt-2">FPPI</p>}
        </div>
        
        <nav className="space-y-2 px-2 py-4">
          {[
            { icon: Home, label: t.dashboard, page: 'dashboard' },
            { icon: BookOpen, label: t.subjects, page: 'subjects' },
            { icon: BarChart3, label: t.marks, page: 'marks' },
            { icon: FileText, label: t.attendance, page: 'attendance' },
            { icon: BookOpen, label: t.resources, page: 'resources' },
            { icon: Upload, label: t.assignments, page: 'assignments' },
            { icon: MessageCircle, label: t.chat, page: 'chat' },
            { icon: Brain, label: t.aiAssistant, page: 'ai' },
            { icon: Users, label: t.teachers, page: 'teachers' },
            { icon: User, label: t.profile, page: 'profile' }
          ].map((item) => (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${currentPage === item.page ? `${isDarkMode ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'}` : `${isDarkMode ? 'text-slate-300 hover:bg-slate-700' : 'text-gray-600 hover:bg-gray-100'}`}`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className={`${isDarkMode ? 'bg-slate-800 border-b border-slate-700' : 'bg-white border-b border-gray-200'} px-6 py-4 flex items-center justify-between`}>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentPage === 'dashboard' ? t.dashboard : currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'}`}
            >
              <Globe size={20} />
            </button>

            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition-all flex items-center gap-2 font-medium"
            >
              <LogOut size={18} />
              {t.logout}
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentPage === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: t.subjects, value: '7', color: 'from-blue-500 to-cyan-500' },
                { label: 'GPA', value: currentUser?.gpa || '3.42', color: 'from-purple-500 to-pink-500' },
                { label: t.attendance, value: '87%', color: 'from-green-500 to-emerald-500' },
                { label: t.assignments, value: '12/15', color: 'from-orange-500 to-red-500' }
              ].map((card, idx) => (
                <div key={idx} className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}>
                  <p className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>{card.label}</p>
                  <p className={`text-3xl font-bold mt-2 bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>{card.value}</p>
                </div>
              ))}
            </div>
          )}

          {currentPage === 'profile' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-8 shadow-lg max-w-2xl`}>
              <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.profile}</h2>
              <div className="space-y-4">
                <div>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Name</p>
                  <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser?.name}</p>
                </div>
                <div>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Roll Number / ID</p>
                  <p className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{currentUser?.rollNo || currentUser?.shortCode}</p>
                </div>
                <div>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>GPA/Rating</p>
                  <p className={`text-xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>{currentUser?.gpa || currentUser?.subject}</p>
                </div>
              </div>
            </div>
          )}

          {currentPage === 'teachers' && (
            <div className="space-y-4">
              {teachers.map((teacher, idx) => (
                <div key={idx} className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{teacher.name}</h3>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>{teacher.subject}</p>
                      <p className={`text-sm mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{teacher.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <a href={`tel:${teacher.phone}`} className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 text-sm">
                        <Phone size={16} />
                      </a>
                      <a href={`https://wa.me/${teacher.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                        <MessageCircle size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Placeholder for other pages */}
          {!['dashboard', 'profile', 'teachers'].includes(currentPage) && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-8 text-center shadow-lg`}>
              <p className={`text-lg ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} section - Coming soon!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ElectricalTechnologyPortal;
