import React, { useEffect, useRef } from "react";
import "../Styles/cursorFollower.css";

function CursorFollower() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    let dotX = x;
    let dotY = y;
    let ringX = x;
    let ringY = y;

    const updatePosition = (clientX, clientY) => {
      x = clientX;
      y = clientY;
    };

    const mouseMove = (e) => {
      updatePosition(e.clientX, e.clientY);
    };

    const touchMove = (e) => {
      if (e.touches.length > 0) {
        updatePosition(
          e.touches[0].clientX,
          e.touches[0].clientY
        );
      }
    };

    const touchStart = (e) => {
      if (e.touches.length > 0) {
        updatePosition(
          e.touches[0].clientX,
          e.touches[0].clientY
        );

        ring.classList.add("cursor_active");
        dot.classList.add("cursor_active");
      }
    };

    const touchEnd = () => {
      ring.classList.remove("cursor_active");
      dot.classList.remove("cursor_active");
    };

    const animate = () => {
      dotX += (x - dotX) * 0.3;
      dotY += (y - dotY) * 0.3;

      ringX += (x - ringX) * 0.12;
      ringY += (y - ringY) * 0.12;

      dot.style.transform =
        `translate3d(${dotX}px, ${dotY}px, 0)`;

      ring.style.transform =
        `translate3d(${ringX}px, ${ringY}px, 0)`;

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("touchmove", touchMove, {
      passive: true,
    });

    window.addEventListener("touchstart", touchStart, {
      passive: true,
    });

    window.addEventListener("touchend", touchEnd);

    const animation = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("touchmove", touchMove);
      window.removeEventListener("touchstart", touchStart);
      window.removeEventListener("touchend", touchEnd);

      cancelAnimationFrame(animation);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor_ring" />
      <div ref={dotRef} className="cursor_dot" />
    </>
  );
}

export default CursorFollower;