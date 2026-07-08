import { useEffect } from 'react';

export default function useMouseGlow() {
  useEffect(() => {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);

    let timeout;

    const move = (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      glow.style.opacity = '1';
      clearTimeout(timeout);
    };

    const leave = () => {
      timeout = setTimeout(() => {
        glow.style.opacity = '0';
      }, 300);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
      glow.remove();
    };
  }, []);
}
