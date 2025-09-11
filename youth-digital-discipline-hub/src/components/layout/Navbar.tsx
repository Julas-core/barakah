'use client';

import Link from 'next/link';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-dark-bg text-light-text p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Islamic minimalism: Clean, purposeful branding */}
        <Link href="/" className="text-xl font-bold text-primary-green transition-mindful">
          Youth Digital Discipline Hub
        </Link>
        
        {/* Desktop Navigation - Islamic minimalism: Simple, clear navigation */}
        <div className="hidden md:flex space-x-6">
          <Link href="/" className="hover:text-primary-green transition-colors transition-mindful">
            Home
          </Link>
          <Link href="/blog" className="hover:text-primary-green transition-colors transition-mindful">
            Blog
          </Link>
          <Link href="/challenge" className="hover:text-primary-green transition-colors transition-mindful">
            7-Day Challenge
          </Link>
          <Link href="/community" className="hover:text-primary-green transition-colors transition-mindful">
            Community
          </Link>
        </div>
        
        {/* Mobile Menu Button - Islamic minimalism: Clean, functional interface */}
        <button 
          className="md:hidden text-light-text focus:outline-none focus-mindful"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Navigation - Islamic minimalism: Simple, accessible menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 bg-dark-bg py-4 px-2">
          <div className="flex flex-col space-y-4">
            <Link 
              href="/" 
              className="hover:text-primary-green transition-colors py-2 transition-mindful"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/blog" 
              className="hover:text-primary-green transition-colors py-2 transition-mindful"
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <Link 
              href="/challenge" 
              className="hover:text-primary-green transition-colors py-2 transition-mindful"
              onClick={() => setIsMenuOpen(false)}
            >
              7-Day Challenge
            </Link>
            <Link 
              href="/community" 
              className="hover:text-primary-green transition-colors py-2 transition-mindful"
              onClick={() => setIsMenuOpen(false)}
            >
              Community
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;