
import React, { useState, useEffect } from 'react';

const useTypewriter = (text: string, speed: number = 50) => {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayText(''); // Reset on text change
    const typingInterval = setInterval(() => {
      if (i < text.length) {
        setDisplayText(prevText => prevText + text.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => {
      clearInterval(typingInterval);
    };
  }, [text, speed]);

  return displayText;
};


interface TypewriterProps {
    text: string;
    speed?: number;
    className?: string;
}

export const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 30, className }) => {
    const displayText = useTypewriter(text, speed);

    return <p className={className}>{displayText}<span className="inline-block w-2 h-4 ml-1 bg-white animate-pulse"></span></p>;
};
