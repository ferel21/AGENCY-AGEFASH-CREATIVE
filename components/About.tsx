
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="tentang-kami" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Tentang AGEFASH CREATIVE
            </h2>
            <p className="text-gray-600 mb-4">
              Kami adalah agensi kreatif yang bersemangat membantu brand fashion lokal bersinar. Misi kami sederhana: mengubah ide brilian menjadi visual yang memikat dan strategi marketing yang efektif. Kami percaya bahwa setiap brand punya cerita unik, dan tugas kami adalah menerjemahkannya menjadi pengalaman yang tak terlupakan bagi audiens.
            </p>
            <p className="text-gray-600">
              Kami bukan hanya vendor, kami adalah partner pertumbuhan Anda. Dengan pendekatan yang kolaboratif, kami mendengarkan, merancang, dan mengeksekusi strategi yang disesuaikan khusus untuk brand Anda.
            </p>
          </div>
          <div className="md:w-5/12">
            <img 
              src="https://picsum.photos/600/450?random=2" 
              alt="Creative workspace" 
              className="rounded-3xl shadow-xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
