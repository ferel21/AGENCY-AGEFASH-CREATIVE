
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert('Pesan terkirim!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="kontak" className="py-20 bg-[#F9F7F5]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Siap Mengubah Visi Menjadi Realita?</h2>
            <p className="text-lg text-gray-600 mb-8">
              Hubungi kami sekarang untuk konsultasi gratis. Mari kita diskusikan bagaimana kami dapat membantu brand fashion Anda tumbuh dan bersinar. Isi form di samping atau hubungi kami melalui detail di bawah ini.
            </p>
            <div>
              <p className="text-gray-700 mb-2"><strong className="font-semibold">Alamat:</strong> Jl. Kreatif No. 123, Jakarta, Indonesia</p>
              <p className="text-gray-700 mb-2"><strong className="font-semibold">Email:</strong> halo@agefashcreative.com</p>
              <p className="text-gray-700"><strong className="font-semibold">Telepon:</strong> +62 123 456 789</p>
            </div>
          </div>
          <div className="lg:w-5/12 w-full bg-white p-8 rounded-2xl shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-gray-800 focus:border-gray-800 transition duration-300" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-gray-800 focus:border-gray-800 transition duration-300" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
                <input type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-gray-800 focus:border-gray-800 transition duration-300" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
                <textarea name="message" id="message" rows={5} value={formData.message} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-gray-800 focus:border-gray-800 transition duration-300"></textarea>
              </div>
              <button type="submit" className="w-full bg-gray-800 text-white font-semibold py-3 px-6 rounded-full hover:bg-gray-900 transition-colors duration-300">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
