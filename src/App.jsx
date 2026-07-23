import React, { Suspense, lazy } from 'react';
import { useDispatch } from 'react-redux';
import { Menu, Sparkles } from 'lucide-react';
import InputArea from './features/chat/components/InputArea';
import { useChat } from './features/chat/useChat';
import { toggleSidebar } from './features/layout/layoutSlice';

// Lazy load components to improve initial load time
const Sidebar = lazy(() => import('./features/layout/components/Sidebar'));
const ChatArea = lazy(() => import('./features/chat/components/ChatArea'));

// Fallback UI shown while lazy components are loading
const LoadingFallback = () => (
  <div className="flex-1 flex items-center justify-center bg-zinc-900 h-full w-full">
    <Sparkles size={24} className="animate-pulse text-zinc-600" />
  </div>
);

function App() {
  // Access global chat state and functions
  const { chatHistory, isLoading, isTyping, sendMessage } = useChat();
  
  // Hook to dispatch Redux actions
  const dispatch = useDispatch();

  return (
    <div className="flex h-screen bg-zinc-900 text-zinc-100 overflow-hidden font-sans">
      <Suspense fallback={<LoadingFallback />}>
        <Sidebar />
      </Suspense>

      <main className="flex-1 flex flex-col min-w-0 relative bg-zinc-900">
        {/* Mobile header with sidebar toggle button */}
        <header className="md:hidden flex items-center p-4 border-b border-zinc-800/80 bg-zinc-900 z-10 sticky top-0">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 -ml-2 text-zinc-400 hover:text-zinc-100 rounded-md transition-colors"
          >
            <Menu size={24} />
          </button>
          <span className="font-semibold text-lg ml-2 tracking-tight">Chat</span>
        </header>

        <Suspense fallback={<LoadingFallback />}>
          <ChatArea messages={chatHistory} isLoading={isLoading} isTyping={isTyping} />
        </Suspense>

        <InputArea onSendMessage={sendMessage} isTyping={isTyping} />
      </main>
    </div>
  );
}

export default App;
