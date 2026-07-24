import React, { Suspense, lazy } from 'react';
import { useDispatch } from 'react-redux';
import { Menu, Sparkles } from 'lucide-react';
import InputArea from './features/chat/components/InputArea';
import { useChat } from './features/chat/useChat';
import { toggleSidebar } from './features/layout/layoutSlice';

import Sidebar from './features/layout/components/Sidebar';
import ChatArea from './features/chat/components/ChatArea';

function App() {
  // Access global chat state and functions
  const { chatHistory, isLoading, isTyping, sendMessage } = useChat();
  
  // Hook to dispatch Redux actions
  const dispatch = useDispatch();

  return (
    <div className="flex h-[100dvh] bg-brand-bg text-brand-dark overflow-hidden font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col min-w-0 relative bg-brand-bg">
        {/* Mobile header with sidebar toggle button */}
        <header className="md:hidden flex items-center p-4 border-b border-brand-dark/10 bg-brand-bg z-10 sticky top-0">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="cursor-pointer p-2 -ml-2 text-brand-dark/60 hover:text-brand-dark rounded-md transition-colors hover:bg-brand-dark/5"
          >
            <Menu size={24} />
          </button>
          <span className="font-semibold text-lg ml-2 tracking-tight">Chat</span>
        </header>

        <ChatArea messages={chatHistory} isLoading={isLoading} isTyping={isTyping} />

        <InputArea onSendMessage={sendMessage} isTyping={isTyping} />
      </main>
    </div>
  );
}

export default App;
