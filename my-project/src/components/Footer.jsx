import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-cyan-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} MuseCell Therapy. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-white hover:text-gray-200 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white hover:text-gray-200 transition-colors">Terms of Service</a>
            <a href="#" className="text-white hover:text-gray-200 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;