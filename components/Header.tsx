
import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ['Home', 'Tentang Kami', 'Produk', 'Paket Harga', 'Portfolio', 'Testimoni', 'Blog', 'FAQ', 'Kontak'];

  return (
    <header className="bg-[#F9F7F5]/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">
          AGEFASH CREATIVE
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-gray-600 hover:text-gray-900 transition-colors duration-300">{link}</a>
          ))}
        </nav>
        <div className="hidden md:block">
          <button className="bg-gray-800 text-white font-semibold py-2 px-5 rounded-full hover:bg-gray-900 transition-colors duration-300">
            Konsultasi Sekarang
          </button>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-800 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-[#F9F7F5] py-4 px-6">
          <nav className="flex flex-col space-y-4">
            {navLinks.map(link => (
              <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-gray-600 hover:text-gray-900 transition-colors duration-300 text-center">{link}</a>
            ))}
            <button className="bg-gray-800 text-white font-semibold py-2 px-5 rounded-full hover:bg-gray-900 transition-colors duration-300 mt-4">
              Konsultasi Sekarang
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;