import { useEffect, useRef } from 'react';

export default function Hero() {
  const decorRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      if (decorRef.current) {
        const decorations = decorRef.current.querySelectorAll('.decoration');
        decorations.forEach((decoration, index) => {
          const speed = (index + 1) * 0.1;
          decoration.style.transform = `translateY(${scrolled * speed}px)`;
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => {
    const systemArchSection = document.querySelector('.system-architecture');
    if (systemArchSection) {
      const headerOffset = 80;
      const elementPosition = systemArchSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Bridging Voices, Texts, and Signs</h1>
          <p className="hero-subtitle">
            Empowering communication in Telugu today,<br />
            expanding to every language tomorrow — voice,<br />
            text, and sign at your fingertips.
          </p>
          <button className="cta-button" onClick={handleGetStarted}>Get Started</button>
        </div>
        <div className="hero-decorations" ref={decorRef}>
          <div className="decoration decoration-1"></div>
          <div className="decoration decoration-2"></div>
          <div className="decoration decoration-3"></div>
          <div className="decoration decoration-4"></div>
          <div className="decoration decoration-5"></div>
        </div>
      </div>
    </section>
  );
}
