import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { Sparkles } from 'lucide-react';

// Shows a pulsing animation while the AI is generating a response
const LoadingBubble = () => (
  <div className="group w-full text-zinc-100 px-4 md:px-0 py-6 bg-zinc-900">
    <div className="max-w-3xl mx-auto flex gap-4 md:gap-6">
      <div className="flex-shrink-0 mt-1">
        <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
          <Sparkles size={16} className="text-indigo-400 animate-pulse" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm mb-1.5 text-zinc-300">
          AI Assistant
        </div>
        <div className="flex flex-col gap-2 mt-3 max-w-sm">
          <div className="h-4 w-3/4 rounded-full bg-gradient-to-r from-zinc-700/50 via-zinc-600/50 to-zinc-700/50 animate-[pulse_1.5s_ease-in-out_infinite] bg-[length:200%_100%]"></div>
          <div className="h-4 w-1/2 rounded-full bg-gradient-to-r from-zinc-700/50 via-zinc-600/50 to-zinc-700/50 animate-[pulse_1.5s_ease-in-out_infinite_0.2s] bg-[length:200%_100%]"></div>
        </div>
      </div>
    </div>
  </div>
);

const ChatArea = ({ messages, isLoading, isTyping }) => {
  const scrollRef = useRef(null);

  // Automatically scroll down whenever new messages are added or when the AI starts typing
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Show a loading screen while fetching initial chat history from the server
  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 font-medium space-y-4">
        <Sparkles size={24} className="animate-pulse text-zinc-600" />
        <div>Loading chat history...</div>
      </div>
    );
  }

  // Show a welcome screen if there are no messages in the chat history
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-zinc-500 space-y-4 px-4">
        <div className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50 mb-4">
          <Sparkles size={32} className="text-zinc-400" />
        </div>
        <div className="text-2xl font-semibold text-zinc-300">How can I help you today?</div>
        <div className="text-sm text-zinc-500">Start a conversation by typing a message below.</div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 overflow-y-auto scroll-smooth scrollbar-thin"
      ref={scrollRef}
    >
      <div className="flex flex-col w-full pb-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isTyping && <LoadingBubble />}
      </div>
    </div>
  );
};

export default ChatArea;
