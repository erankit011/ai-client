import React, { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import { Sparkles } from 'lucide-react';

// Shows a pulsing animation while the AI is generating a response
// Shows a pulsing animation while the AI is generating a response
const LoadingBubble = () => (
  <div className="w-full px-3 md:px-6 py-4 md:py-6">
    <div className="max-w-3xl mx-auto flex w-full justify-start">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-2 mt-2">
          <div className="h-4 w-3/4 rounded-full bg-gradient-to-r from-brand-dark/20 via-brand-dark/10 to-brand-dark/20 animate-[pulse_1.5s_ease-in-out_infinite] bg-[length:200%_100%]"></div>
          <div className="h-4 w-1/2 rounded-full bg-gradient-to-r from-brand-dark/20 via-brand-dark/10 to-brand-dark/20 animate-[pulse_1.5s_ease-in-out_infinite_0.2s] bg-[length:200%_100%]"></div>
        </div>
      </div>
    </div>
  </div>
);

const ChatArea = ({ messages, isLoading, isTyping }) => {
  const scrollRef = useRef(null);

  // Automatically scroll down whenever new messages are added, AI is typing, or text is streaming
  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    };

    // Scroll immediately when dependencies change
    scrollToBottom();

    // Set up a MutationObserver to watch for any changes inside the chat container (like streaming text)
    const observer = new MutationObserver(() => {
      scrollToBottom();
    });

    if (scrollRef.current) {
      observer.observe(scrollRef.current, { childList: true, subtree: true, characterData: true });
    }

    return () => observer.disconnect();
  }, [messages, isTyping]);

  // Show a loading screen while fetching initial chat history from the server
  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-brand-dark/50 font-medium space-y-4">
        <Sparkles size={24} className="animate-pulse text-brand-dark/40" />
        <div>Loading chat history...</div>
      </div>
    );
  }

  // Show a welcome screen if there are no messages in the chat history
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-brand-dark/50 space-y-4 px-4">
        <div className="bg-brand-dark/5 p-4 rounded-2xl border border-brand-dark/10 mb-4">
          <Sparkles size={32} className="text-brand-dark/60" />
        </div>
        <div className="text-2xl font-semibold text-brand-dark/80">How can I help you today?</div>
        {/* <div className="text-sm text-brand-dark/50">Start a conversation by typing a message below.</div> */}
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
