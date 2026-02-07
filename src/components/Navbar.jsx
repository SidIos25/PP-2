import { useState, useEffect, useRef } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const closeDropdown = () => {
    setOpenDropdown(null);
  };

  const handleDropdownHover = (menu, isEntering) => {
    if (window.innerWidth > 768) {
      if (isEntering) {
        setOpenDropdown(menu);
      } else {
        setTimeout(() => setOpenDropdown(null), 80);
      }
    }
  };

  const models = {
    text: ['Text-to-Speech', 'Text-to-Text', 'Text-to-Sign'],
    speech: ['Speech-to-Text', 'Speech-to-Speech', 'Speech-to-Sign'],
    sign: ['Sign-to-Text', 'Sign-to-Speech', 'Sign-to-Sign']
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className={`nav-left ${mobileMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#about" className="nav-link" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </div>

        <div className="nav-center">
          <h1 className="logo">Sanketi</h1>
        </div>

        <div className={`nav-right ${mobileMenuOpen ? 'active' : ''}`}>
          {Object.entries(models).map(([key, items]) => (
            <div
              key={key}
              className={`nav-item has-dropdown ${openDropdown === key ? 'open' : ''}`}
              onMouseEnter={() => handleDropdownHover(key, true)}
              onMouseLeave={() => handleDropdownHover(key, false)}
            >
              <button
                className="nav-link dropdown-trigger"
                onClick={() => toggleDropdown(key)}
                aria-haspopup="true"
                aria-expanded={openDropdown === key}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)} Model
              </button>
              <ul className="nav-dropdown" aria-label={`${key} models`}>
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/-/g, '-')}`}
                      className="nav-dropdown-link"
                      onClick={() => {
                        setOpenDropdown(null);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <button
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
