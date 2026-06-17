import { useState, useEffect } from 'react';
import Avatar from '../assets/Avatar.jpeg';

const Navbar = ({ setSearchText, setSelectedCategory, selectedCategory }) => {
  const [darkMode, setDarkMode] = useState(() => {
    // Load saved preference or default to false
    return localStorage.getItem('darkMode') === 'true' ? true : false;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed flex w-full shadow-md h-20 sm:h-10 md:h-15 items-center justify-between pl-10 pr-3 sm:pr-5 z-50 bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 transition-colors duration-300"
    >
      <div className="flex items-center gap-1 md:gap-2">
        <button
          aria-label="a hamburger icon opens sub-menu"
          className="flex items-center"
        >
          <i className="bx bx-menu text-md md:text-xl lg:text-2xl cursor-pointer"></i>
        </button>
        <h1 className="font-semibold text-sm sm:text-base md:text-xl lg:text-2xl">
          My Project Board
        </h1>
      </div>
      <div className="flex gap-3 md:gap-5 items-center">
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <div
            aria-label="task search"
            className="flex items-center border border-gray-300 shadow-md rounded-sm w-45 sm:w-50 md:w-65 lg:w-80 h-7 lg:h-9 mx-1 transition-colors duration-300"
          >
            <i className="bx bx-search px-1 text-sm sm:text-base md:text-xl"></i>
            <input
              type="text"
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search task..."
              className="text-sm sm:text-xs md:text-base w-35 sm:w-40 md:w-50 lg:w-65 h-5 placeholder:text-xs sm:placeholder:text-sm md:placeholder:text-md focus:outline-0"
            />
          </div>
          <div className="flex items-center justify-center text-[10px] sm:text-xs md:text-sm">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className=" rounded border h-6 md:h-7 lg:h-9 px-1 border-neutral-300 bg-white dark:bg-neutral-800"
            >
              <option value="ALL">All categories</option>
              <option value="Design">Design</option>
              <option value="Backend">Backend</option>
              <option value="Frontend">Frontend</option>
              <option value="UI-UX">UI-UX</option>
            </select>
          </div>
        </div>
        <button
          aria-label="dark mode toggle"
          onClick={() => setDarkMode(!darkMode)}
          className="flex items-center justify-center text-yellow-500 hover:text-amber-600 transition-colors"
        >
          <i
            className={`bx bx-${darkMode ? 'sun' : 'moon'} cursor-pointer text-base sm:text-xl md:text-2xl lg:text-3xl`}
          />
        </button>
        <div aria-label="avatar image">
          <img
            src={Avatar}
            alt="User avatar"
            className="w-7 md:w-7 lg:w-10 h-7 md:h-7 lg:h-10 rounded-full border"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
