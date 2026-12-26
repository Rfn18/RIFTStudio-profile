import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Proses', href: '#proses' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
];

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="glass w-40 h-40 rounded-button flex items-center justify-center transition-transform active:scale-97 lg:hidden"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="w-20 h-20" /> : <Menu className="w-20 h-20" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" style={{ top: '96px' }}>
          <div
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <nav className="glass absolute top-16 left-20 right-20 rounded-panel p-24 flex flex-col gap-16">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-lg font-medium hover:text-primary-text transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6289506027877"
              onClick={handleLinkClick}
              className="bg-primary text-white h-48 rounded-button flex items-center justify-center font-medium transition-transform active:scale-97"
            >
              Konsultasi Gratis
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
