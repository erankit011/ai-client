import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar, setSidebarOpen } from '../layoutSlice';
import { MessageSquare, Plus, Settings, X, Search } from 'lucide-react';
import clsx from 'clsx';

const Sidebar = () => {
  const isSidebarOpen = useSelector((state) => state.layout.isSidebarOpen);
  const dispatch = useDispatch();

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-brand-dark/20 z-40 md:hidden transition-opacity backdrop-blur-sm cursor-pointer"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-[280px] bg-[#F0EAD6] border-r border-brand-dark/10 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 shadow-none",
          !isSidebarOpen && "-translate-x-full md:-ml-[280px]"
        )}
      >
        <div className="p-4 flex items-center justify-between">
          <button 
            className="flex-1 flex items-center justify-start gap-3 bg-brand-dark/5 hover:bg-brand-hover hover:text-[#F0EAD6] text-brand-dark py-2.5 px-4 rounded-full font-medium transition-all duration-200 border border-brand-dark/5 group cursor-pointer"
            onClick={() => { /* New Chat Logic */ }}
          >
            <div className="bg-brand-dark/10 group-hover:bg-white/20 p-1 rounded-full text-brand-dark group-hover:text-[#F0EAD6] flex items-center justify-center transition-colors">
                <Plus size={16} strokeWidth={2.5} />
            </div>
            <span className="text-sm">New Chat</span>
          </button>
          
          {/* Mobile close button */}
          <button 
            className="md:hidden ml-2 p-2 text-brand-dark/60 hover:text-brand-dark transition-colors cursor-pointer"
            onClick={() => dispatch(setSidebarOpen(false))}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pb-2">
            <div className="relative group">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-dark/40 group-focus-within:text-brand-dark transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search history..."
                    className="w-full bg-brand-dark/5 border border-brand-dark/10 rounded-xl py-2 pl-9 pr-3 text-sm text-brand-dark placeholder-brand-dark/40 focus:outline-none focus:border-brand-dark/20 focus:bg-brand-dark/10 transition-all duration-200"
                />
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin">
          <div>
            <h3 className="px-3 text-[11px] font-semibold text-brand-dark/50 uppercase tracking-wider mb-2">Today</h3>
            <ul className="space-y-[2px]">
              {/* Mock history items */}
              <li>
                {/* <button className="cursor-pointer w-full text-left px-3 py-2.5 text-brand-dark/80 hover:bg-brand-dark/10 hover:text-brand-dark rounded-lg font-medium text-sm flex items-center gap-3 transition-colors duration-200 group">
                  <MessageSquare size={16} className="text-brand-dark/50 group-hover:text-brand-dark/80" />
                  <span className="truncate">React Feature Splitting</span>
                </button> */}
              </li>
              <li>
                {/* <button className="cursor-pointer w-full text-left px-3 py-2.5 text-brand-dark/80 hover:bg-brand-dark/10 hover:text-brand-dark rounded-lg font-medium text-sm flex items-center gap-3 transition-colors duration-200 group">
                  <MessageSquare size={16} className="text-brand-dark/50 group-hover:text-brand-dark/80" />
                  <span className="truncate">TanStack Query Optimistic</span>
                </button> */}
              </li>
            </ul>
          </div>
        </div>

        {/* <div className="p-3">
          <button className="cursor-pointer w-full text-left px-3 py-3 text-brand-dark/70 hover:text-brand-dark hover:bg-brand-dark/10 rounded-xl font-medium text-sm flex items-center gap-3 transition-colors duration-200">
            <div className="bg-brand-dark/5 p-1.5 rounded-lg border border-brand-dark/10">
                <Settings size={16} />
            </div>
            <span>Settings</span>
          </button>
        </div> */}
      </aside>
    </>
  );
};

export default Sidebar;
