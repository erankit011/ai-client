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
    <div className="p-3 md:p-6 w-full max-w-3xl mx-auto">
      <div className="relative flex items-end bg-white rounded-full border border-brand-dark/20 focus-within:border-brand-dark/40 transition-all duration-200 pr-2 md:pr-3">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          placeholder="Message AI..."
          className="w-full bg-transparent text-brand-dark placeholder-brand-dark/40 pl-6 md:pl-7 pr-2 py-3.5 md:py-4 max-h-[150px] md:max-h-[200px] outline-none resize-none overflow-y-auto leading-relaxed text-[15px]"
          rows={1}
          disabled={isTyping}
        />
        <div className="mb-1.5 md:mb-2 mr-1.5 md:mr-2 shrink-0">
          <button
            onClick={handleSend}
            disabled={!message.trim() || isTyping}
            className={clsx(
              "p-2.5 rounded-full flex items-center justify-center transition-all duration-200",
              message.trim() && !isTyping
                ? "bg-brand-hover text-brand-bg hover:bg-brand-dark cursor-pointer"
                : "bg-brand-dark/5 text-brand-dark/30 cursor-not-allowed border border-brand-dark/5"
            )}
          >
            <SendHorizontal size={18} strokeWidth={2.5} className={isTyping ? "animate-pulse" : ""} />
          </button>
        </div>
      </div>
      <div className="text-center mt-3 text-[10px] sm:text-[11px] text-brand-dark/40 tracking-normal font-medium">
        AI can make mistakes. Verify important information.
      </div>
    </div>
  );
};

export default InputArea;
