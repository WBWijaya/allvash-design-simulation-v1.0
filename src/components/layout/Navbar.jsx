import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_IDENTITY } from '../../data/brandData';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', type: 'section', sectionId: 'overview' },
  { id: 'identity', label: 'Identity', type: 'section', sectionId: 'identity' },
  { id: 'showcase', label: 'Showcase', type: 'section', sectionId: 'showcase' },
  { id: 'simulator', label: '3D Chip Lab', type: 'page', page: 'simulator' },
];

export default function Navbar({ activePage, activeSection, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (item) => {
    setMobileOpen(false);
    if (item.type === 'page') {
      onNavigate(item.page);
      return;
    }
    if (activePage !== 'showcase') {
      onNavigate('showcase', item.sectionId);
      return;
    }
    if (item.sectionId === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(item.sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isItemActive = (item) => {
    if (item.type === 'page') return activePage === 'simulator';
    if (activePage !== 'showcase') return false;
    return activeSection === item.sectionId;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F4F4F2]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-studio items-center justify-between px-5 sm:px-8">
        {/* Left: Official Allvash Brand Mark */}
        <button
          type="button"
          onClick={() => handleNavClick(NAV_ITEMS[0])}
          className="flex items-center gap-2.5 text-left"
          aria-label="Allvash Home"
        >
          <img
            src={BRAND_IDENTITY.logoTransparent}
            alt="Allvash mark"
            className="h-7 w-7 object-contain"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-pureblack">
            {BRAND_IDENTITY.name}
          </span>
        </button>

        {/* Right: Single Consistent Minimalist Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`relative py-1 text-[13px] font-medium transition-colors ${
                  active
                    ? 'text-pureblack'
                    : 'text-slateMetal hover:text-pureblack'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-pureblack transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle (375px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-subcard border border-siliconGray bg-cleanroom text-pureblack md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Consistent Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-siliconGray bg-cleanroom px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`flex items-center justify-between rounded-subcard px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-carbon text-cleanroom'
                      : 'text-slateMetal hover:bg-surfaceSubtle hover:text-pureblack'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-cleanroom" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
