'use client';

import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  showCursor?: boolean;
  className?: string;
}

const Typewriter: React.FC<TypewriterProps> = ({ 
  text, 
  speed = 50, 
  showCursor = true,
  className = ""
}) => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    setDisplayText('');
    setIsTyping(true);

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(prev => prev + text.charAt(index));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <div className={`relative ${className}`}>
      <pre className="whitespace-pre-wrap text-base leading-relaxed font-sans text-left">
        {displayText}
        {showCursor && (
          <span 
            className={`inline-block w-0.5 h-6 bg-primary ml-1 ${
              isTyping ? 'animate-pulse' : ''
            }`}
          />
        )}
      </pre>
    </div>
  );
};

export default Typewriter;
