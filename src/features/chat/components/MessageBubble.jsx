import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';


const MessageBubble = React.memo(({ message }) => {
  const isUser = message.role === 'user';
  const [displayedText, setDisplayedText] = useState(isUser ? message.text : '');

  useEffect(() => {
    if (isUser || !message.text) return;

    // Stream the message word-by-word if it was received in the last 5 seconds
    const isNew = message.timestamp ? (Date.now() - message.timestamp < 5000) : false;

    if (isNew && displayedText.length < message.text.length) {
      // Split text into words and spaces for smooth animation
      const words = message.text.split(/(\s+)/);
      let currentIndex = 0;
      setDisplayedText('');

      const interval = setInterval(() => {
        if (currentIndex < words.length) {
          const nextWord = words[currentIndex];
          if (nextWord !== undefined) {
            setDisplayedText(prev => (prev || '') + nextWord);
          }
          currentIndex++;
        } else {
          clearInterval(interval);
        }
      }, 35); // 35ms delay per word/token

      return () => clearInterval(interval);
    } else {
      setDisplayedText(message.text);
    }
  }, [message, isUser]);

  return (
    <div className={clsx(
      "group w-full text-zinc-100 px-4 md:px-0 py-6",
      !isUser && "bg-zinc-900"
    )}>
      <div className="max-w-3xl mx-auto flex gap-4 md:gap-6">
        {/* User or AI Icon */}
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="w-8 h-8 rounded-full bg-zinc-700/80 flex items-center justify-center border border-zinc-600/50">
              <User size={16} className="text-zinc-300" />
            </div>
          ) : (
            <div className="w-8 h-8 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <Sparkles size={16} className="text-indigo-400" />
            </div>
          )}
        </div>

        {/* Message Bubble Content */}
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm mb-1.5 text-zinc-300">
            {isUser ? 'You' : 'AI Assistant'}
          </div>
          <div
            className={clsx(
              "text-[15px] leading-relaxed",
              isUser ? "text-zinc-200" : "prose prose-invert prose-zinc max-w-none prose-p:leading-relaxed prose-pre:bg-zinc-800/80 prose-pre:border prose-pre:border-zinc-700/50 prose-strong:font-semibold prose-headings:font-semibold prose-a:font-semibold"
            )}
          >
            {isUser ? (
              displayedText
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {displayedText}
              </ReactMarkdown>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export default MessageBubble;
