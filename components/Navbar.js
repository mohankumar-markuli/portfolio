import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const isHome = router.pathname === '/';

  useEffect(() => {
    // If it's not the home page, the header should always be visible/scrolled style
    if (!isHome) {
      setIsScrolled(true);
      return;
    }

    // Reset scroll state on home page mount
    setIsScrolled(false);

    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger scroll check immediately in case page is already scrolled
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome, router.pathname]);

  const navLinks = [
    { name: 'Portfolio', path: '/' },
    { name: 'Skills', path: '/skills' },
    { name: 'Experience', path: '/experience' },
    { name: 'Blogs', path: '/blog' },
    { name: 'Projects', path: '/projects' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Feedback', path: '/feedback' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className="header-nav"
      style={{
        opacity: 1,
        backgroundColor: isHome && !isScrolled ? 'rgba(3, 7, 18, 0.35)' : 'var(--bg-glass)',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div className="container nav-container">
        <Link href="/" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span className="gradient-text">Mohankumar</span>
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="mobile-nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          {isOpen ? '✕' : '☰'}
        </button>

        {/* Navigation links */}
        <ul id="primary-navigation" className={`nav-links ${isOpen ? 'open' : ''}`}>
          {navLinks.map((link) => {
            const isActive = router.pathname === link.path || router.pathname.startsWith(`${link.path}/`);
            return (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
