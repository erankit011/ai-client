import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { User, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';

SyntaxHighlighter.registerLanguage('jsx', jsx);
SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('js', javascript);
SyntaxHighlighter.registerLanguage('css', css);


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
    <div className="w-full px-3 md:px-6 py-4 md:py-6">
      <div className={clsx(
        "max-w-3xl mx-auto flex w-full",
        isUser ? "justify-end" : "justify-start"
      )}>
        <div
          className={clsx(
            isUser
              ? "max-w-[85%] md:max-w-[75%] bg-brand-dark/5 text-brand-dark/90 px-5 py-3.5 rounded-3xl text-[15px] leading-relaxed"
              : "w-full text-[15px] leading-relaxed prose max-w-none prose-p:leading-relaxed prose-strong:font-semibold prose-headings:font-semibold prose-a:font-semibold prose-code:text-brand-dark prose-code:bg-brand-dark/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none"
          )}
        >
          {isUser ? (
            displayedText
          ) : (
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                pre: ({ children }) => <>{children}</>,
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <div className="my-6 rounded-2xl overflow-hidden border border-brand-dark/10 bg-[#FAFAFA]">
                      <div className="flex items-center justify-between px-4 py-2 bg-brand-dark/5 border-b border-brand-dark/10">
                        <span className="text-xs font-semibold text-brand-dark/60 uppercase tracking-widest">{match[1]}</span>
                      </div>
                      <div className="overflow-x-auto text-[13px] leading-relaxed">
                        <SyntaxHighlighter
                          {...props}
                          children={String(children).replace(/\n$/, '')}
                          style={oneLight}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{ margin: 0, padding: '1rem', background: 'transparent' }}
                        />
                      </div>
                    </div>
                  ) : (
                    <code {...props} className={className}>
                      {children}
                    </code>
                  );
                }
              }}
            >
              {displayedText}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  );
});

export default MessageBubble;
