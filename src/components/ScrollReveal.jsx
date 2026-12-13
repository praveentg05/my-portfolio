
import React, { useEffect, useRef } from "react";
import "./ScrollReveal.css";

function ScrollReveal({ children }) {

  const elementRef = useRef(null);

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15
      }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };

  }, []);

  return (
    <div ref={elementRef} className="scroll-reveal">
      {children}
    </div>
  );
}

export default ScrollReveal;
