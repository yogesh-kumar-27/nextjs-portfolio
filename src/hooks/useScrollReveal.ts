'use client';
import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Trigger skill bars inside revealed elements
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
              const el = bar as HTMLElement;
              const w = el.style.getPropertyValue('--w');
              if (w) setTimeout(() => { el.style.width = w; }, 200);
            });
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));

    // Also observe cards for skill bar animation
    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-bar-fill').forEach((bar) => {
              const el = bar as HTMLElement;
              const w = el.style.getPropertyValue('--w');
              if (w) setTimeout(() => { el.style.width = w; }, 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.card').forEach((c) => skillObserver.observe(c));

    // Initialize skill bars to 0
    document.querySelectorAll('.skill-bar-fill').forEach((bar) => {
      (bar as HTMLElement).style.width = '0%';
    });

    return () => {
      observer.disconnect();
      skillObserver.disconnect();
    };
  }, []);
}
