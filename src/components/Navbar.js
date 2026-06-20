import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Adds a shadow and shrinks the navbar slightly when the user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper function to underline the active navigation link
  const getLinkClass = (path) => {
    const baseClass = "font-label-md text-label-md transition-colors hover:text-secondary ";
    return location.pathname === path 
      ? baseClass + "text-secondary border-b-2 border-secondary pb-1"
      : baseClass + "text-on-surface-variant";
  };

  return (
    <nav className={`fixed top-0 w-full z-50 flex justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto bg-surface transition-all duration-200 ease-in-out ${isScrolled ? 'h-16 shadow-md' : 'h-20 shadow-sm'}`}>
      <div className="flex items-center gap-8">
        <Link to="/" className="flex items-center gap-base">
          <span className="material-symbols-outlined text-secondary text-3xl">medical_services</span>
          <span className="text-headline-sm font-headline-sm font-bold text-primary">MedClinical</span>
        </Link>
        <div className="hidden md:flex gap-6">
          <Link to="/" className={getLinkClass('/')}>Home</Link>
          <Link to="/medicines" className={getLinkClass('/medicines')}>Medicines</Link>
          <Link to="/about" className={getLinkClass('/about')}>About</Link>
          <Link to="/contact" className={getLinkClass('/contact')}>Pharmacy Locator</Link>
        </div>
      </div>
      <div className="flex items-center gap-gutter">
        <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant">
          <span className="material-symbols-outlined text-outline text-[20px] mr-2">search</span>
          <input className="bg-transparent border-none focus:ring-0 text-body-md w-48" placeholder="Search medicines..." type="text" />
        </div>
        <div className="flex items-center gap-4">
          <button className="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors px-4 py-2 flex items-center gap-2">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="hidden sm:inline">Cart</span>
          </button>
          <button className="bg-secondary text-on-secondary px-6 py-2 rounded-full font-label-md text-label-md hover:opacity-90 transition-opacity">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}