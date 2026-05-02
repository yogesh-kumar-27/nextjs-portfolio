'use client';
import { useState, useEffect, useRef } from 'react';

const PHRASES = [
  'Senior .NET Developer',
  'Enterprise App Architect',
  'Automation Engineer',
  'Full-Stack Developer',
  'API Design Expert',
];

export function useTypingEffect() {
  const [displayText, setDisplayText] = useState('');
  const phraseIdx = useRef(0);
  const charIdx = useRef(0);
  const isDeleting = useRef(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    function typeLoop() {
      const current = PHRASES[phraseIdx.current];

      if (isDeleting.current) {
        charIdx.current--;
        setDisplayText(current.substring(0, charIdx.current));
      } else {
        charIdx.current++;
        setDisplayText(current.substring(0, charIdx.current));
      }

      let delay = isDeleting.current ? 60 : 100;

      if (!isDeleting.current && charIdx.current === current.length) {
        delay = 1800;
        isDeleting.current = true;
      } else if (isDeleting.current && charIdx.current === 0) {
        isDeleting.current = false;
        phraseIdx.current = (phraseIdx.current + 1) % PHRASES.length;
        delay = 400;
      }

      timeout = setTimeout(typeLoop, delay);
    }

    timeout = setTimeout(typeLoop, 100);
    return () => clearTimeout(timeout);
  }, []);

  return displayText;
}
