'use client';

import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-dark-bg text-light-text py-8 border-t border-gray-800">
      <div className="container mx-auto px-4">
        {/* Islamic minimalism: Clean, purposeful footer structure */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Information - Islamic minimalism: Clear mission statement */}
          <div>
            <h3 className="text-xl font-bold text-primary-green mb-4 mindful-heading">Youth Digital Discipline Hub</h3>
            <p className="text-gray-400 mindful-text">
              Helping Muslim youth break digital addiction and master self-discipline for deen and personal growth.
            </p>
          </div>
          
          {/* Quick Links - Islamic minimalism: Simple navigation */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-green mindful-heading">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-primary-green transition-colors transition-mindful">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-primary-green transition-colors transition-mindful">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/challenge" className="text-gray-400 hover:text-primary-green transition-colors transition-mindful">
                  7-Day Challenge
                </Link>
              </li>
              <li>
                <Link href="/community" className="text-gray-400 hover:text-primary-green transition-colors transition-mindful">
                  Community
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact Information - Islamic minimalism: Purposeful connection */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-primary-green mindful-heading">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:info@youthdigitaldiscipline.com" className="text-gray-400 hover:text-primary-green transition-colors transition-mindful">
                  info@youthdigitaldiscipline.com
                </a>
              </li>
              <li>
                <p className="text-gray-400 mindful-text">
                  Follow us on social media for daily inspiration
                </p>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright - Islamic minimalism: Clean, simple attribution */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500">
          <p className="mindful-text">&copy; {new Date().getFullYear()} Youth Digital Discipline Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;