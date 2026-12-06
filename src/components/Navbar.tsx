import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {useCourseEnvironment} from '../context/CourseEnvironmentContext';
import {PageRoute} from '../data/courseData';

export function Navbar() {
  const {currentRoute, navigate} = useCourseEnvironment();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const handleNav = (route: PageRoute) => {
    navigate(route);
    setMobileOpen(false);
  };

  const navItems: {route: PageRoute; label: string}[] = [
    {route: 'home', label: 'Home'},
    {route: 'about', label: 'About'},
    {route: 'modules', label: 'Modules'},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#14243C]/12 bg-[#FAF9F5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-serif text-lg font-semibold tracking-tight text-[#14243C] transition-colors hover:text-[#29456E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Forensic Inquiry
        </button>

        {/* Zone 2: Primary Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNav(item.route)}
              className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                currentRoute === item.route
                  ? 'border-[#D5B46C] text-[#14243C]'
                  : 'border-transparent text-[#14243C]/75 hover:text-[#14243C] hover:border-[#14243C]/25'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Contact Us CTA + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden md:inline-flex items-center justify-center rounded-md px-4 py-2 text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentRoute === 'contact'
                ? 'bg-[#D5B46C] text-[#14243C]'
                : 'bg-[#14243C] text-[#FAF9F5] hover:bg-[#1D3354]'
            }`}
          >
            Contact Us
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#14243C]/15 text-[#14243C] hover:bg-[#F3F1EA] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#14243C]/10 bg-[#FAF9F5] px-4 py-4 md:hidden">
          <div className="space-y-1">
            {[...navItems, {route: 'contact' as const, label: 'Contact Us'}].map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                  currentRoute === item.route
                    ? 'bg-[#14243C] text-[#FAF9F5]'
                    : 'text-[#14243C] hover:bg-[#F3F1EA]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
