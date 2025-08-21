
import React, { useState, useEffect, useRef } from 'react';
import { NavLink as RouterNavLink } from 'react-router-dom';
import { type NavLink } from '../../types';
import { trackCTA } from '../../services/analyticsService';
import { MenuIcon, XIcon, ChevronDownIcon } from '../ui/Icons';
import Button from '../ui/Button';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Soluções', href: '/solucoes' },
  { label: 'Setores Atendidos', href: '/setores' },
  { label: 'Cases', href: '/cases' },
  { label: 'Sobre a ABN8', href: '/sobre' },
  { label: 'Conteúdos', href: '/conteudos' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleCtaClick = () => {
    trackCTA('header_cta_click', { buttonText: 'Solicitar Proposta' });
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 bg-bg/80 backdrop-blur-md border-b border-stroke z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <RouterNavLink to="/" className="text-2xl font-bold text-accent">
            ABN8
          </RouterNavLink>
          
          <nav className="hidden lg:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <RouterNavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-muted'}`
                }
              >
                {link.label}
              </RouterNavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center">
            <Button href="/contato" variant="primary" onClick={handleCtaClick}>
              Solicitar Proposta
            </Button>
          </div>

          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <span className="sr-only">Abrir menu principal</span>
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div 
          id="mobile-menu"
          className="lg:hidden fixed inset-0 bg-bg z-50 flex flex-col"
          ref={menuRef}
        >
          <div className="flex items-center justify-between h-20 px-4 border-b border-stroke">
            <RouterNavLink to="/" className="text-2xl font-bold text-accent" onClick={() => setIsMenuOpen(false)}>
              ABN8
            </RouterNavLink>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted hover:text-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent"
            >
              <span className="sr-only">Fechar menu</span>
              <XIcon className="h-6 w-6" />
            </button>
          </div>
          <div className="flex-1 px-4 pt-8 pb-4 space-y-4 flex flex-col">
            <nav className="flex-1">
              {NAV_LINKS.map((link) => (
                <RouterNavLink
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) => 
                    `block py-3 text-lg font-medium transition-colors hover:text-accent ${isActive ? 'text-accent' : 'text-text'}`
                  }
                >
                  {link.label}
                </RouterNavLink>
              ))}
            </nav>
            <div className="mt-auto py-4">
              <Button href="/contato" variant="primary" fullWidth onClick={() => { handleCtaClick(); setIsMenuOpen(false); }}>
                Solicitar Proposta
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
