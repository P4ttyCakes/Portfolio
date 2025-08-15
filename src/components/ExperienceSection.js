import React, { useEffect, useRef, useState } from 'react';
import { Container } from 'react-bootstrap';

const EXPERIENCES = [
  {
    role: "Research Assistant",
    company: "University of Michigan",
    date: " May 2025 - Present",
    suit: "♠",
    rank: "1",
    description: "Researching Hazel under Prof. Cyrus Omar @ Future of Programming Lab"
  },
  {
    role: "Software Engineer Intern",
    company: "ClassCrew",
    date: "May 2025 - Present",
    suit: "♥",
    rank: "2",
    description: "Building Social Platform for Umich Study Groups"
  },
  {
    role: "Coding Instructor ",
    company: "ICode",
    date: "Feb 2022 - Feb 2024",
    suit: "♣",
    rank: "3",
    description: "Teaching Students HTML, CSS, and JavaScript, and Python"
  },
  {
    role: "Summer Research Intern ",
    company: "Georgia Tech - Scholar Launch ",
    date: "May 2024 - Sept 2024",
    suit: "♦",
    rank: "4",
    description: "Interned under Dr. Guillermo Goldsztein on analysis of Fastest-Path Algorithms in Python"

  },

  {
    role: "Strategy Analyst ",
    company: "548 Robotics ",
    date: "May 2022 - Sept 2024",
    suit: "♦",
    rank: "5",
    description: "Developed IOS & Android Scouting apps for Competitions"

  },



];

const ExperienceCard = ({ experience, index, isVisible }) => {
  const isRed = experience.suit === '♥' || experience.suit === '♦';
  const cardWidth = 160;
  const gap = 16;
  const centerIndex = 0;
  const startX = -((index - centerIndex) * (cardWidth + gap));

  return (
    <div
      className={`deal-card ${isVisible ? 'deal-visible' : ''}`}
      style={{
        '--deal-delay': `${index * 200}ms`,
        '--start-x': `${startX}px`,
        '--start-y': '0px',
        '--flip-duration': '200ms',
        '--slide-duration': '200ms',
      }}
    >
      <div className="card-inner">
        <div className="card-face card-front">
          <div className="poker-card">
            <div className="corner top-left">
              <span className="rank">{experience.rank}</span>
              <span className={`suit ${isRed ? 'red' : ''}`}>{experience.suit}</span>
            </div>
            <div className="corner bottom-right">
              <span className="rank">{experience.rank}</span>
              <span className={`suit ${isRed ? 'red' : ''}`}>{experience.suit}</span>
            </div>
            <div className={`center-content ${isRed ? 'red' : ''}`}>
              <div className="experience-title">{experience.role}</div>
              <div className="experience-company">{experience.company}</div>
              <div className="experience-date">{experience.date}</div>
              <div className="experience-desc">{experience.description}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section-dark" ref={sectionRef}>
      <Container>
        <h2 className="section-title text-center">Experience</h2>
        <div className="runout experience-runout">
          {EXPERIENCES.map((exp, idx) => (
            <ExperienceCard
              key={exp.company}
              experience={exp}
              index={idx}
              isVisible={isVisible}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
