import { useEffect } from 'react';

export default function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const cursorTrail = document.getElementById('cursorTrail');
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursor) {
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    let animationFrameId;
    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      if (cursorTrail) {
        cursorTrail.style.left = trailX + 'px';
        cursorTrail.style.top = trailY + 'px';
      }
      animationFrameId = requestAnimationFrame(animateTrail);
    };
    animateTrail();

    const hoverTargets = 'a, button, [role="button"], .project__expand-trigger, .tag, .social-link';
    const textTargets = 'p, h1, h2, h3';

    const onMouseEnterHover = () => document.body.classList.add('cursor--hover');
    const onMouseLeaveHover = () => document.body.classList.remove('cursor--hover');
    const onMouseEnterText = () => document.body.classList.add('cursor--text');
    const onMouseLeaveText = () => document.body.classList.remove('cursor--text');

    const addListeners = () => {
      document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterHover);
        el.addEventListener('mouseleave', onMouseLeaveHover);
      });
      document.querySelectorAll(textTargets).forEach(el => {
        el.addEventListener('mouseenter', onMouseEnterText);
        el.addEventListener('mouseleave', onMouseLeaveText);
      });
    };

    // Need a slight delay to allow children to render
    setTimeout(addListeners, 500);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      document.querySelectorAll(hoverTargets).forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterHover);
        el.removeEventListener('mouseleave', onMouseLeaveHover);
      });
      document.querySelectorAll(textTargets).forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnterText);
        el.removeEventListener('mouseleave', onMouseLeaveText);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor" id="cursor"></div>
      <div className="cursor-trail" id="cursorTrail"></div>
    </>
  );
}
