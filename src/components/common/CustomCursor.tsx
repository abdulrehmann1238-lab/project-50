'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'text' | 'view'>('default');
  const [cursorText, setCursorText] = useState('');
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Smooth spring physics for organic movement
  const springConfig = { damping: 40, stiffness: 400, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Enable custom cursor styling class on body
    document.body.classList.add('custom-cursor-active');

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if target is interactive or has custom data attributes
      const isLink = target.closest('a') || target.closest('button') || target.closest('[role="button"]') || target.closest('input') || target.closest('select');
      const viewData = target.closest('[data-cursor="view"]');
      const textData = target.closest('[data-cursor="text"]');
      
      if (viewData) {
        setCursorType('view');
        setCursorText(viewData.getAttribute('data-cursor-text') || 'VIEW');
      } else if (textData) {
        setCursorType('text');
        setCursorText(textData.getAttribute('data-cursor-text') || '');
      } else if (isLink) {
        setCursorType('pointer');
      } else {
        setCursorType('default');
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  if (typeof window === 'undefined') return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-difference hidden lg:flex items-center justify-center rounded-full"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: cursorType === 'pointer' ? 48 : cursorType === 'view' ? 80 : 16,
        height: cursorType === 'pointer' ? 48 : cursorType === 'view' ? 80 : 16,
        backgroundColor: cursorType === 'view' ? 'rgba(245, 245, 243, 0.9)' : 'rgba(245, 245, 243, 1)',
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250 }}
    >
      {cursorType === 'view' && (
        <span className="text-[10px] font-sans font-medium tracking-widest text-black select-none">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
