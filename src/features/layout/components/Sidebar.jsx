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
          className="fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity backdrop-blur-sm"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={clsx(
          "fixed inset-y-0 left-0 z-50 w-[280px] bg-zinc-950 border-r border-zinc-800/50 flex flex-col transition-transform duration-300 ease-in-out md:static md:translate-x-0 shadow-none",
          !isSidebarOpen && "-translate-x-full md:-ml-[280px]"
        )}
      >
        <div className="p-4 flex items-center justify-between">
          <button 
            className="flex-1 flex items-center justify-start gap-3 bg-zinc-800/50 hover:bg-zinc-800 text-zinc-200 py-2.5 px-4 rounded-full font-medium transition-all duration-200 border border-zinc-700/50"
            onClick={() => { /* New Chat Logic */ }}
          >
            <div className="bg-zinc-700/80 p-1 rounded-full text-zinc-100 flex items-center justify-center">
                <Plus size={16} strokeWidth={2.5} />
            </div>
            <span className="text-sm">New Chat</span>
          </button>
          
          {/* Mobile close button */}
          <button 
            className="md:hidden ml-2 p-2 text-zinc-400 hover:text-zinc-100 transition-colors"
            onClick={() => dispatch(setSidebarOpen(false))}
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pb-2">
            <div className="relative group">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
                <input 
                    type="text" 
                    placeholder="Search history..."
                    className="w-full bg-zinc-900/50 border border-zinc-800/80 rounded-xl py-2 pl-9 pr-3 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 focus:bg-zinc-800/50 transition-all duration-200"
                />
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4 scrollbar-thin">
          <div>
            <h3 className="px-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-2">Today</h3>
            <ul className="space-y-[2px]">
              {/* Mock history items */}
              <li>
                <button className="w-full text-left px-3 py-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 rounded-lg font-medium text-sm flex items-center gap-3 transition-colors duration-200 group">
                  <MessageSquare size={16} className="text-zinc-500 group-hover:text-zinc-400" />
                  <span className="truncate">React Feature Splitting</span>
                </button>
              </li>
              <li>
                <button className="w-full text-left px-3 py-2.5 text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 rounded-lg font-medium text-sm flex items-center gap-3 transition-colors duration-200 group">
                  <MessageSquare size={16} className="text-zinc-500 group-hover:text-zinc-400" />
                  <span className="truncate">TanStack Query Optimistic</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-3">
          <button className="w-full text-left px-3 py-3 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/80 rounded-xl font-medium text-sm flex items-center gap-3 transition-colors duration-200">
            <div className="bg-zinc-800 p-1.5 rounded-lg border border-zinc-700/50">
                <Settings size={16} />
            </div>
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
