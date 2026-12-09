import React, { useEffect, useRef } from 'react';
import './cursor.css';

function placeCursor(element, clientX, clientY) {
  if (!element) return;
  const x = clientX - element.offsetWidth / 2;
  const y = clientY - element.offsetHeight / 2;
  element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

const CustomCursor = () => {
  const secondaryCursor = useRef(null);
  const mainCursor = useRef(null);

  useEffect(() => {
    const move = (event) => {
      placeCursor(secondaryCursor.current, event.clientX, event.clientY);
      placeCursor(mainCursor.current, event.clientX, event.clientY);
    };

    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, []);

  return (
    <div>
      <div className="main-cursor" ref={mainCursor}></div>
      <div className="secondary-cursor" ref={secondaryCursor}></div>
    </div>
  );
};

export default CustomCursor;
