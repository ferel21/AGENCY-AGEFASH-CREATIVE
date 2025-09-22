
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">AGEFASH CREATIVE</h3>
            <p className="text-gray-400 mb-4">
              Partner strategis Anda dalam membangun identitas visual dan brand fashion Anda.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.11 15.03a.625.625 0 01-.884 0l-1.688-1.688a2.5 2.5 0 11-1.414-1.414l1.688 1.688a.625.625 0 11-.884.884l-1.688-1.688a4.583 4.583 0 10-2.3-2.3l-1.688 1.688a.625.625 0 11-.884-.884l1.688-1.688A4.583 4.583 0 105.97 8.89l-1.688 1.688a.625.625 0 11-.884-.884l1.688-1.688a2.5 2.5 0 111.414 1.414L4.812 7.734a.625.625 0 11.884-.884l1.688 1.688a4.583 4.583 0 102.3 2.3l1.688-1.688a.625.625 0 11.884.884l-1.688 1.688a4.583 4.583 0 106.364 0l-1.688-1.688a.625.625 0 11.884-.884l1.688 1.688a2.5 2.5 0 11-1.414-1.414l-1.688-1.688a.625.625 0 11.884-.884l1.688 1.688a4.583 4.583 0 100-6.364z" clipRule="evenodd" /></svg></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="#tentang-kami" className="text-gray-400 hover:text-white transition-colors">Tentang Kami</a></li>
              <li><a href="#paket-harga" className="text-gray-400 hover:text-white transition-colors">Paket Harga</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-white transition-colors">Portfolio</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Jl. Kreatif No. 123, Jakarta</li>
              <li>halo@agefashcreative.com</li>
              <li>+62 123 456 789</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500 text-sm">
          &copy; ${new Date().getFullYear()} AGEFASH CREATIVE. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
