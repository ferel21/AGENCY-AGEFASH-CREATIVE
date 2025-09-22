
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-20 md:py-32 plus-pattern">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Bawa Brand Lokal Anda ke Level Selanjutnya.
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              AGEFASH CREATIVE adalah partner strategis Anda dalam membangun identitas visual dan strategi marketing yang menjual untuk brand fashion Anda.
            </p>
            <button className="bg-gray-800 text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-900 transition-colors duration-300">
              Diskusi Proyek Anda
            </button>
          </div>
          <div className="md:w-5/12">
            <img 
              src="https://picsum.photos/800/1000?random=1" 
              alt="Skyscraper" 
              className="rounded-3xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
