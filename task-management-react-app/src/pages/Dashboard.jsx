import { useState } from 'react';
import Navbar from '../components/Navbar';
import Board from '../components/Board';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const [openSidebar, setOpenSidebar] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  return (
    <div className="w-full h-screen flex flex-col bg-neutral-200 dark:bg-neutral-950 dark:text-neutral-100 transition-colors duration-300 relative isolate">
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-30 dark:hidden"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>
        <div
          className="absolute inset-0 dark:hidden"
          style={{
            backgroundImage:
              'radial-gradient(rgba(0, 0, 0, 0.1) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        ></div>
      </div>
      <header>
        <Navbar
          setSearchText={setSearchText}
          setSelectedCategory={setSelectedCategory}
        />
      </header>
      <main className="flex flex-1 overflow-hidden relative">
        <button
          onClick={() => setOpenSidebar(!openSidebar)}
          className="absolute left-0 top-80 sm:top-45 md:top-80 z-70 cursor-pointer"
        >
          <i
            className={`bx ${openSidebar ? 'bx-chevrons-left' : 'bx-chevrons-right'} text-blue-500 text-2xl sm:text-xl md:text-2xl`}
          ></i>
        </button>
        <aside
          className={`fixed z-60 left-0 top-0 shadow-md bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-100 h-full transition-transform duration-500 ease-in-out ${openSidebar ? 'translate-x-0 w-10' : '-translate-x-full w-10'}`}
        >
          <Sidebar closeSidebar={() => setOpenSidebar(false)} />
        </aside>
        <section
          className={`flex-1 transition-all duration-500 ease-in-out ${
            openSidebar ? 'ml-10' : 'ml-0'
          }`}
        >
          <Board
            searchText={searchText}
            setSearchText={setSearchText}
            selectedCategory={selectedCategory}
          />
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
