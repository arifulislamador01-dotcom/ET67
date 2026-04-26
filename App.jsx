import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Globe, LogOut, Send, Upload, Bell, User, Phone, MessageCircle, Home, BookOpen, BarChart3, Users, Brain, FileText } from 'lucide-react';

const FPPIEducationalPortal = () => {
  // State Management
  const [currentPage, setCurrentPage] = useState('login');
  const [userType, setUserType] = useState(null); // student, teacher
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState('bn'); // bn, en
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Login form state
  const [semester, setSemester] = useState('1');
  const [shift, setShift] = useState('1');
  const [idNumber, setIdNumber] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  // Student data (36 students from the image)
  const students = [
    { id: 1, rollNo: '747155', name: 'MD. JUBORAJ HOSSEN', gpa: 3.42, semester: 7 },
    { id: 2, rollNo: '747157', name: 'TASFIQUR RAHMAN', gpa: 3.11, semester: 7 },
    { id: 3, rollNo: '747158', name: 'MD. RATUL MONDOL', gpa: 3.32, semester: 7 },
    { id: 4, rollNo: '747161', name: 'MD. SHAKIBUL ISLAM', gpa: 3.03, semester: 7 },
    { id: 5, rollNo: '747162', name: 'SALMAN MRIDHA', gpa: 3.58, semester: 7 },
    { id: 6, rollNo: '747168', name: 'MD JHAT SHEIKH', gpa: 2.8, semester: 7 },
    { id: 7, rollNo: '747173', name: 'LATIFUL ISLAM', gpa: 2.6, semester: 7 },
    { id: 8, rollNo: '747180', name: 'MD. HASIBUL ISLAM', gpa: 3.31, semester: 7 },
    { id: 9, rollNo: '747189', name: 'MD.ALIPUZUR ROHOMAN NAHIN', gpa: 3.05, semester: 7 },
    { id: 10, rollNo: '747192', name: 'MD. IBRAHIM ISLAM', gpa: 3.82, semester: 7 },
    { id: 11, rollNo: '747194', name: 'MD. TARIKUL ISLAM', gpa: 3.81, semester: 7 },
    { id: 12, rollNo: '747195', name: 'DIP K ARMOKER', gpa: 2.64, semester: 7 },
    { id: 13, rollNo: '747201', name: 'MD. ESTLAR HOSEN', gpa: 3.18, semester: 7 },
    { id: 14, rollNo: '747202', name: 'MD. HARZUL ISLAM', gpa: 3.59, semester: 7 },
    { id: 15, rollNo: '747205', name: 'MD.BILLAL HOSSEN', gpa: 3.53, semester: 7 },
    { id: 16, rollNo: '747213', name: 'MD. MONJIL KHONDOKAR', gpa: 2.98, semester: 7 },
    { id: 17, rollNo: '747217', name: 'MD. ENAMUL SHEIKH', gpa: 3.19, semester: 7 },
    { id: 18, rollNo: '747218', name: 'MD. MAHI (DIS)', gpa: 2.73, semester: 7 },
    { id: 19, rollNo: '747226', name: 'RUMIA AKTER (FEQ)', gpa: 3.44, semester: 7 },
    { id: 20, rollNo: '747228', name: 'MD. ARIFUL ISLAM', gpa: 3.13, semester: 7 },
    { id: 21, rollNo: '747229', name: 'SOHAN SHEIKH', gpa: 3.65, semester: 7 },
    { id: 22, rollNo: '747231', name: 'ABU TALHA', gpa: 3.17, semester: 7 },
    { id: 23, rollNo: '747235', name: 'BIDHAN SAHA', gpa: 3.18, semester: 7 },
    { id: 24, rollNo: '747236', name: 'ASHA KHATUN (FEQ)', gpa: 3.73, semester: 7 },
    { id: 25, rollNo: '747237', name: 'MD. EAMIN HOSSAIN', gpa: 3.2, semester: 7 },
    { id: 26, rollNo: '747253', name: 'ROTINA AKTER (FEQ)', gpa: 3.06, semester: 7 },
    { id: 27, rollNo: '747257', name: 'ROBIN HOSSIN', gpa: 3.15, semester: 7 },
    { id: 28, rollNo: '747258', name: 'AHAD BEPARY', gpa: 3.78, semester: 7 },
    { id: 29, rollNo: '747266', name: 'MD. SIAM MAHMUD', gpa: 2.75, semester: 7 },
    { id: 30, rollNo: '747267', name: 'ARAFIN SIDDIQUE AKASH', gpa: 3.93, semester: 7 },
    { id: 31, rollNo: '747270', name: 'JAHIDUL ISLAM', gpa: 3.44, semester: 7 },
    { id: 32, rollNo: '747277', name: 'JISAN ISLAM', gpa: 2.61, semester: 7 },
    { id: 33, rollNo: '747286', name: 'JAYEDBEEN FAHIM', gpa: 2.94, semester: 7 },
    { id: 34, rollNo: '747288', name: 'S. M MANUR HASAN RIFAT', gpa: 2.84, semester: 7 },
    { id: 35, rollNo: '747303', name: 'MD. SHAKIL AHOMAD RIMON', gpa: 2.65, semester: 7 },
    { id: 36, rollNo: '747306', name: 'MUSTAKIM BILLAH PRANTO', gpa: 3.42, semester: 7 }
  ];

  // Subject data
  const subjects = [
    { code: '25831', name: 'Business Communication', credits: 2, teacher: 'Sohel Molla', shortCode: 'SM' },
    { code: '25843', name: 'Innovation & Entrepreneurship', credits: 2, teacher: 'Hanida Akter', shortCode: 'HA' },
    { code: '26771', name: 'Electrical Machines-II', credits: 3, teacher: 'Md. Mostarum Hosen', shortCode: 'MH' },
    { code: '26772', name: 'Transmission and Distribution of Electrical', credits: 3, teacher: 'Tasfiqur Rahman', shortCode: 'TR' },
    { code: '26773', name: 'Switch Gear and Protection', credits: 3, teacher: 'Rabiul Islam', shortCode: 'RI' },
    { code: '26774', name: 'Electrical Engineering Project-III', credits: 6, teacher: 'Racaud Karim', shortCode: 'RK' },
    { code: '26875', name: 'Automation Engineering & PLC', credits: 3, teacher: 'TafsiqurRahman', shortCode: 'TR' }
  ];

  // Translations
  const translations = {
    bn: {
      appName: 'ফরিদপুর পলিটেকনিক ইনস্টিটিউট',
      tagline: 'শিক্ষার্থী পোর্টাল',
      login: 'লগইন করুন',
      logout: 'লগ আউট',
      semester: 'সেমিস্টার',
      shift: 'শিফট',
      idNumber: 'রোল নম্বর / আইডি',
      password: 'পাসওয়ার্ড',
      studentLogin: 'শিক্ষার্থী লগইন',
      teacherLogin: 'শিক্ষক লগইন',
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
      welcome: 'স্বাগতম',
      notifications: 'বিজ্ঞপ্তি',
      noNotifications: 'কোনো বিজ্ঞপ্তি নেই'
    },
    en: {
      appName: 'Faridpur Polytechnic Institute',
      tagline: 'Student Portal',
      login: 'Login',
      logout: 'Logout',
      semester: 'Semester',
      shift: 'Shift',
      idNumber: 'Roll / ID',
      password: 'Password',
      studentLogin: 'Student Login',
      teacherLogin: 'Teacher Login',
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
      welcome: 'Welcome',
      notifications: 'Notifications',
      noNotifications: 'No notifications'
    }
  };

  const t = translations[language];

  // Handle Login
  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!idNumber || !password) {
      setLoginError(language === 'bn' ? 'সব ফিল্ড পূরণ করুন' : 'Please fill all fields');
      return;
    }

    // Simple validation
    const student = students.find(s => s.rollNo === idNumber);
    if (!student) {
      setLoginError(language === 'bn' ? 'শিক্ষার্থী খুঁজে পাওয়া যায়নি' : 'Student not found');
      return;
    }

    setIsLoggedIn(true);
    setUserType('student');
    setLoginError('');
    setIdNumber('');
    setPassword('');
    setCurrentPage('dashboard');
  };

  // Handle Teacher Login
  const handleTeacherLogin = (e) => {
    e.preventDefault();
    if (password === 'teacher123') {
      setIsLoggedIn(true);
      setUserType('teacher');
      setLoginError('');
      setPassword('');
      setCurrentPage('dashboard');
    } else {
      setLoginError(language === 'bn' ? 'ভুল পাসওয়ার্ড' : 'Incorrect password');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentPage('login');
    setIdNumber('');
    setPassword('');
  };

  // ===== LOGIN PAGE =====
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'} transition-colors duration-500`}>
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-blue-500' : 'bg-purple-500'} animate-pulse`}></div>
          <div className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${isDarkMode ? 'bg-indigo-500' : 'bg-blue-500'} animate-pulse`}></div>
        </div>

        <div className={`relative z-10 w-full max-w-md mx-4 ${isDarkMode ? 'bg-slate-800 border border-slate-700' : 'bg-white'} rounded-2xl shadow-2xl p-8 backdrop-blur-sm`}>
          {/* Header */}
          <div className="text-center mb-8">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-xl ${isDarkMode ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-gradient-to-br from-purple-500 to-blue-600'} flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform`}>
              <span className="text-2xl font-bold text-white">FP</span>
            </div>
            <h1 className={`text-2xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{t.appName}</h1>
            <p className={isDarkMode ? 'text-slate-400' : 'text-gray-600'}>{t.tagline}</p>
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
          {userType && (
            <form onSubmit={userType === 'student' ? handleLogin : handleTeacherLogin} className="space-y-4">
              {/* Error Message */}
              {loginError && (
                <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'} text-sm animate-pulse`}>
                  {loginError}
                </div>
              )}

              {userType === 'student' ? (
                <>
                  {/* Semester */}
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

                  {/* Shift */}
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

                  {/* Roll Number */}
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.idNumber}</label>
                    <input
                      type="text"
                      placeholder="e.g., 747155"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                  </div>
                </>
              ) : null}

              {/* Password */}
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-gray-700'}`}>{t.password}</label>
                <input
                  type="password"
                  placeholder={userType === 'student' ? '****' : 'teacher123'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} focus:outline-none focus:border-blue-500 transition-colors`}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full py-3 px-4 rounded-lg font-bold text-white ${userType === 'student' ? 'bg-gradient-to-r from-blue-500 to-indigo-600' : 'bg-gradient-to-r from-indigo-500 to-purple-600'} hover:shadow-xl transform hover:scale-105 transition-all duration-300`}
              >
                {t.login}
              </button>

              {userType === 'student' && (
                <p className={`text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  Demo: 747155
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    );
  }

  // ===== MAIN DASHBOARD =====
  return (
    <div className={`flex h-screen ${isDarkMode ? 'bg-slate-900' : 'bg-gray-50'} transition-colors duration-300`}>
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} ${isDarkMode ? 'bg-slate-800 border-r border-slate-700' : 'bg-white border-r border-gray-200'} transition-all duration-300 overflow-y-auto`}>
        {/* Logo */}
        <div className={`p-4 ${sidebarOpen ? 'h-20 flex items-center gap-3' : 'h-20 flex items-center justify-center'}`}>
          <div className={`w-10 h-10 rounded-lg ${isDarkMode ? 'bg-gradient-to-br from-blue-500 to-indigo-600' : 'bg-gradient-to-br from-purple-500 to-blue-600'} flex items-center justify-center flex-shrink-0`}>
            <span className="text-lg font-bold text-white">FP</span>
          </div>
          {sidebarOpen && <span className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>FPPI</span>}
        </div>

        {/* Navigation */}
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
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className={`p-2 rounded-lg ${isDarkMode ? 'hover:bg-slate-700' : 'hover:bg-gray-100'}`}>
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
              {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700 text-yellow-400' : 'bg-gray-100 text-gray-600'} hover:shadow-lg transition-all`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'bn' ? 'en' : 'bn')}
              className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700' : 'bg-gray-100'} ${isDarkMode ? 'text-blue-400' : 'text-gray-600'} hover:shadow-lg transition-all`}
            >
              <Globe size={20} />
            </button>

            {/* Notifications */}
            <button className={`p-2 rounded-lg relative ${isDarkMode ? 'bg-slate-700 text-yellow-400' : 'bg-gray-100 text-gray-600'} hover:shadow-lg transition-all`}>
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Logout */}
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
          {/* Dashboard Page */}
          {currentPage === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: t.subjects, value: '7', color: 'from-blue-500 to-cyan-500' },
                { label: t.marks, value: '3.42', color: 'from-purple-500 to-pink-500' },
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

          {/* Subjects Page */}
          {currentPage === 'subjects' && (
            <div className="space-y-4">
              {subjects.map((subject, idx) => (
                <div key={idx} className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{subject.name}</h3>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Code: {subject.code} | Credits: {subject.credits}</p>
                      <p className={`text-sm mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>Teacher: {subject.teacher}</p>
                    </div>
                    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">View</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Marks/Results Page */}
          {currentPage === 'marks' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Semester 7 Results</h3>
              <div className="space-y-4">
                {subjects.slice(0, 5).map((subject, idx) => (
                  <div key={idx} className={`flex items-center justify-between p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <div>
                      <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{subject.name}</p>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Code: {subject.code}</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>{(75 + Math.random() * 25).toFixed(1)}</p>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Out of 100</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Attendance Page */}
          {currentPage === 'attendance' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Attendance Record</h3>
              <div className="space-y-4">
                {subjects.slice(0, 5).map((subject, idx) => {
                  const attendance = Math.floor(50 + Math.random() * 50);
                  let status = attendance < 50 ? 'danger' : attendance < 80 ? 'normal' : 'good';
                  const statusColor = status === 'danger' ? 'bg-red-500' : status === 'normal' ? 'bg-yellow-500' : 'bg-green-500';
                  const statusText = status === 'danger' ? 'Warning' : status === 'normal' ? 'Normal' : 'Excellent';
                  
                  return (
                    <div key={idx} className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                      <div className="flex items-center justify-between mb-2">
                        <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{subject.name}</p>
                        <span className={`${statusColor} text-white text-xs px-3 py-1 rounded-full font-semibold`}>{statusText}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 bg-gray-300 rounded-full h-3 overflow-hidden">
                          <div style={{ width: `${attendance}%` }} className={`h-full ${statusColor}`}></div>
                        </div>
                        <p className={`font-bold text-lg ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{attendance}%</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Resources Page */}
          {currentPage === 'resources' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Learning Resources</h3>
              <div className="space-y-4">
                <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>📚 Study Notes</h4>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Access compiled notes for all subjects</p>
                </div>
                <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>🎥 Video Lectures</h4>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Watch recorded lectures and tutorials</p>
                </div>
                <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                  <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>⚡ Circuit Diagrams (1000+)</h4>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Interactive circuit diagrams with animations</p>
                </div>
              </div>
            </div>
          )}

          {/* Assignments Page */}
          {currentPage === 'assignments' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Assignments & Jobs</h3>
              <div className="space-y-4">
                {[1, 2, 3].map((item, idx) => (
                  <div key={idx} className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Assignment {item}</p>
                        <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Due: 2026-05-15</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${idx === 0 ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                        {idx === 0 ? '✓ Submitted' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Chat Page */}
          {currentPage === 'chat' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Chat Room</h3>
              <div className={`h-96 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-100'} rounded-lg p-4 mb-4 flex flex-col justify-between`}>
                <div className="space-y-4 mb-4">
                  <div className="flex justify-start">
                    <div className={`${isDarkMode ? 'bg-slate-500' : 'bg-gray-300'} rounded-lg px-4 py-2 max-w-xs`}>
                      <p className={isDarkMode ? 'text-white' : 'text-gray-900'}>Hello everyone! 👋</p>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-blue-500 rounded-lg px-4 py-2 max-w-xs">
                      <p className="text-white">Hi! How's the project going?</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className={`flex-1 px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-500 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:border-blue-500`}
                  />
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* AI Assistant Page */}
          {currentPage === 'ai' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>AI Learning Assistant</h3>
              <p className={`mb-4 ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Ask any question related to your subjects and get instant answers!</p>
              <div className={`h-96 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-100'} rounded-lg p-4 mb-4 flex flex-col justify-between`}>
                <div className="space-y-4 mb-4">
                  <div className="flex justify-start">
                    <div className={`${isDarkMode ? 'bg-blue-600' : 'bg-blue-100'} rounded-lg px-4 py-2 max-w-xs`}>
                      <p className={isDarkMode ? 'text-white' : 'text-blue-900'}>Ask me anything about electrical engineering!</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="What would you like to know?"
                    className={`flex-1 px-4 py-2 rounded-lg border-2 ${isDarkMode ? 'bg-slate-700 border-slate-500 text-white' : 'bg-white border-gray-300'} focus:outline-none focus:border-blue-500`}
                  />
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Teachers Page */}
          {currentPage === 'teachers' && (
            <div className="space-y-4">
              {[
                { name: 'Sohel Molla', code: 'SM', phone: '+880 1700000001', subject: 'Business Communication' },
                { name: 'Hanida Akter', code: 'HA', phone: '+880 1700000002', subject: 'Innovation & Entrepreneurship' },
                { name: 'Md. Mostarum Hosen', code: 'MH', phone: '+880 1700000003', subject: 'Electrical Machines-II' },
                { name: 'Tasfiqur Rahman', code: 'TR', phone: '+880 1700000004', subject: 'Transmission & Distribution' },
                { name: 'Rabiul Islam', code: 'RI', phone: '+880 1700000005', subject: 'Switch Gear & Protection' }
              ].map((teacher, idx) => (
                <div key={idx} className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg hover:shadow-xl transition-all`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{teacher.name}</h3>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>{teacher.subject}</p>
                      <p className={`text-sm mt-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{teacher.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm flex items-center gap-2">
                        <Phone size={16} />
                        Call
                      </button>
                      <button className="px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm flex items-center gap-2">
                        <MessageCircle size={16} />
                        WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Profile Page */}
          {currentPage === 'profile' && (
            <div className={`${isDarkMode ? 'bg-slate-700' : 'bg-white'} rounded-xl p-6 shadow-lg max-w-2xl`}>
              <h3 className={`text-xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Student Profile</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-3xl font-bold">
                    MD
                  </div>
                  <div>
                    <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>MD. JUBORAJ HOSSEN</p>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Roll: 747155</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Semester</p>
                    <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>7</p>
                  </div>
                  <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>CGPA</p>
                    <p className={`text-2xl font-bold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>3.42</p>
                  </div>
                  <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Department</p>
                    <p className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Electrical</p>
                  </div>
                  <div className={`p-4 ${isDarkMode ? 'bg-slate-600' : 'bg-gray-50'} rounded-lg`}>
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-gray-600'}`}>Shift</p>
                    <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>1</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FPPIEducationalPortal;
