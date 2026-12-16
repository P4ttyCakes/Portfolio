import React, { useState, useEffect } from 'react';
import { SECTIONS } from '../config/sections';

const SectionSidebar = () => {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    // A section is active while it crosses a line 35% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActiveId(hit.target.id);
      },
      { rootMargin: '-35% 0px -65% 0px', threshold: 0 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="section-sidebar" aria-label="Page sections">
      <div className="section-sidebar-inner">
        {SECTIONS.map(({ id, label, suit }) => {
          const isRed = suit === '♥' || suit === '♦';
          return (
            <button
              key={id}
              type="button"
              className={`section-sidebar-item ${activeId === id ? 'active' : ''}`}
              onClick={() => handleClick(id)}
              aria-current={activeId === id ? 'true' : undefined}
              aria-label={`Go to ${label}`}
            >
              <span className="section-sidebar-label">{label}</span>
              <span className={`section-sidebar-suit ${isRed ? 'red' : ''}`}>{suit}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default SectionSidebar;
