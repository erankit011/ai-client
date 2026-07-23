import React, { useState, useRef } from 'react';
import { SendHorizontal } from 'lucide-react';
import clsx from 'clsx';

const InputArea = ({ onSendMessage, isTyping }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  const handleSend = () => {
    if (message.trim() && !isTyping) {
      onSendMessage({ text: message.trim() });
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'; // Reset height
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setMessage(e.target.value);
    
    // Dynamically adjust textarea height based on content
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  return (
    <div className="p-4 md:p-6 w-full max-w-3xl mx-auto">
      <div className="relative flex flex-col bg-zinc-800/60 rounded-3xl border border-zinc-700/60 focus-within:border-zinc-600/80 transition-all duration-200 shadow-sm backdrop-blur-xl">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Message AI..."
          className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 px-5 pt-4 pb-14 max-h-[200px] outline-none resize-none overflow-y-auto leading-relaxed text-[15px]"
          rows={1}
          disabled={isTyping}
        />
        <div className="absolute right-3 bottom-3 flex items-center justify-end">
          <button
            onClick={handleSend}
            disabled={!message.trim() || isTyping}
            className={clsx(
              "p-2 rounded-xl flex items-center justify-center transition-all duration-200",
              message.trim() && !isTyping
                ? "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 cursor-pointer shadow-none"
                : "bg-zinc-800 text-zinc-600 cursor-not-allowed border border-zinc-700/50"
            )}
          >
            <SendHorizontal size={18} strokeWidth={2.5} className={isTyping ? "animate-pulse" : ""} />
          </button>
        </div>
      </div>
      <div className="text-center mt-3 text-xs text-zinc-500 tracking-wide">
        AI can make mistakes. Verify important information.
      </div>
    </div>
  );
};

export default InputArea;
