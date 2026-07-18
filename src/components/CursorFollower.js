import React, { useEffect, useRef } from 'react';

const CursorFollower = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let rafId = null;

    const move = (x, y) => {
      mouseX = x; mouseY = y;
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    function render(){
      if (!el) return;
      el.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      rafId = null;
    }

    const onMove = (e) => move(e.clientX, e.clientY);
    const onEnterInteractive = () => el.classList.add('big');
    const onLeaveInteractive = () => el.classList.remove('big');

    window.addEventListener('mousemove', onMove);
    // enlarge cursor on hover of interactive elements
    document.addEventListener('mouseover', (e) => {
      const target = e.target;
      if (!target) return;
      if (target.closest && target.closest('.interactive, a, button, .contact-method')) onEnterInteractive();
      else onLeaveInteractive();
    });

    // hide on touch devices
    const onTouchStart = () => el.classList.add('hidden');
    window.addEventListener('touchstart', onTouchStart, {passive:true});

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onTouchStart);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={ref} className="cursor-follower" aria-hidden="true" />;
};

export default CursorFollower;
