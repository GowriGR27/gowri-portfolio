import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/storage';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101B35]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3'
          : 'bg-[#101B35]/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#367BFF] via-[#8B5CF6] to-[#22D3EE] p-[1.5px]">
            <div className="w-full h-full bg-[#101B35] rounded-[7px] flex items-center justify-center">
              <Cpu className="w-5 h-5 text-[#22D3EE] group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-white text-lg tracking-tight">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-mono text-[#22D3EE]/90 bg-[#367BFF]/15 px-2 py-0.5 rounded border border-[#367BFF]/30">
              ECE • UAV
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-[#22D3EE] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={triggerResumeDownload}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-lg bg-gradient-to-r from-[#367BFF] to-[#8B5CF6] text-white hover:opacity-95 shadow-md shadow-[#367BFF]/25 transition-all"
          >
            <Download className="w-4 h-4" />
            Resume
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-slate-200 hover:text-white p-2 rounded-lg hover:bg-white/10"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#101B35] border-b border-white/10 px-4 pt-2 pb-5 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-slate-200 hover:bg-white/5 hover:text-[#22D3EE] text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              triggerResumeDownload();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#367BFF] to-[#8B5CF6] text-white"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </button>
        </div>
      )}
    </header>
  );
};