
import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';

import WeatherApp from './components/WeatherApp';
import StudentListApp from './components/StudentListApp';
import StudentDetail from './components/StudentDetail';
import NewsApp from './components/NewsApp';

const Home: React.FC = () => {
  return (
    <div className="text-center bg-white dark:bg-gray-800 p-10 rounded-lg shadow-xl">
      <h2 className="text-4xl font-bold mb-4">Chào mừng!</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300">
        Vui lòng chọn một bài tập từ thanh điều hướng ở trên để bắt đầu.
      </p>
    </div>
  );
};

const App: React.FC = () => {
  const activeLinkClass = 'bg-blue-600 text-white';
  const inactiveLinkClass = 'bg-white dark:bg-gray-700 dark:text-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white';

  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <header className="bg-white dark:bg-gray-800 shadow-md">
          <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="text-xl md:text-2xl font-bold text-blue-600 dark:text-blue-400">
              React Mini Apps
            </h1>
            <ul className="flex space-x-2 md:space-x-4">
              <li>
                <NavLink 
                  to="/weather" 
                  className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}
                >
                  Bài 1: Thời tiết
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/students" 
                  className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}
                >
                  Bài 2: Sinh viên
                </NavLink>
              </li>
              <li>
                <NavLink 
                  to="/news" 
                  className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300`}
                >
                  Bài 3: Tin tức
                </NavLink>
              </li>
            </ul>
          </nav>
        </header>

        <main className="container mx-auto p-4 md:p-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<WeatherApp />} />
            <Route path="/students" element={<StudentListApp />} />
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/news" element={<NewsApp />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
